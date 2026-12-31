# AGENTS.md

## 1. 项目简介
- **项目名称**：`wxllk` 无限连连看（安卓电视 WebView + iPad PWA 双端合一）
- **运行架构**：纯原生 Web 前端（HTML5 / CSS3 / ES6+），同一套代码同时服务两个端：
  - **安卓电视版**：由本地 Android 原生外壳（`MainActivity.java`）承载全屏 WebView，配合 GitHub Pages 实现 OTA 热更新（`version.json` + SHA-256 校验）。
  - **iPad PWA 版**：基于 `manifest.json` + `sw.js` 离线缓存，支持添加到主屏幕全屏运行。
- **核心特性**：
  - 双比例自适应：兼容电视 `16:9`（1280×720）与 iPad `4:3` 屏幕比例。
  - 双端输入兼容：支持鼠标/触屏操作（含 iPad 防双击缩放与 iOS 音频解锁）以及电视遥控器（方向/确认/返回/菜单键与焦点管理）。
  - 核心玩法：经典模式与无限模式、5 大技能、连击飘字特效、本地自动存档与排行榜、切后台自动暂停与静音保护。
- **沟通要求**：我是非程序员，请先用大白话简要汇报定位到的文件和修改计划，我确认后再修改代码。

---

## 2. 检索与 Token 节约规则（严格遵守）
1. **未经用户明确确认，严禁扫描、列出目录（`ls`/`find`/`glob`）或读取 `assets/` 目录**（内含 `icons/`、`sounds/`、`tiles/` 等图片与音频二进制文件，避免浪费上下文与 Token）。
2. **`js/bgm-tracks.js`** 为 12 首简谱曲库纯数据文件，体积较大，除非需求明确涉及背景音乐曲库调整，否则**不要整文件读取**。
3. 修改需求前，先根据下方「代码地图」直接定位具体文件，**不要全量遍历或无目的全局搜索**。

---

## 3. 代码地图

```text

wxllk/
├── index.html                  # 唯一页面骨架（按依赖顺序引入 CSS/JS 与 PWA 配置）
├── manifest.json               # PWA 应用清单（名称、启动模式、路径与图标声明）
├── sw.js                       # Service Worker（PWA 静态资源离线缓存与版本控制）
├── version.json                # 发版清单（版本号 + 全部网页文件 SHA-256/大小，TV OTA 校验用，仅由发版脚本生成）
├── 发版.bat                     # 一键发版双击入口（调用 scripts/release.mjs）
├── scripts/
│    └── release.mjs            # 一键发版脚本（Node.js：格式检查、版本号同步、真实 SHA-256、生成 version.json、push 前确认）
├── css/
│    ├── title.css              # 标题画面专属样式
│    └── game.css               # 游戏主界面、HUD、技能栏、弹窗与调试面板样式
├── js/
│    ├── config.js              # 全局常量配置（难度/模式/技能/主题）+ 运行时状态变量
│    ├── sfx.js                 # 17 个 WAV 音效加载与 WebAudio 合成兜底
│    ├── bg.js                  # 棋盘背景绘制与关卡换图接口
│    ├── bgm-tracks.js          # 12 首简谱曲库纯数据（非必要勿整文件读取）
│    ├── bgm-engine.js          # 低功耗简谱解析器与 WebAudio 合成器
│    ├── board.js               # 棋盘生成、连线寻路算法、平移逻辑、死局检测
│    ├── render.js              # 双层 Canvas 绘图（静态棋盘/动态特效）、荧光指针、粒子飘字、gameLoop 主循环
│    ├── title.js               # 标题画面交互、经典/无限模式切换、排行榜、OTA 更新弹窗 UI
│    ├── game.js                # 消块计分、5 大技能、过关结算、自动存档/读档、切后台暂停保护
│    ├── input.js               # 触屏/鼠标 + 电视遥控器独立导航与焦点管理
│    ├── debug.js               # 调试面板控制器
│    └── main.js                # 唯一启动入口（视口缩放、恢复指针/存档、预加载、环境判断与启动 gameLoop）
└── assets/                     # 【禁止未经确认扫描】静态媒体资源
       ├── icons/                 # PWA 桌面/应用图标（icon-180/192/512.png）
       ├── sounds/                # 17 个 WAV 音效文件
       └── tiles/                 # 4 套方块图案图集（greece/kawai/pokemon/sushi.png）

```

---

## 4. 开发与修改约定
1. **双端隔离与兼容**：
   - 调用安卓原生桥接（`window.AndroidApp.*`）前必须做好判空保护，确保 iPad / 普通浏览器不报错。
   - 检测到处于安卓 TV WebView 环境（如存在 `window.AndroidApp`）时，**跳过注册 `sw.js`**，避免与 TV 端 OTA 热更新缓存冲突。
   - 修改遥控器/原生回调签名（如 `onRemoteKey`、`onNativePress`、`onAppPause`、`onAppResume`、`onOtaUpdateAvailable`、`onOtaProgress`）时，需提醒用户同步检查本地 Android 原生外壳的 `MainActivity.java`。
   - 布局与触屏修改需同时兼顾电视 `16:9` 与 iPad `4:3` 比例，保留 iOS Safari 音频解锁与防双击缩放处理。
2. **版本号与缓存管理**：
   - 日常改功能时不要随意手动改动 `index.html`、`sw.js` 或 `version.json` 的版本号（仅在用户明确要求发版，或新增/删除/重命名源码与资源文件需同步 `sw.js` 缓存列表时才修改）。
   - 未经确认，不要随意重命名 `localStorage` 存档键名，以免丢失既有存档与排行榜。
3. **无模块化打包（全局顺序依赖）**：
   - 所有 JS 通过 `index.html` 按序以 `<script>` 引入并共享全局作用域，新增跨文件函数/全局变量或调整顺序时需注意依赖关系与命名冲突。
4. **双层渲染分工**：
   - 棋盘方块、消除连线、粒子与飘字由 `render.js` 在双层 `<canvas>` 上绘制。
   - 标题页、HUD、技能按钮及 `.modal-mask` 弹窗为 HTML DOM 元素；遥控器焦点依赖 `input.js` 对弹窗与可见按钮的监听。
5. **编码与换行**：
   - 所有文本代码（`.html` / `.css` / `.js` / `.json`）统一保持 **UTF-8（无 BOM）** 与 **LF 换行符**，以配合 TV 端 OTA 热更新的 SHA-256 校验。

---

## 5. 发版规则

1. **唯一发版入口**：根目录 `发版.bat`（双击，或在终端执行 `node scripts/release.mjs`）。脚本会自动完成：
   - 检查并修正所有文本文件的 UTF-8 无 BOM + LF 换行；
   - 同步 `index.html` 的标题页版本角标（`#title-version-tag`）与 `sw.js` 的 `CACHE_NAME = 'wxllk-v<版本>'`；
   - 遍历 `index.html`、`manifest.json`、`css/`、`js/`、`assets/`（不含 `sw.js`、`version.json`），用 Node `crypto` 真实计算每个文件的 SHA-256 与字节大小；
   - 生成新版 `version.json`：`{ versionName, buildCode, minApkCode, note, files: { 相对路径: { sha256, size } } }`，`buildCode` 每次自动 +1（首次为 1）；
   - 执行 `git add -A` 并列出改动，然后暂停询问是否推送。
2. **严禁模型手算或凭空编写 SHA-256 / `version.json`**：`version.json` 及哈希值只能通过运行发版脚本来计算生成，禁止手工拼写、估算或伪造哈希。
3. **git 提交 / 推送前必须人工确认**：任何 `git commit`、`git push` 前必须暂停并让用户明确输入 `Y` 确认，未经确认不得提交或推送。
4. **发版前检查**：若本次改动新增、删除或重命名了源码/资源文件，需先同步 `sw.js` 的 `APP_SHELL` / `MEDIA_ASSETS` 缓存列表，再运行发版脚本。
5. **安卓端同步说明**：APK 内置的 `assets/version.json` 由打包脚本（`2_一键打包APK.bat` 调用 `gen_version.ps1`）按实际打进 APK 的文件自动重新生成，无需手动拷贝网页根目录的 `version.json`；打包时会从网页根目录的 `version.json` 读取 `versionName` / `buildCode` 并同步写入 `AndroidManifest.xml`。因此正确顺序是：**先运行 `发版.bat` 发版并推送，再按需运行 `2_一键打包APK.bat` 重打 APK**。