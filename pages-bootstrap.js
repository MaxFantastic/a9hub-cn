/* A9 HUB · GitHub Pages 适配：把 SPA 的只读 /api 请求映射到仓库内静态 JSON 快照
 * 必须在入口 module 之前同步执行。站点位于用户根路径或 /<repo>/ 子路径时均可工作。 */
(function () {
  'use strict';
  var base = new URL('./', location.href);
  var basePath = base.pathname;
  window.__A9_BASE__ = base.href;
  window.__A9_STATIC_PAGES__ = true;

  // 与本地离线服务器 server.mjs 的快照布局保持一致。
  var ROUTES = [
    [/^\/api\/site\/features$/, function () { return 'site/features.json'; }],
    [/^\/api\/site\/rev$/, function () { return 'site/rev.json'; }],
    [/^\/api\/se\/events$/, function () { return 'se/events.json'; }],
    [/^\/api\/car\/list$/, function () { return 'car/list.json'; }],
    [/^\/api\/car\/(\d+)\/upgrade-detail$/, function (g) { return 'car/' + g[1] + '/upgrade-detail.json'; }],
    [/^\/api\/car\/(\d+)\/physics-compare$/, function (g, params) {
      var other = params.get('otherId');
      return other
        ? 'car/' + g[1] + '/physics-compare__o-' + other + '.json'
        : 'car/' + g[1] + '/physics-compare.json';
    }],
    [/^\/api\/car\/(\d+)$/, function (g) { return 'car/' + g[1] + '/car.json'; }],
    [/^\/api\/legend-store\/car\/(\d+)$/, function (g) { return 'legend-store/car/' + g[1] + '.json'; }],
    [/^\/api\/season-pass\/car\/(\d+)$/, function (g) { return 'season-pass/car/' + g[1] + '.json'; }],
    [/^\/api\/maps\/overview$/, function () { return 'maps/overview.json'; }],
    [/^\/api\/maps\/locations\/(\d+)$/, function (g) { return 'maps/locations/' + g[1] + '.json'; }],
    [/^\/api\/arena\/hot-picks\/(\d+)$/, function (g) { return 'arena/hot-picks/' + g[1] + '.json'; }],
  ];

  function snapshotFor(pathname, params) {
    for (var i = 0; i < ROUTES.length; i++) {
      var hit = pathname.match(ROUTES[i][0]);
      if (hit) return ROUTES[i][1](hit, params);
    }
    return null;
  }

  function jsonResponse(status, payload) {
    return new Response(JSON.stringify(payload), {
      status: status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  var nativeFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var raw;
    if (typeof input === 'string') raw = input;
    else if (input && typeof input.url === 'string') raw = input.url;
    else raw = String(input);

    var url;
    try { url = new URL(raw, location.href); } catch (e) { return nativeFetch(input, init); }

    // /api 只识别站内只读接口。
    if (url.origin !== location.origin) return nativeFetch(input, init);
    var apiPath = url.pathname;
    if (apiPath.indexOf(basePath) === 0) apiPath = '/' + apiPath.slice(basePath.length);
    if (apiPath.indexOf('/api/') !== 0) return nativeFetch(input, init);

    var method = (init && init.method) || (input && input.method) || 'GET';
    method = String(method).toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      return Promise.resolve(jsonResponse(405, { code: 405, msg: '国服资料库为只读模式', data: null }));
    }

    var rel = snapshotFor(apiPath, url.searchParams);
    if (!rel) {
      return Promise.resolve(jsonResponse(404, { code: 404, msg: '国服资料库未收录该接口', data: null }));
    }

    var target = new URL('api/' + rel, base).href;
    var options = init;
    // 传入 Request 对象时沿用其选项（例如 AbortSignal）。
    if (input && typeof input === 'object' && typeof input.url === 'string' && !options) {
      options = { signal: input.signal };
      if (method === 'HEAD') options.method = 'HEAD';
    }
    return nativeFetch(target, options);
  };
})();
