/**
 * 首帧 loading 的静态壳。
 *
 * Umi 4 已经没有 document.ejs 了，这里用 modifyHTML 把一段不依赖 JS 的 loading 注入 index.html：
 * 它在 umi.js 下载、React 挂载这段时间里先把画面撑住，避免白屏被当成“页面坏了”。
 * React 挂载后由 app.jsx 里的 BootScreenCleanup 移除，后续状态交给 @geodaoyu/chu-ui 的 LoadingScreen。
 *
 * 用 .cjs 是因为根 package.json 是 "type": "module"，CJS 的 require 才能直接加载这个插件。
 */
const STYLE = `
#boot-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  background: #fafbfc;
  color: #1f2329;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial,
    'PingFang SC', 'Microsoft YaHei', sans-serif;
  transition: opacity 0.3s ease;
}
#boot-screen .boot-screen__logo {
  width: 56px;
  height: 56px;
  animation: boot-screen-breathe 1.8s ease-in-out infinite;
}
#boot-screen .boot-screen__logo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
#boot-screen .boot-screen__spinner {
  width: 20px;
  height: 20px;
  border: 3px solid #e5e6eb;
  border-top-color: #1677ff;
  border-radius: 50%;
  animation: boot-screen-spin 0.9s linear infinite;
}
#boot-screen .boot-screen__text {
  font-size: 14px;
  letter-spacing: 0.5px;
  color: #4e5969;
}
#boot-screen .boot-screen__hint {
  position: absolute;
  bottom: 48px;
  font-size: 12px;
  color: #86909c;
  opacity: 0;
  transition: opacity 0.3s ease;
}
#boot-screen .boot-screen__hint.is-visible {
  opacity: 1;
}
@keyframes boot-screen-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes boot-screen-breathe {
  0%,
  100% {
    opacity: 0.9;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.04);
  }
}
@media (prefers-reduced-motion: reduce) {
  #boot-screen .boot-screen__logo,
  #boot-screen .boot-screen__spinner {
    animation: none;
  }
}
`;

const SCREEN = `
<div id="boot-screen">
  <div class="boot-screen__logo"><img src="./logo.svg" alt="" /></div>
  <div class="boot-screen__spinner"></div>
  <div class="boot-screen__text">正在加载…</div>
  <div class="boot-screen__hint" id="boot-screen-hint"></div>
</div>
`;

// 连 JS 都没跑起来（bundle 404、语法错误）时，至少给个解释，而不是一直转圈。
const SCRIPT = `
(function () {
  window.setTimeout(function () {
    var screen = document.getElementById('boot-screen');
    if (!screen) return;
    var hint = document.getElementById('boot-screen-hint');
    if (!hint) return;
    hint.textContent = '加载时间较长，请检查网络后刷新重试';
    hint.className = 'boot-screen__hint is-visible';
  }, 20000);
})();
`;

module.exports = (api) => {
  api.modifyHTML(($) => {
    $('head').append(`<style id="chu-boot-screen-style">${STYLE}</style>`);
    $('body').prepend(`${SCREEN}<script>${SCRIPT}</script>`);
    return $;
  });
};
