#!/usr/bin/env node
// wxllk 一键发版脚本（Node.js 原生模块，无需安装依赖）
// 用法：双击根目录 发版.bat，或执行 node scripts/release.mjs [--version 1.1] [--note "更新说明"]
// 流程：检查/修正文本文件 UTF-8 无 BOM + LF -> 同步 index.html / sw.js 版本号
//       -> 真实计算 SHA-256 -> 生成 version.json -> 暂存改动 -> 人工确认后 commit + push

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION_FILE = path.join(ROOT, 'version.json');
const INDEX_FILE = path.join(ROOT, 'index.html');
const SW_FILE = path.join(ROOT, 'sw.js');
const TEXT_EXTS = new Set(['.html', '.css', '.js', '.json']);

function log(msg = '') {
  console.log(msg);
}

function fail(msg) {
  console.error('\n[错误] ' + msg);
  process.exitCode = 1;
}

// 默认版本号：在当前版本基础上自动把最后一位小版本号 +1
function nextPatchVersion(v) {
  const s = String(v || '').trim();
  let m = s.match(/^(\d+)\.(\d+)\.(\d+)$/);
  if (m) return `${m[1]}.${m[2]}.${Number(m[3]) + 1}`;
  m = s.match(/^(\d+)\.(\d+)$/);
  if (m) return `${m[1]}.${m[2]}.1`;
  m = s.match(/^(\d+)$/);
  if (m) return `${m[1]}.0.1`;
  return s;
}

function parseArgs(argv) {
  const out = { version: null, note: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--version' && argv[i + 1]) out.version = argv[++i];
    else if (a === '--note' && argv[i + 1]) out.note = argv[++i];
  }
  return out;
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function walkFiles(absDir, relPrefix, out) {
  for (const ent of fs.readdirSync(absDir, { withFileTypes: true })) {
    if (ent.name.startsWith('.')) continue;
    const abs = path.join(absDir, ent.name);
    const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
    if (ent.isDirectory()) walkFiles(abs, rel, out);
    else if (ent.isFile()) out.push(rel);
  }
}

// 需要写入 version.json 的全部网页文件（不含 sw.js 与 version.json 自身）
function collectWebFiles() {
  const files = ['index.html', 'manifest.json'];
  for (const dir of ['css', 'js', 'assets']) {
    walkFiles(path.join(ROOT, dir), dir, files);
  }
  return files.sort();
}

// 检查文本文件：UTF-8 无 BOM + 纯 LF；不合规则自动修正
function normalizeTextFile(rel) {
  const abs = path.join(ROOT, rel);
  const buf = fs.readFileSync(abs);
  let text = buf.toString('utf8');
  const problems = [];
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    problems.push('BOM');
    text = text.replace(/^\uFEFF/, '');
  }
  if (text.includes('\r')) {
    problems.push('CRLF');
    text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  }
  if (problems.length) fs.writeFileSync(abs, text, 'utf8');
  return problems;
}

function sha256File(abs) {
  const buf = fs.readFileSync(abs);
  return {
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    size: buf.length
  };
}

async function ask(rl, question, def) {
  const suffix = def ? `（回车默认 ${def}）` : '（可留空）';
  try {
    const ans = (await rl.question(`${question}${suffix}: `)).trim();
    return ans || def || '';
  } catch {
    return def || '';
  }
}

function runGit(args, opts = {}) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', ...opts });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  let existing = null;
  if (fs.existsSync(VERSION_FILE)) {
    try {
      existing = JSON.parse(fs.readFileSync(VERSION_FILE, 'utf8'));
    } catch (e) {
      return fail('现有 version.json 不是合法 JSON，请先修复后再发版。');
    }
  }

  log('==============================================');
  log(' wxllk 一键发版');
  log('==============================================');
  if (existing) {
    log(`当前版本：V${existing.versionName}（buildCode = ${existing.buildCode}）`);
  } else {
    log('当前状态：尚无 version.json（首次发版）');
  }
  log('');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  let versionName = args.version;
  if (!versionName) {
    const defaultVersion = existing ? nextPatchVersion(existing.versionName) : '1.0';
    versionName = await ask(rl, '请输入新版本名（如 1.0.2）', defaultVersion);
  }
  versionName = versionName.replace(/^[vV]/, '').trim();
  if (!/^[0-9A-Za-z._-]+$/.test(versionName)) {
    rl.close();
    return fail(`版本名 "${versionName}" 含非法字符，只允许数字、字母、点、横线、下划线。`);
  }

  let note = args.note;
  if (!note) {
    note = await ask(rl, '请输入更新说明（显示在更新弹窗）', '功能优化');
  }

  const buildCode = existing && Number.isFinite(Number(existing.buildCode)) ? Number(existing.buildCode) + 1 : 1;
  const minApkCode = existing && Number.isFinite(Number(existing.minApkCode)) ? Number(existing.minApkCode) : 1;

  log('');
  log(`即将发布：V${versionName}，buildCode ${existing ? existing.buildCode + ' -> ' : ''}${buildCode}，minApkCode = ${minApkCode}`);
  log('');

  // 1. 检查并修正文本文件换行/BOM
  const webFiles = collectWebFiles();
  const textFiles = [...new Set([...webFiles.filter((f) => TEXT_EXTS.has(path.extname(f).toLowerCase())), 'sw.js'])];
  const fixedFiles = [];
  for (const rel of textFiles) {
    const problems = normalizeTextFile(rel);
    if (problems.length) fixedFiles.push(`${rel}（${problems.join(' + ')}）`);
  }
  if (fixedFiles.length) {
    log('已自动修正以下文本文件的编码/换行：');
    for (const f of fixedFiles) log(`  - ${f}`);
  } else {
    log(`文本文件检查通过：${textFiles.length} 个文件均为 UTF-8 无 BOM + LF。`);
  }

  // 2. 同步版本号：index.html 标题页版本角标 + sw.js 缓存名
  const idxText = fs.readFileSync(INDEX_FILE, 'utf8');
  const idxRe = /(id="title-version-tag">)V?[^<]*(<\/div>)/;
  if (!idxRe.test(idxText)) return fail('index.html 中未找到 id="title-version-tag" 的版本角标，无法自动写入版本号。');
  const newIdxText = idxText.replace(idxRe, `$1V${versionName}$2`);
  if (newIdxText !== idxText) {
    fs.writeFileSync(INDEX_FILE, newIdxText, 'utf8');
    log(`已更新 index.html 版本角标：V${versionName}`);
  } else {
    log(`index.html 版本角标已是 V${versionName}`);
  }

  const swText = fs.readFileSync(SW_FILE, 'utf8');
  const swRe = /(const CACHE_NAME = ')wxllk-v[^']*(';)/;
  if (!swRe.test(swText)) return fail('sw.js 中未找到 const CACHE_NAME = \'wxllk-v...\'; 语句，无法自动写入版本号。');
  const newSwText = swText.replace(swRe, `$1wxllk-v${versionName}$2`);
  if (newSwText !== swText) {
    fs.writeFileSync(SW_FILE, newSwText, 'utf8');
    log(`已更新 sw.js 缓存名：wxllk-v${versionName}`);
  } else {
    log(`sw.js 缓存名已是 wxllk-v${versionName}`);
  }

  // 3. 真实计算每个网页文件的 SHA-256 与字节大小
  const files = {};
  let totalBytes = 0;
  for (const rel of webFiles) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) return fail(`缺少网页文件：${rel}`);
    const info = sha256File(abs);
    files[rel] = info;
    totalBytes += info.size;
  }

  // 4. 生成 version.json（UTF-8 无 BOM + LF）
  const manifest = {
    versionName,
    buildCode,
    minApkCode,
    note,
    files
  };
  const jsonText = JSON.stringify(manifest, null, 2) + '\n';
  fs.writeFileSync(VERSION_FILE, jsonText, 'utf8');

  log('');
  log(`已生成 version.json：共 ${Object.keys(files).length} 个文件，合计 ${(totalBytes / 1024).toFixed(1)} KB，清单大小 ${(Buffer.byteLength(jsonText) / 1024).toFixed(1)} KB。`);

  // 5. 暂存改动
  log('');
  log('正在暂存改动（git add -A）...');
  try {
    runGit(['add', '-A']);
    const status = runGit(['status', '--short']);
    if (status.trim()) {
      log(status.trimEnd());
    } else {
      log('（工作区没有任何改动）');
    }
  } catch (e) {
    return fail('git add 失败：' + (e.message || e));
  }

  // 6. 人工确认后才提交并推送
  log('');
  const confirm = await ask(rl, `确认提交并推送到 GitHub 吗？（输入 Y 确认，其他任意键取消推送）`, 'N');
  rl.close();

  if (confirm.toLowerCase() !== 'y') {
    log('');
    log('已取消推送。所有改动（含新 version.json）已保留在本地，未执行 commit / push。');
    log('如需推送，请重新运行发版脚本或手动执行 git 提交与推送。');
    return;
  }

  try {
    const msg = `发版 v${versionName} (buildCode ${buildCode})`;
    runGit(['commit', '-m', msg]);
    log('');
    log('已提交：' + msg);
    log('正在推送到 GitHub...');
    runGit(['push']);
    log('推送成功。');
  } catch (e) {
    return fail('git 提交或推送失败，请检查上方 git 输出。改动仍保留在本地。');
  }

  log('');
  log('==============================================');
  log(`发版完成：V${versionName}（buildCode = ${buildCode}）`);
  log('提示：电视 APK 内置的 assets/version.json 需在重新打包 APK 时手动同步本文件。');
  log('==============================================');
}

main().catch((e) => fail(e && e.message ? e.message : String(e)));
