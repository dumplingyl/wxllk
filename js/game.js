// ================= HUD、浮条提示、弹窗与暂停 =================
function updateHUD() {
  document.getElementById('ui-diff').textContent = DIFFICULTIES[diffIdx].roman;
  document.getElementById('ui-level').textContent = level;
  document.getElementById('ui-timelimit').textContent = TIME_LIMIT_LABELS[timeOptionIdx] || '-';
  document.getElementById('ui-gamemode').textContent = (gameMode === 'infinite') ? '无限模式' : '经典模式';
  document.getElementById('ui-score').textContent = score;

  const pct = maxTime === 0 ? 100 : Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
  setTimerBarPct(pct);
}

let toastTimerP1 = null;
let toastTimerP2 = null;
function showToast(msg, player = 'p1') {
  if (player === 'p2') {
    const el2 = document.getElementById('toast-p2');
    if (!el2) return;
    el2.textContent = msg;
    el2.style.display = 'block';
    clearTimeout(toastTimerP2);
    toastTimerP2 = setTimeout(() => { el2.style.display = 'none'; }, 2500);
    return;
  }

  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(toastTimerP1);
  toastTimerP1 = setTimeout(() => { el.style.display = 'none'; }, 2500);
}

let msgOkCb = null, msgCancelCb = null;
function showMessage(title, body, okText, okCb = null, showCancel = false, cancelCb = null, cancelText = '取消') {
  document.getElementById('msg-title').textContent = title;
  document.getElementById('msg-body').innerHTML = body;
  document.getElementById('msg-ok').textContent = okText;
  const cBtn = document.getElementById('msg-cancel');
  cBtn.style.display = showCancel ? 'inline-flex' : 'none';
  cBtn.textContent = cancelText;
  msgOkCb = okCb;
  msgCancelCb = cancelCb;
  document.getElementById('modal-msg').classList.add('show');
}
function closeMsgOk() { closeModal('modal-msg'); if (msgOkCb) { const fn = msgOkCb; msgOkCb = null; msgCancelCb = null; fn(); } }
function closeMsgCancel() { closeModal('modal-msg'); if (msgCancelCb) { const fn = msgCancelCb; msgOkCb = null; msgCancelCb = null; fn(); } }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }

function showPauseModal(bodyText = '时间已暂停，牌面已隐藏。') {
  showMessage(
    '游戏暂停',
    bodyText,
    '继续游戏',
    () => {
      ensureAudioCtx();
      paused = false;
      lastTick = performance.now();
      lastStaticKey = '';
      renderStaticBoard();
      if (bgmEnabled && inGame && !gameOver) startSynthBgm(currentBgmId);
    },
    true,
    () => {
      playSFX('exit');
      backToTitle();
    },
    '返回标题'
  );
}

function togglePause() {
  if (gameOver || paused) return;
  paused = true;
  setBombMode(false, 'all');
  lastStaticKey = '';
  renderStaticBoard();
  clearFxLayer();
  stopSynthBgm();
  showPauseModal();
}

// ================= 技能解锁、上限与 UI 刷新 =================
function calcSkillCap() {
  const cleared = Math.max(0, level - 1);
  return Math.min(9, 3 + Math.floor(cleared / 2));
}

function isSkillUnlocked(key) {
  if (key === 'freeze' && maxTime === 0) return false;
  if (gameMode === 'infinite') return true;
  if (key === 'eye' || key === 'shuffle') return true;
  if (key === 'match') return level >= 4;
  if (key === 'freeze') return level >= 6 && maxTime > 0;
  if (key === 'bomb') return level >= 8;
  return false;
}

// 购买达上限时角标显示的白色小锁图标（内联 SVG，无需新增资源文件）
const MAXED_SKILL_BADGE_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
  '<rect x="4.5" y="9.5" width="15" height="11" rx="2.5" fill="currentColor"/>' +
  '<circle cx="12" cy="15" r="1.4" fill="#0f172a"/>' +
  '</svg>';

function updateSkillUI() {
  skillCap = calcSkillCap();
  SKILL_KEYS.forEach(k => {
    const btn = document.getElementById(`skill-btn-${k}`);
    const badge = document.getElementById(`skill-badge-${k}`);
    if (!btn || !badge) return;

    btn.classList.remove('skill-na', 'buy-mode', 'skill-maxed', 'skill-disabled');
    badge.classList.remove('is-max');
    // 不限时模式下 isSkillUnlocked('freeze') 返回 false，按钮彻底隐藏且不占位
    const unlocked = isSkillUnlocked(k);
    btn.style.display = unlocked ? 'flex' : 'none';
    if (!unlocked) { btn.disabled = true; badge.textContent = ''; return; }

    // 已解锁按钮不设原生 disabled，仅用 .skill-disabled 变暗，确保鼠标/触摸点击仍可弹提示
    btn.disabled = false;
    const count = skills[k] || 0;
    const price = SKILL_META[k].price;
    if (count > 0) {
      btn.classList.remove('buy-mode');
      badge.textContent = count;
    } else {
      btn.classList.add('buy-mode');
      const cap = (gameMode === 'infinite') ? (INF_SKILL_BUY_CAP[k] || 0) : Infinity;
      if ((skillBuyCount[k] || 0) >= cap) {
        badge.innerHTML = MAXED_SKILL_BADGE_ICON;
        badge.classList.add('is-max');
        btn.classList.add('skill-maxed', 'skill-disabled');
      } else {
        badge.textContent = `${price}分`;
        if (score < price) btn.classList.add('skill-disabled');
      }
    }
  });
}

// ================= 技能释放逻辑 =================
function showSkillMaxedToast(key, player = 'p1') {
  const cap = INF_SKILL_BUY_CAP[key] || 0;
  showToast(`${SKILL_META[key].name}本关购买已达上限（${cap}次）`, player);
}

function consumeSkillOrBuy(key, player = 'p1') {
  const count = skills[key] || 0;
  if (count > 0) {
    skills[key]--;
    updateSkillUI();
    return { paid: false, cost: 0 };
  }
  const price = SKILL_META[key].price;
  if (gameMode === 'infinite') {
    const cap = INF_SKILL_BUY_CAP[key] || 0;
    const bought = skillBuyCount[key] || 0;
    if (bought >= cap) {
      showSkillMaxedToast(key, player);
      return null;
    }
  }
  if (score >= price) {
    if (gameMode === 'infinite') {
      skillBuyCount[key] = (skillBuyCount[key] || 0) + 1;
    }
    score -= price;
    updateHUD();
    updateSkillUI();
    return { paid: true, cost: price };
  }
  showToast(`${SKILL_META[key].name}次数不足，需 ${price} 分购买`, player);
  return null;
}

function useSkillByKey(key, player = 'p1') {
  if (key === 'eye') return useSkillEye(player);
  if (key === 'shuffle') return useSkillShuffle(player);
  if (key === 'match') return useSkillMatch(player);
  if (key === 'freeze') return useSkillFreeze(player);
  if (key === 'bomb') return useSkillBomb(player);
  return false;
}

function useSkillEye(player = 'p1') {
  if (paused || gameOver || linkAnimating || introLock || activeSkillAnim) return false;
  if (hintPair && grid[hintPair[0].r][hintPair[0].c] > 0 && grid[hintPair[1].r][hintPair[1].c] > 0) {
    showToast('当前已有透视高亮对', player);
    return true;
  }
  const pair = findAnyValidPair();
  if (!pair) { showToast('当前暂无可消方块', player); return false; }

  const res = consumeSkillOrBuy('eye', player);
  if (!res) return false;

  setBombMode(false, player);
  hintPair = pair;
  if (player === 'p2') selectedP2 = null;
  else selected = null;
  playSFX('hint');
  showToast(res.paid ? `消耗 ${res.cost} 分发动【透视之眼】！` : '透视之眼发动！已高亮一对可消方块', player);
  saveAutoProgress();
  return true;
}

function useSkillShuffle(player = 'p1') {
  if (paused || gameOver || linkAnimating || introLock || activeSkillAnim) return false;
  const res = consumeSkillOrBuy('shuffle', player);
  if (!res) return false;

  setBombMode(false, player);
  selected = null;
  selectedP2 = null;
  hintPair = null;
  initBoard(true);
  if (typeof ensureValidRemoteCursor === 'function') ensureValidRemoteCursor();
  playSFX('shuffle');
  lastStaticKey = '';
  renderStaticBoard();
  showToast(res.paid ? `消耗 ${res.cost} 分发动【妙手洗牌】！` : '妙手洗牌成功！已重排全部方块', player);
  saveAutoProgress();
  return true;
}

function useSkillFreeze(player = 'p1') {
  if (paused || gameOver || linkAnimating || introLock || activeSkillAnim) return false;
  if (maxTime <= 0) {
    showToast('当前为不限时模式，无需冻结', player);
    return false;
  }
  if (freezeTimeLeft > 0) {
    playSFX('bad');
    showToast('正在冻结中', player);
    return false;
  }
  const res = consumeSkillOrBuy('freeze', player);
  if (!res) return false;

  setBombMode(false, player);
  freezeTimeLeft = 15;
  if (typeof setTimerFrozenUI === 'function') setTimerFrozenUI(true);
  playSFX('freeze');
  showToast(res.paid ? `消耗 ${res.cost} 分发动【时间冻结】！时间停止 15 秒` : '时间冻结发动！倒计时停止 15 秒', player);
  saveAutoProgress();
  return true;
}

function useSkillMatch(player = 'p1') {
  if (paused || gameOver || linkAnimating || introLock || activeSkillAnim) return false;
  const pair = findAnyValidPair();
  if (!pair) { showToast('当前暂无可消方块', player); return false; }

  const undoSnap = {
    grid: grid.map(row => row.slice()),
    specialGrid: specialGrid.map(row => row.slice()),
    score, combo,
    skills: { ...skills }
  };

  const res = consumeSkillOrBuy('match', player);
  if (!res) return false;

  setBombMode(false, player);
  playSFX('magic');

  const p1 = pair[0], p2 = pair[1];
  const realPath = findPath(p1.r, p1.c, p2.r, p2.c);
  linkPath = realPath || [{ r: p1.r, c: p1.c }, { r: p2.r, c: p2.c }];
  if (hintPair) hintPair = null;

  activeSkillAnim = {
    type: 'match',
    player,
    startT: performance.now(),
    duration: 900,
    p1, p2,
    undoSnap
  };
  showToast(res.paid ? `消耗 ${res.cost} 分发动【速配魔棒】！` : '速配魔棒发动！已自动消除一对方块', player);
  return true;
}

function useSkillBomb(player = 'p1') {
  if (paused || gameOver || linkAnimating || introLock || activeSkillAnim) return false;
  if ((skills.bomb || 0) <= 0) {
    if (gameMode === 'infinite' && (skillBuyCount.bomb || 0) >= (INF_SKILL_BUY_CAP.bomb || 0)) {
      showSkillMaxedToast('bomb', player);
      return false;
    }
    if (score < SKILL_META.bomb.price) {
      showToast(`幸运炸弹次数不足，需 ${SKILL_META.bomb.price} 分购买`, player);
      return false;
    }
  }
  const cur = (player === 'p2') ? bombModeP2 : bombModeP1;
  setBombMode(!cur, player);
  const nowOn = (player === 'p2') ? bombModeP2 : bombModeP1;
  if (nowOn) {
    const needBuy = (skills.bomb || 0) <= 0;
    showToast(needBuy ? `炸弹就绪（引爆扣 ${SKILL_META.bomb.price} 分）！请选目标` : '炸弹就绪！请选目标方块或石块引爆', player);
  }
  return true;
}

function executeBombAt(r, c, player = 'p1') {
  setBombMode(false, player);

  const undoSnap = {
    grid: grid.map(row => row.slice()),
    specialGrid: specialGrid.map(row => row.slice()),
    score, combo,
    skills: { ...skills }
  };

  const res = consumeSkillOrBuy('bomb', player);
  if (!res) return;

  const isStone = specialGrid[r][c] === 3;
  const targetVal = grid[r][c];
  playSFX('bomb');

  const targets = [];
  if (isStone) {
    targets.push({ r, c });
  } else {
    for (let rr = 1; rr <= rows; rr++) {
      for (let cc = 1; cc <= cols; cc++) {
        if (specialGrid[rr][cc] !== 3 && grid[rr][cc] === targetVal) targets.push({ r: rr, c: cc });
      }
    }
  }

  hintPair = null;
  if (player === 'p2') selectedP2 = null;
  else selected = null;
  activeSkillAnim = {
    type: 'bomb',
    player,
    startT: performance.now(),
    duration: 900,
    targets,
    isStone,
    shattered: false,
    undoSnap
  };
  showToast(`轰！引爆 ${targets.length} 个${isStone ? '障碍石块' : '方块'}`, player);
}

let levelStartSnapshot = null;

// ================= 游戏主流程：开局、点击消块、计分与过关结算 =================
function startNewGame() {
  levelStartSnapshot = null;
  clearInfProfileCache();
  level = 1;
  score = 0;
  skillCap = 3;
  if (gameMode === 'infinite') {
    const noTimer = (INF_TIME_CONFIGS[timeOptionIdx] || INF_TIME_CONFIGS[0]).mult <= 0;
    skills = { eye: 3, shuffle: 2, match: 1, freeze: noTimer ? 0 : 1, bomb: 1 };
  } else {
    skills = { eye: 3, shuffle: 2, match: 0, freeze: 0, bomb: 0 };
  }
  gameOver = false;
  paused = false;
  startLevel();
}

// 从本关重新开始（恢复进入本关时的分数与技能状态）
function restartCurrentLevel() {
  if (levelStartSnapshot && levelStartSnapshot.level === level) {
    score = levelStartSnapshot.score;
    skillCap = levelStartSnapshot.skillCap;
    skills = { ...levelStartSnapshot.skills };
  }
  gameOver = false;
  paused = false;
  lastTick = performance.now();
  startLevel();
}

function startLevel() {
  shiftAnimToken++;
  activeShiftTiles = null;
  activeSkillAnim = null;
  freezeTimeLeft = 0;
  shiftCycleIdx = 0;
  skillBuyCount = { eye: 0, shuffle: 0, match: 0, freeze: 0, bomb: 0 };
  if (typeof setTimerFrozenUI === 'function') setTimerFrozenUI(false);

  const prevCap = skillCap;
  skillCap = calcSkillCap();

  loadLevelBg(level);
  initBoard(false);

  // 无限模式四向轮换每关随机洗牌方向顺序；经典模式保持原固定顺序
  if (gameMode === 'infinite' && currentShiftMode === 11) {
    shiftDirOrder = [0, 1, 2, 3];
    shuffleArray(shiftDirOrder);
  } else {
    shiftDirOrder = [0, 1, 2, 3];
  }

  if (gameMode === 'classic') {
    maxTime = CLASSIC_TIME_OPTS[timeOptionIdx] || 0;
    timeLeft = maxTime;
    if (level === 4 && skills.match === 0) skills.match = 1;
    if (level === 6 && maxTime > 0 && skills.freeze === 0) skills.freeze = 1;
    if (level === 8 && skills.bomb === 0) skills.bomb = 1;
  } else {
    const actualPairs = Math.floor(countRemaining() / 2);
    maxTime = calcInfiniteLevelTime(actualPairs, level);
    timeLeft = maxTime;
  }

  // 记录本关刚开局时的分数与技能快照（用于失败后“再来一局”恢复本关初始状态）
  levelStartSnapshot = {
    level,
    score,
    skillCap,
    skills: { ...skills }
  };

  setBombMode(false, 'all');
  combo = 0;
  maxLevelCombo = 0;
  undoStack = [];
  selected = null; selectedP2 = null; hintPair = null; linkPath = null; linkAnimating = false;
  pendingTileClickP1 = null; pendingTileClickP2 = null;
  particles = []; floatingTexts = [];

  if (typeof resetRemoteCursorToBoard === 'function') resetRemoteCursorToBoard();
  resizeCanvas();
  updateHUD();
  updateSkillUI();
  pickRandomBgmForLevel();
  saveAutoProgress();

  triggerLevelIntro(skillCap > prevCap);
  syncDebugSelectors();
}

let introBannerTimer = null;
function triggerLevelIntro(capRaised = false) {
  introLock = true;
  introStartT = performance.now();

  let titleStr = `第 ${level} 关`;
  let descStr = '';
  let extraTip = '';

  if (gameMode === 'classic') {
    descStr = `模式：${LEVEL_MODES[Math.max(0, Math.min(LEVEL_MODES.length - 1, level - 1))]}`;
    if (level === 3) extraTip = ' · ★【金色加分牌】首次登场！';
    else if (level === 4) extraTip = ' · 【速配魔棒】技能已解锁！';
    else if (level === 5) extraTip = ' · 【神秘礼盒牌】首次登场！';
    else if (level === 6 && maxTime > 0) extraTip = ' · 【时间冻结】技能已解锁！';
    else if (level === 7 && diffIdx >= 1) extraTip = ' · 【障碍石块牌】首次登场！';
    else if (level === 8) extraTip = ' · 【幸运炸弹】技能已解锁！';
    else if (level === 10 && diffIdx >= 2) extraTip = ' · 【障碍石块牌】增至 4 个！';
  } else {
    const prof = getInfiniteLevelProfile(level);
    const formName = INF_FORMATIONS[prof.formIdx].name;
    const shiftName = LEVEL_MODES[prof.shiftMode];
    let waveTag = '';
    if (prof.isGoldenWave) waveTag = ' · ★黄金福利局';
    else if (prof.isMilestone) waveTag = ' · ★里程碑关卡';
    descStr = `${formName} · ${shiftName}${waveTag}`;
  }

  if (capRaised) extraTip += ` · 技能上限升至 ${skillCap} 次`;

  const banner = document.getElementById('intro-banner');
  document.getElementById('intro-title').textContent = titleStr;
  document.getElementById('intro-desc').textContent = descStr + extraTip;
  banner.classList.add('show');

  clearTimeout(introBannerTimer);
  setTimeout(() => { introLock = false; }, 1050);
  introBannerTimer = setTimeout(() => {
    banner.classList.remove('show');
  }, 2500);
}

// 累加分数并生成逐行上浮渐隐飘字（1P 金/天蓝，2P 霓虹樱桃粉）
function addScore(pts, x, y, subLines = [], player = 'p1') {
  score += pts;
  const isP2 = (player === 'p2');
  const mainCol = isP2 ? '#ff7ae5' : ((gameMode === 'infinite') ? '#7dd3fc' : '#edd168');
  const lineGap = 30;
  const logicH = boardLogicH || fxCanvasEl.height;
  const maxStartY = Math.max(30, logicH - 14 - subLines.length * lineGap);
  const baseY = Math.max(30, Math.min(maxStartY, y));

  floatingTexts.push({
    x, y: baseY, text: `+${pts}`, color: mainCol,
    alpha: 1, vy: -1.05, wait: 0, delay: 16, isMain: true
  });

  for (let i = 0; i < subLines.length; i++) {
    const item = subLines[i];
    floatingTexts.push({
      x,
      y: baseY + (i + 1) * lineGap,
      text: item.text,
      color: isP2 ? '#67e8f9' : item.color,
      alpha: 1,
      vy: -1.05,
      wait: (i + 1) * 12,
      delay: 24,
      isMain: false
    });
  }
}

function revalidateSelectionsAndCursor() {
  if (selected && (!grid[selected.r] || grid[selected.r][selected.c] === 0 ||
      (selected.val && grid[selected.r][selected.c] !== selected.val))) {
    selected = null;
  }
  if (selectedP2 && (!grid[selectedP2.r] || grid[selectedP2.r][selectedP2.c] === 0 ||
      (selectedP2.val && grid[selectedP2.r][selectedP2.c] !== selectedP2.val))) {
    selectedP2 = null;
  }
  if (typeof ensureValidRemoteCursor === 'function') ensureValidRemoteCursor();
}

function spawnBurstParticles(cx, cy, color = '#ffea00') {
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 1.4 + Math.random() * 3.0;
    particles.push({
      x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
      color, alpha: 1, size: 2.5 + Math.random() * 3.0
    });
  }
}

// 处理玩家点击棋盘格（player = 'p1' 鼠标触屏 | 'p2' 遥控器，互不影响）
function handleTileClick(r, c, player = 'p1') {
  if (paused || gameOver || introLock || activeSkillAnim) return;
  if (r < 1 || r > rows || c < 1 || c > cols || grid[r][c] === 0) return;

  const isP2 = (player === 'p2');
  const isBomb = isP2 ? bombModeP2 : bombModeP1;

  if (linkAnimating) {
    if (!isBomb && specialGrid[r][c] !== 3) {
      if (isP2) pendingTileClickP2 = { r, c };
      else pendingTileClickP1 = { r, c };
    }
    return;
  }

  if (isBomb) { executeBombAt(r, c, player); return; }

  if (specialGrid[r][c] === 3) {
    playSFX('bad');
    showToast('障碍石块无法直接消除，可用【幸运炸弹】炸碎', player);
    return;
  }

  let curSel = isP2 ? selectedP2 : selected;
  if (curSel && (!grid[curSel.r] || grid[curSel.r][curSel.c] === 0 ||
      (curSel.val && grid[curSel.r][curSel.c] !== curSel.val))) {
    curSel = null;
    if (isP2) selectedP2 = null; else selected = null;
  }

  const setSel = (v) => {
    if (isP2) selectedP2 = v;
    else selected = v;
    lastStaticKey = '';
  };

  if (!curSel) {
    setSel({ r, c, val: grid[r][c] });
    playSFX('select');
    return;
  }
  if (curSel.r === r && curSel.c === c) {
    setSel(null);
    return;
  }

  const sameIcon = grid[curSel.r][curSel.c] === grid[r][c];
  const path = findPath(curSel.r, curSel.c, r, c);
  if (path) {
    const now = performance.now();
    if (now - lastMatchTime <= 3500) combo++;
    else combo = 1;
    lastMatchTime = now;
    maxLevelCombo = Math.max(maxLevelCombo, combo);

    playSFX('match');
    if (combo >= 5) showToast(`★ 干得漂亮！连击 ×${combo}`, player);

    if (hintPair) {
      const p1 = curSel, p2 = { r, c };
      const matchHint =
        (hintPair[0].r === p1.r && hintPair[0].c === p1.c) ||
        (hintPair[0].r === p2.r && hintPair[0].c === p2.c) ||
        (hintPair[1].r === p1.r && hintPair[1].c === p1.c) ||
        (hintPair[1].r === p2.r && hintPair[1].c === p2.c);
      if (matchHint) hintPair = null;
    }

    const p1 = curSel, p2 = { r, c };
    setSel(null);
    if (isP2) pendingTileClickP2 = null;
    else pendingTileClickP1 = null;
    linkPath = path;
    linkAnimating = true;

    const x1 = offsetX + (p1.c - 0.5) * tileW, y1 = offsetY + (p1.r - 0.5) * tileH;
    const x2 = offsetX + (p2.c - 0.5) * tileW, y2 = offsetY + (p2.r - 0.5) * tileH;
    const burstColor = isP2 ? '#67e8f9' : '#ffea00';
    spawnBurstParticles(x1, y1, burstColor);
    spawnBurstParticles(x2, y2, burstColor);

    setTimeout(() => {
      if (!inGame || gameOver) {
        linkPath = null; linkAnimating = false;
        pendingTileClickP1 = null; pendingTileClickP2 = null;
        return;
      }

      undoStack.push({
        grid: grid.map(row => row.slice()),
        specialGrid: specialGrid.map(row => row.slice()),
        score, combo,
        skills: { ...skills }
      });

      const lvFactor = (gameMode === 'infinite') ? (1 + level * 0.4) : level;
      const baseGain = 10 * lvFactor + 10;
      let multiplier = 1 + (combo - 1) * 0.2;

      const subLines = [];
      if (combo > 1) {
        subLines.push({
          text: `连击 ×${combo}`,
          color: (gameMode === 'infinite') ? '#6ed6ce' : '#7ae0a5'
        });
      }

      const turns = Math.max(0, path.length - 2);
      if (turns === 1) {
        multiplier *= 1.2;
        subLines.push({ text: '一折 +20%', color: '#93c5fd' });
      } else if (turns >= 2) {
        multiplier *= 1.5;
        subLines.push({ text: '二折 +50%', color: '#67e8f9' });
      }

      if (specialGrid[p1.r][p1.c] === 1 || specialGrid[p2.r][p2.c] === 1) {
        multiplier *= 3;
        subLines.push({ text: '金色 3倍', color: '#f5be41' });
        if (maxTime > 0) timeLeft = Math.min(maxTime, timeLeft + 5);
      }
      if (specialGrid[p1.r][p1.c] === 2 || specialGrid[p2.r][p2.c] === 2) {
        triggerGiftBoxReward(player);
      }

      const totalGain = Math.round(baseGain * multiplier);
      addScore(totalGain, x2, y2 - 12, subLines, player);

      grid[p1.r][p1.c] = 0; specialGrid[p1.r][p1.c] = 0;
      grid[p2.r][p2.c] = 0; specialGrid[p2.r][p2.c] = 0;
      linkPath = null;
      if (maxTime > 0) timeLeft = Math.min(maxTime, timeLeft + 2);
      updateHUD();
      updateSkillUI();

      if (countRemaining() === 0) {
        pendingTileClickP1 = null;
        pendingTileClickP2 = null;
        linkAnimating = false;
        onLevelClear();
      } else {
        runShiftWithAnimation(currentShiftMode, () => {
          linkAnimating = false;
          if (hintPair && (grid[hintPair[0].r][hintPair[0].c] === 0 || grid[hintPair[1].r][hintPair[1].c] === 0 ||
              grid[hintPair[0].r][hintPair[0].c] !== grid[hintPair[1].r][hintPair[1].c])) {
            hintPair = null;
          }
          checkDeadlock();
          revalidateSelectionsAndCursor();
          updateHUD();
          updateSkillUI();
          saveAutoProgress();
          if (pendingTileClickP1 && !paused && !gameOver && !introLock && !activeSkillAnim) {
            const pt1 = pendingTileClickP1; pendingTileClickP1 = null;
            handleTileClick(pt1.r, pt1.c, 'p1');
          } else {
            pendingTileClickP1 = null;
          }
          if (pendingTileClickP2 && !paused && !gameOver && !introLock && !activeSkillAnim) {
            const pt2 = pendingTileClickP2; pendingTileClickP2 = null;
            handleTileClick(pt2.r, pt2.c, 'p2');
          } else {
            pendingTileClickP2 = null;
          }
        }, [p1, p2]);
      }
    }, 145);
  } else {
    playSFX(sameIcon ? 'same_bad' : 'bad');
    setSel({ r, c, val: grid[r][c] });
  }
}

function triggerGiftBoxReward(player = 'p1') {
  const pool = ['skill', 'score'];
  if (maxTime > 0) pool.push('time');
  const g = pool[Math.floor(Math.random() * pool.length)];
  let txt = '';
  if (g === 'time') {
    timeLeft = Math.min(maxTime, timeLeft + 12);
    txt = '★ 礼盒奖励：时间 +12秒';
  } else if (g === 'skill') {
    const unlocked = SKILL_KEYS.filter(k => isSkillUnlocked(k));
    const s = unlocked[Math.floor(Math.random() * unlocked.length)] || 'eye';
    skills[s] = Math.min(skillCap, (skills[s] || 0) + 1);
    txt = `★ 礼盒奖励：${SKILL_META[s].name} +1`;
    updateSkillUI();
  } else {
    score += 300;
    txt = '★ 礼盒奖励：分数 +300';
  }
  showToast(txt, player);
  updateHUD();
  updateSkillUI();
}

function checkDeadlock() {
  if (findAnyValidPair()) return;
  const ok = initBoard(true);
  playSFX('shuffle');
  lastStaticKey = '';
  renderStaticBoard();
  showToast(ok ? '当前已无解，系统已自动重排方块与石块！' : '当前已无解，系统自动免费洗牌！', 'system');
}

function onLevelClear() {
  let winSfx = 'win2';
  if (gameMode === 'classic') {
    if (level >= 12) winSfx = 'win3';
    else winSfx = (level % 2 === 0) ? 'win1' : 'win2';
  } else {
    if (level % 5 === 0) winSfx = 'win3';
    else winSfx = (level % 2 === 1) ? 'win1' : 'win2';
  }
  playSFX(winSfx);

  const lvScale = level;
  const clearBonus = lvScale * 200;
  const timeBonus = maxTime === 0 ? 100 * lvScale : Math.floor(timeLeft) * lvScale;
  score += clearBonus + timeBonus;

  let stars = 1;
  const timeRatio = maxTime > 0 ? (timeLeft / maxTime) : 0.6;
  if (timeRatio >= 0.35 || maxLevelCombo >= 3) stars = 2;
  if (timeRatio >= 0.55 && maxLevelCombo >= 4) stars = 3;

  let starStr = '★☆☆ 良好';
  let extraGift = '';
  if (stars === 2) starStr = '★★☆ 优秀';
  if (stars === 3) {
    starStr = '★★★ 完美！';
    const unlocked = SKILL_KEYS.filter(k => isSkillUnlocked(k));
    const rewardKey = unlocked[Math.floor(Math.random() * unlocked.length)] || 'eye';
    skills[rewardKey] = Math.min(skillCap, (skills[rewardKey] || 0) + 1);
    score += 200;
    extraGift = `<br><b style="color:#edd168">★ 3 星大礼包：${SKILL_META[rewardKey].name}+1、分数+200！</b>`;
  }

  if (gameMode === 'classic' && level >= 12) {
    updateSkillUI();
    saveRank(score, DIFFICULTIES[diffIdx].name, '经典-全部通关', 'classic');
    triggerGameOver(`恭喜通关全部 12 关！评星：${starStr}${extraGift}<br>最终总分：${score}`, true);
    return;
  }

  let supplyText = '';
  if (gameMode === 'classic') {
    const basicKey = (level % 2 === 1) ? 'eye' : 'shuffle';
    skills[basicKey] = Math.min(skillCap, (skills[basicKey] || 0) + 1);
    supplyText = `过关补给：${SKILL_META[basicKey].name} +1`;
    if (level === 3) supplyText += '（下关解锁【速配魔棒】！）';
    else if (level === 5 && maxTime > 0) supplyText += '（下关解锁【时间冻结】！）';
    else if (level === 7) supplyText += '（下关解锁【幸运炸弹】！）';
  } else {
    const prof = getInfiniteLevelProfile(level);
    if (prof.isMilestone) {
      const unlocked = SKILL_KEYS.filter(k => isSkillUnlocked(k));
      const sKey = unlocked[Math.floor(Math.random() * unlocked.length)] || 'eye';
      skills[sKey] = Math.min(skillCap, (skills[sKey] || 0) + 1);
      score += 300;
      supplyText = `<b style="color:#7dd3fc">里程碑补给：${SKILL_META[sKey].name} +1、分数 +300！</b>`;
    } else {
      const bKey = (level % 2 === 1) ? 'eye' : 'shuffle';
      skills[bKey] = Math.min(skillCap, (skills[bKey] || 0) + 1);
      supplyText = `过关补给：${SKILL_META[bKey].name} +1`;
    }
  }

  updateSkillUI();
  updateHUD();
  paused = true;
  // 过关弹窗期间场上已无方块，普通 saveAutoProgress 会跳过；
  // 这里单独存一条"过场存档"，带 pendingTransition 标记，
  // 若玩家停在弹窗时被系统杀进程，下次启动可直接恢复到本关结束后的奖励状态、进入下一关
  saveTransitionProgress();
  showMessage(
    `第 ${level} 关过关！`,
    `本关评级：<b style="color:#edd168;font-size:23px;">${starStr}</b>${extraGift}<br>` +
    `过关奖励 +${clearBonus}，时间加分 +${timeBonus}<br>${supplyText}`,
    '进入下一关',
    () => { level++; paused = false; startLevel(); }
  );
}

function triggerGameOver(reason, isWin = false) {
  gameOver = true;
  paused = true;
  setBombMode(false, 'all');
  // 结束弹窗前停掉局内 BGM（不影响独立的 lose 音效）
  if (typeof stopGameBgm === 'function') stopGameBgm();
  if (!isWin) {
    // 失败/超时：不清档，而是存一条"失败存档"（带 pendingGameOver 标记）。
    // 无论点"再来一局"还是"返回标题"，或者被杀后台，下次打开都能从本关开局状态重玩同一关。
    playSFX('lose');
    const modeTag = gameMode === 'infinite' ? '无限' : '经典';
    saveRank(score, DIFFICULTIES[diffIdx].name, `${modeTag}-第${level}关`, gameMode);
    saveGameOverSnapshot();
  } else {
    // 全部通关：正常清档
    clearAutoSave();
  }
  updateHUD();
  showMessage(isWin ? '全部通关！' : '游戏结束', `${reason}<br>本次最终分数：<b>${score}</b>`, '再来一局', () => {
    if (isWin) {
      startNewGame();       // 全部通关后再来一局：从头开始
    } else {
      restartCurrentLevel(); // 失败/超时再来一局：从本关开始
    }
  }, true, () => {
    backToTitle();
  }, '返回标题');
}

// ================= 自动存档与读取（经典 / 无限双档独立） =================
function getAutoSaveKey(mode = gameMode) {
  return mode === 'infinite' ? 'zzllk_autosave_v5_infinite' : 'zzllk_autosave_v5_classic';
}

function saveAutoProgress() {
  if (!inGame || gameOver) return;
  try {
    let rem = 0;
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        if (grid[r] && grid[r][c] > 0 && specialGrid[r][c] !== 3) rem++;
      }
    }
    if (rem <= 0) return;
    const data = {
      v: 5,
      gameMode,
      diffIdx,
      timeOptionIdx,
      level,
      currentShiftMode,
      shiftCycleIdx,
      shiftDirOrder: shiftDirOrder.slice(),
      currentFormationIdx,
      score,
      maxTime,
      timeLeft,
      freezeTimeLeft,
      combo,
      maxLevelCombo,
      skillCap,
      skills: { ...skills },
      skillBuyCount: { ...skillBuyCount },
      grid: grid.map(r => r.slice()),
      specialGrid: specialGrid.map(r => r.slice()),
      undoStack: undoStack.slice(-6),
      levelStartSnapshot: levelStartSnapshot ? { ...levelStartSnapshot, skills: { ...levelStartSnapshot.skills } } : null,
      savedAt: Date.now()
    };
    localStorage.setItem(getAutoSaveKey(gameMode), JSON.stringify(data));
  } catch (e) {}
}

// 过关弹窗专用：棋盘已清空，普通存档会被 rem<=0 跳过，这里单独存一条带 pendingTransition 的过场存档
function saveTransitionProgress() {
  if (!inGame || gameOver) return;
  try {
    const data = {
      v: 5,
      gameMode,
      diffIdx,
      timeOptionIdx,
      level,
      currentShiftMode,
      shiftCycleIdx,
      currentFormationIdx,
      score,
      maxTime,
      timeLeft,
      freezeTimeLeft,
      combo,
      maxLevelCombo,
      skillCap,
      skills: { ...skills },
      pendingTransition: true,
      levelStartSnapshot: levelStartSnapshot ? { ...levelStartSnapshot, skills: { ...levelStartSnapshot.skills } } : null,
      savedAt: Date.now()
    };
    localStorage.setItem(getAutoSaveKey(gameMode), JSON.stringify(data));
  } catch (e) {}
}

function clearAutoSave(mode = gameMode) {
  try { localStorage.removeItem(getAutoSaveKey(mode)); } catch (e) {}
}

// 失败/超时专用：存一条"失败存档"（带 pendingGameOver 标记）。
// 只存本关开局时的分数/技能/关数快照（levelStartSnapshot），不存棋盘。
// 下次读取时等效于点了"再来一局"，从本关开局状态重玩同一关。
function saveGameOverSnapshot() {
  if (!inGame) return;
  try {
    const snap = levelStartSnapshot;
    if (!snap || snap.level !== level) return;
    const prof = (gameMode === 'infinite') ? getInfiniteLevelProfile(level) : null;
    const data = {
      v: 5,
      gameMode,
      diffIdx,
      timeOptionIdx,
      level,
      currentShiftMode,
      currentFormationIdx,
      score: snap.score,
      maxTime: (gameMode === 'infinite') ? (prof ? prof.levelTime : 0) : (CLASSIC_TIME_OPTS[timeOptionIdx] || 0),
      timeLeft: (gameMode === 'infinite') ? (prof ? prof.levelTime : 0) : (CLASSIC_TIME_OPTS[timeOptionIdx] || 0),
      combo: 0,
      maxLevelCombo: 0,
      skillCap: snap.skillCap,
      skills: { ...snap.skills },
      pendingGameOver: true,
      levelStartSnapshot: { ...snap, skills: { ...snap.skills } },
      savedAt: Date.now()
    };
    localStorage.setItem(getAutoSaveKey(gameMode), JSON.stringify(data));
  } catch (e) {}
}

function loadAutoSave(mode = gameMode) {
  try {
    const raw = localStorage.getItem(getAutoSaveKey(mode));
    if (!raw) return null;
    const d = JSON.parse(raw);
    const cfg = DIFFICULTIES[d.diffIdx];
    if (!d || d.v !== 5 || d.gameMode !== mode || !cfg) return null;
    // 过场存档（过关弹窗期间）：无棋盘数据，校验关键字段即可，恢复时由 resumeAutoSave 直接生成下一关
    if (d.pendingTransition) {
      if (typeof d.level !== 'number' || d.level < 1 || !d.skills) return null;
      return d;
    }
    // 失败存档（GAME OVER 弹窗期间）：无棋盘数据，校验关键字段即可，恢复时由 resumeAutoSave 从本关开局重玩
    if (d.pendingGameOver) {
      if (typeof d.level !== 'number' || d.level < 1 || !d.skills) return null;
      return d;
    }
    if (!Array.isArray(d.grid) || d.grid.length !== cfg.rows + 2) return null;
    if (d.maxTime > 0 && d.timeLeft <= 0) return null;
    let rem = 0;
    for (let r = 1; r <= cfg.rows; r++) {
      for (let c = 1; c <= cfg.cols; c++) {
        if (d.grid[r][c] > 0 && d.specialGrid[r][c] !== 3) rem++;
      }
    }
    if (rem <= 0) return null;
    return d;
  } catch (e) {
    return null;
  }
}

function loadLatestAutoSave() {
  const c = loadAutoSave('classic');
  const inf = loadAutoSave('infinite');
  if (c && inf) return (inf.savedAt || 0) >= (c.savedAt || 0) ? inf : c;
  return c || inf || null;
}

function resumeAutoSave(d) {
  gameMode = d.gameMode === 'infinite' ? 'infinite' : 'classic';
  diffIdx = d.diffIdx;
  // 不恢复 currentTheme / bgmEnabled / sfxEnabled：它们由标题页全局偏好独立记忆
  timeOptionIdx = (d.timeOptionIdx >= 0 && d.timeOptionIdx <= 3) ? d.timeOptionIdx : 0;

  setTitleGameMode(gameMode, true);
  setActiveBtn('title-diff-opts', diffIdx);
  setActiveBtn('title-time-opts', timeOptionIdx);

  const cfg = DIFFICULTIES[diffIdx];
  cols = cfg.cols;
  rows = cfg.rows;
  score = d.score;
  skillCap = d.skillCap || calcSkillCap();
  skills = d.skills ? { ...d.skills } : { eye: 3, shuffle: 2, match: 0, freeze: 0, bomb: 0 };
  const noTimer = (gameMode === 'infinite')
    ? (INF_TIME_CONFIGS[timeOptionIdx] || INF_TIME_CONFIGS[0]).mult <= 0
    : (CLASSIC_TIME_OPTS[timeOptionIdx] || 0) === 0;
  if (noTimer && skills.freeze) skills.freeze = 0;

  gameOver = false;
  paused = false;
  setBombMode(false, 'all');
  shiftAnimToken++;
  activeShiftTiles = null;
  activeSkillAnim = null;
  particles = [];
  floatingTexts = [];
  introLock = false;

  playSFX('start');
  stopTitleBgm();
  document.getElementById('title-screen').style.display = 'none';
  document.getElementById('game-screen').style.display = 'flex';
  applyGameScreenTheme();
  inGame = true;

  // 过场存档：刚过关、奖励已结算，棋盘已清空——等效于玩家当时点了"进入下一关"
  if (d.pendingTransition) {
    level = d.level + 1;
    combo = 0;
    maxLevelCombo = 0;
    lastMatchTime = 0;
    selected = null; selectedP2 = null; hintPair = null; linkPath = null; linkAnimating = false;
    pendingTileClickP1 = null; pendingTileClickP2 = null;
    lastTick = performance.now();
    startLevel(); // 内部会重算 skillCap/levelTime、生成新棋盘，并 saveAutoProgress 覆盖过场存档
    showToast(`已恢复进度，进入第 ${level} 关`, 'system');
    return;
  }

  // 失败存档：GAME OVER 时存的本关开局状态——等效于玩家当时点了"再来一局"，从本关开局重玩
  if (d.pendingGameOver) {
    level = d.level;
    levelStartSnapshot = (d.levelStartSnapshot && d.levelStartSnapshot.level === level)
      ? { ...d.levelStartSnapshot, skills: { ...d.levelStartSnapshot.skills } }
      : { level, score, skillCap, skills: { ...skills } };
    combo = 0;
    maxLevelCombo = 0;
    lastMatchTime = 0;
    selected = null; selectedP2 = null; hintPair = null; linkPath = null; linkAnimating = false;
    pendingTileClickP1 = null; pendingTileClickP2 = null;
    lastTick = performance.now();
    startLevel(); // 内部生成新棋盘，并 saveAutoProgress 覆盖失败存档
    showToast(`已恢复进度，继续玩第 ${level} 关`, 'system');
    return;
  }

  // —— 普通中途存档：以下为原有棋盘恢复逻辑（从这里开始保持不变）——
  level = d.level;
  currentShiftMode = d.currentShiftMode || 0;
  shiftCycleIdx = d.shiftCycleIdx || 0;
  shiftDirOrder = (Array.isArray(d.shiftDirOrder) && d.shiftDirOrder.length === 4)
    ? d.shiftDirOrder.slice() : [0, 1, 2, 3];
  currentFormationIdx = (typeof d.currentFormationIdx === 'number') ? d.currentFormationIdx : 9;
  skillBuyCount = (gameMode === 'infinite' && d.skillBuyCount)
    ? { eye: 0, shuffle: 0, match: 0, freeze: 0, bomb: 0, ...d.skillBuyCount }
    : { eye: 0, shuffle: 0, match: 0, freeze: 0, bomb: 0 };
  maxTime = d.maxTime;
  timeLeft = d.maxTime > 0 ? Math.max(3, d.timeLeft) : 0;
  freezeTimeLeft = (d.maxTime > 0 && d.freezeTimeLeft > 0) ? d.freezeTimeLeft : 0;
  if (typeof setTimerFrozenUI === 'function') setTimerFrozenUI(freezeTimeLeft > 0);
  combo = d.combo || 0;
  maxLevelCombo = d.maxLevelCombo || 0;
  lastMatchTime = 0;
  levelStartSnapshot = (d.levelStartSnapshot && d.levelStartSnapshot.level === level)
    ? { ...d.levelStartSnapshot, skills: { ...d.levelStartSnapshot.skills } }
    : { level, score, skillCap, skills: { ...skills } };
  grid = d.grid.map(r => r.slice());
  specialGrid = d.specialGrid.map(r => r.slice());
  undoStack = Array.isArray(d.undoStack) ? d.undoStack : [];
  selected = null;
  selectedP2 = null;
  hintPair = null;
  linkPath = null;
  linkAnimating = false;
  pendingTileClickP1 = null;
  pendingTileClickP2 = null;
  if (typeof resetRemoteCursorToBoard === 'function') resetRemoteCursorToBoard();

  loadLevelBg(level);
  resizeCanvas();
  updateHUD();
  updateSkillUI();
  pickRandomBgmForLevel();
  lastTick = performance.now();
  lastStaticKey = '';
  renderStaticBoard();
  clearFxLayer();
  showToast(`已恢复${gameMode === 'infinite' ? '无限模式' : '经典模式'}进度：第 ${level} 关`, 'system');
}

// clearOnCancel=false 用于"杀后台重开"场景：点取消=留在标题画面，且保留存档不删除
function promptResumeSave(saved, onDiscard = null, cancelText = '放弃存档', clearOnCancel = true) {
  const cfg = DIFFICULTIES[saved.diffIdx] || DIFFICULTIES[0];
  const mName = saved.gameMode === 'infinite' ? '无限模式' : '经典模式';
  let timeStr = '';
  if (saved.savedAt) {
    const dt = new Date(saved.savedAt);
    timeStr = `${dt.getFullYear()}/${dt.getMonth() + 1}/${dt.getDate()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
  }
  // 旧存档可能没有 timeOptionIdx 字段，此时时限显示 "-"
  const limitStr = (typeof saved.timeOptionIdx === 'number' && saved.timeOptionIdx >= 0 && saved.timeOptionIdx <= 3)
    ? TIME_LIMIT_LABELS[saved.timeOptionIdx] : '-';
  // 显示"将要进入的关数"：过场存档=已通关、进入下一关；其余=当前关
  const resumeLevel = saved.pendingTransition ? saved.level + 1 : saved.level;
  showMessage(
    '发现上次未完成的进度',
    `${timeStr}<br>${mName} | ${cfg.name} | 时限 ${limitStr} | 第 ${resumeLevel} 关 | 分数 ${saved.score}<br>要继续玩吗？`,
    '继续玩',
    () => { resumeAutoSave(saved); },
    true,
    () => { if (clearOnCancel) clearAutoSave(saved.gameMode); if (onDiscard) onDiscard(); },
    cancelText
  );
}

// ================= 安卓切后台静音 + 自动存档与暂停 =================
let appInBackground = false;

window.onAppPause = function() {
  if (appInBackground) return;
  appInBackground = true;
  document.body.classList.add('app-paused');

  // 1. 停止背景音乐并立刻挂起 Web Audio（彻底消音，零延迟）
  if (typeof stopTitleBgm === 'function') stopTitleBgm();
  if (typeof stopGameBgm === 'function') stopGameBgm();
  if (audioCtx && audioCtx.state === 'running') {
    try { audioCtx.suspend(); } catch (e) {}
  }

  // 2. 局内切后台：自动存档 + 自动暂停并隐藏牌面
  if (inGame && !gameOver) {
    saveAutoProgress();

    const hasOpenModal = document.querySelector('.modal-mask.show');
    if (!paused && !hasOpenModal) {
      paused = true;
      setBombMode(false, 'all');
      lastStaticKey = '';
      renderStaticBoard();
      clearFxLayer();
      showPauseModal('应用切到后台，时间已自动暂停。');
    } else if (!paused) {
      paused = true;
    }
  }
};

window.onAppResume = function() {
  if (!appInBackground) return;
  appInBackground = false;
  document.body.classList.remove('app-paused');

  lastTick = performance.now();

  if (audioCtx && audioCtx.state !== 'running') {
    try { audioCtx.resume(); } catch (e) {}
  }

  // 在标题画面且开启了音乐时恢复标题音乐；在局内则保持暂停等待玩家点击“继续游戏”
  if (!inGame && bgmEnabled && typeof playTitleBgm === 'function') {
    playTitleBgm();
  }
};