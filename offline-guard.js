/* A9 HUB · 离线百科与赛道版：范围守卫 + 小增强（无外部依赖） */
(function () {
  'use strict';
  var ALLOWED = [
    /^\/cars$/,
    /^\/cars\/\d+$/,
    /^\/compare$/,
    /^\/maps$/,
    /^\/maps\/\d+$/,
  ];

  function isAllowed(pathname) {
    return ALLOWED.some(function (re) { return re.test(pathname); });
  }

  function readHashPath() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw) return '/';
    return raw.split('?')[0].split('#')[0] || '/';
  }

  function fallbackFor(p) {
    return p.indexOf('/maps') === 0 || p.indexOf('/gauntlet') === 0 ? '#/maps' : '#/cars';
  }

  // Before the app boots: normalize the hash so unsupported pages are never mounted.
  (function normalizeInitial() {
    var p = readHashPath();
    if (p === '/' || p === '') {
      try { history.replaceState(null, '', '#/cars'); } catch (e) { location.hash = '#/cars'; }
    } else if (!isAllowed(p)) {
      try { history.replaceState(null, '', fallbackFor(p)); } catch (e) { location.hash = fallbackFor(p); }
    }
  })();

  window.addEventListener('hashchange', function () {
    var p = readHashPath();
    if (p === '/' || !isAllowed(p)) {
      location.replace(fallbackFor(p === '/' ? '' : p));
    }
  });

  var toastTimer = null;
  function toast(message) {
    var el = document.getElementById('offline-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'offline-toast';
      el.className = 'offline-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2400);
  }
  window.__offlineToast = toast;

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (a.classList.contains('wt-brand')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (location.hash !== '#/cars') location.hash = '#/cars';
      return;
    }
    if (href.indexOf('#/') === 0) {
      var p = href.slice(1).split('?')[0];
      if (!isAllowed(p)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        toast('本页仅保留国服「车辆百科」与「赛道数据」');
      }
    }
  }, true);

  // Footer
  document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('offline-footer')) return;
    var f = document.createElement('footer');
    f.id = 'offline-footer';
    f.className = 'offline-footer';
    f.innerHTML =
      '<div class="offline-footer-in">' +
      '<div><strong>A9 HUB</strong><span>车辆百科 · 赛道数据 <em>国服资料库</em></span></div>' +
      '<div class="offline-footer-meta">国服 353 辆 · 22 个地区 · 263 条赛道 · 快照 2026-12-31</div>' +
      '</div>';
    document.body.appendChild(f);
  });

  // In-page upgrade simulator buttons belong to the out-of-scope tools module.
  // Hide them (their modal depends on a separate tuning table). The encyclopedia's
  // own 性能 / 开法·物理 / 养成 tabs remain fully available.
  var sweepScheduled = false;
  function hideElement(el) {
    if (el && !el.classList.contains('offline-hide')) el.classList.add('offline-hide');
  }
  function sweepOutOfScope() {
    sweepScheduled = false;
    // The car-list hero shows counters for the removed 3D showroom and local garage.
    // Keep the live hit counter, remove the unrelated counters and import action.
    var staleMeta = document.querySelectorAll('.wtc-meta-strip > span:not(:first-child), .wtc-inline-action');
    for (var m = 0; m < staleMeta.length; m++) hideElement(staleMeta[m]);
    var buttons = document.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var txt = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (txt === '改装' || txt === '改装模拟' || txt === '打开互动改装模拟器') {
        hideElement(b);
      }
      // The local-garage filter only filters an imported garage, which is not part of
      // this CN encyclopedia build. Hide the toolbar entry.
      if (b.classList.contains('wtc-tool-btn') && txt.indexOf('车库') !== -1) hideElement(b);
    }
  }
  function scheduleSweep() {
    if (sweepScheduled) return;
    sweepScheduled = true;
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(sweepOutOfScope);
    else setTimeout(sweepOutOfScope, 40);
  }
  document.addEventListener('DOMContentLoaded', function () {
    scheduleSweep();
    if (typeof MutationObserver === 'function') {
      new MutationObserver(scheduleSweep).observe(document.body, { childList: true, subtree: true });
    }
  });
})();
