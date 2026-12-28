// ================= 平台与屏幕比例识别（16:9 两侧按钮 / 4:3 底部按钮） =================
function isAndroidTv() {
  return !!(window.AndroidApp);
}

function applyLayoutMode() {
  const isTv = isAndroidTv();
  const winW = window.innerWidth || document.documentElement.clientWidth || 1024;
  const winH = window.innerHeight || document.documentElement.clientHeight || 768;
  // 按长边÷短边计算比例，避免竖屏启动瞬间误判为 4:3（16:9≈1.78，4:3≈1.33）
  const ratio = Math.max(winW, winH) / Math.max(1, Math.min(winW, winH));
  // TV WebView 强制两侧布局；PWA 按屏幕长短边比例自动切换
  const tvLayout = isTv || ratio >= 1.55;
  document.body.classList.toggle('tv-native', isTv);
  document.body.classList.toggle('layout-tv', tvLayout);
  document.body.classList.toggle('layout-ipad', !tvLayout);
  return tvLayout;
}
// 布局模式只在启动时确定一次，窗口缩放时不重新切换（16:9 / 4:3 各自布局保持稳定）
const INITIAL_TV_LAYOUT = applyLayoutMode();

// iPad PWA 独立模式标记
if (window.navigator && window.navigator.standalone) {
  document.body.classList.add('ios-standalone');
}

// ================= 画面等比缩放自适应 =================
function updateViewportScale() {
  const vp = document.getElementById('app-viewport');
  if (!vp) return;
  const designW = INITIAL_TV_LAYOUT ? 1280 : 1024;
  const designH = INITIAL_TV_LAYOUT ? 720 : 768;
  let winW = window.innerWidth || document.documentElement.clientWidth || designW;
  let winH = window.innerHeight || document.documentElement.clientHeight || designH;
  // iPadOS PWA 独立全屏模式下，window.innerHeight 可能少算顶部状态栏高度或冷启动滞后
  if (document.body.classList.contains('ios-standalone')) {
    const docRect = document.documentElement.getBoundingClientRect();
    const vvW = (window.visualViewport && window.visualViewport.width) || 0;
    const vvH = (window.visualViewport && window.visualViewport.height) || 0;
    winW = Math.max(winW, document.documentElement.clientWidth || 0, docRect.width || 0, vvW);
    winH = Math.max(winH, document.documentElement.clientHeight || 0, docRect.height || 0, vvH);
  }
  const scale = Math.min(winW / designW, winH / designH);
  // 16:9 与 4:3 等任意窗口比例下都铺满整个窗口，不留黑边
  const vpW = Math.ceil(winW / scale);
  const vpH = Math.ceil(winH / scale);
  vp.style.width = vpW + 'px';
  vp.style.height = vpH + 'px';
  vp.style.transform = 'translate(0px, 0px) scale(' + scale + ')';
}
updateViewportScale();

// 同步 body 背景状态（区分标题画面与局内画面）
function syncBodyBgState() {
  const gs = document.getElementById('game-screen');
  if (!gs) return;
  const isShown = window.getComputedStyle(gs).display !== 'none';
  document.body.classList.toggle('in-game-bg', isShown);
}
syncBodyBgState();
const _gsEl = document.getElementById('game-screen');
if (_gsEl && typeof MutationObserver === 'function') {
  new MutationObserver(syncBodyBgState).observe(_gsEl, { attributes: true, attributeFilter: ['style'] });
}

// ================= 全局生命周期与窗口监听 =================
function handleViewportResize() {
  updateViewportScale();
  resizeCanvas();
  if (inGame && !paused && !gameOver) {
    renderStaticBoard();
    clearFxLayer();
  }
}
window.addEventListener('load', handleViewportResize);
window.addEventListener('resize', handleViewportResize);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleViewportResize);
}
window.addEventListener('orientationchange', () => {
  handleViewportResize();
  setTimeout(handleViewportResize, 150);
});

// 电脑浏览器首次交互时自动解锁 AudioContext 并续播标题音乐
['pointerdown', 'mousedown', 'keydown'].forEach(evt => {
  document.addEventListener(evt, () => {
    ensureAudioCtx();
    if (bgmEnabled && !inGame && !midiIsPlaying) playTitleBgm();
  }, { once: true });
});

// iPadOS 15 音频解锁：监听 touchend / click / keydown，确认 running 后再移除
function handleFirstAudioUnlock() {
  unlockIosAudio(() => {
    document.removeEventListener('touchend', handleFirstAudioUnlock, true);
    document.removeEventListener('click', handleFirstAudioUnlock, true);
    document.removeEventListener('keydown', handleFirstAudioUnlock, true);
    if (bgmEnabled && !inGame && !midiIsPlaying) {
      playTitleBgm();
    }
  });
}
document.addEventListener('touchend', handleFirstAudioUnlock, true);
document.addEventListener('click', handleFirstAudioUnlock, true);
document.addEventListener('keydown', handleFirstAudioUnlock, true);

// 页面关闭或切后台时自动存档 / 静音 / 暂停
window.addEventListener('beforeunload', saveAutoProgress);
window.addEventListener('pagehide', () => {
  // pagehide 是杀进程前的最后同步机会：无论是否已切后台，都再兜底同步落盘一次
  if (typeof saveAutoProgress === 'function') saveAutoProgress();
  window.onAppPause();
});
window.addEventListener('pageshow', () => {
  if (!document.hidden) window.onAppResume();
  if (document.body.classList.contains('ios-standalone')) {
    handleViewportResize();
    setTimeout(handleViewportResize, 200);
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    window.onAppPause();
  } else {
    window.onAppResume();
  }
});

// ================= 启动初始化序列 =================
// 先恢复标题页全局偏好（方块图案、音乐/音效开关），再播放标题音乐
loadGlobalPrefs();
syncTitlePrefUI();
// 标题页默认经典模式，鼠标样式随模式自动切换（经典荧光绿 / 无限荧光蓝）
setTitleGameMode('classic', true);
syncDebugSelectors();
document.getElementById('debug-panel').style.display = ENABLE_DEBUG ? '' : 'none';

preloadMasterTiles();
preloadWavSounds();

playTitleBgm();
requestAnimationFrame(gameLoop);

// 清理旧版单档键，并检查是否有上次未完成的局内进度
try { localStorage.removeItem('zzllk_autosave_v5'); } catch (e) {}
const _startupSave = loadLatestAutoSave();
if (_startupSave) {
  setTimeout(() => {
    if (!inGame) promptResumeSave(_startupSave, null, '不玩了', false);
  }, 150);
}

// 刷新标题版本号角标，并通知安卓原生启动成功（解除看门狗）
initOtaVersionBadge();
if (window.AndroidApp && typeof window.AndroidApp.onPageReady === 'function') {
  window.AndroidApp.onPageReady();
}

// ================= PWA 离线缓存（安卓 TV WebView 下跳过，避免与 OTA 热更新冲突） =================
if (!window.AndroidApp && 'serviceWorker' in navigator && window.location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    const hadController = !!navigator.serviceWorker.controller;
    let refreshing = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshing || inGame) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) reg.update().catch(() => {});
      });
    }).catch(() => {});
  });
}
