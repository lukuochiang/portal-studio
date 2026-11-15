/* Leo's World — JSON data access */
window.LeoData = (function () {
  'use strict';

  function load(name) {
    var url = 'data/' + name + '.json';
    return fetch(url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('Could not load ' + url + ' (HTTP ' + res.status + ')');
        return res.json();
      })
      .then(function (payload) {
        return {
          demo: !!payload._demo,
          notice: payload._notice || '',
          items: Array.isArray(payload.items) ? payload.items : []
        };
      });
  }

  function failMessage(err) {
    if (window.location.protocol === 'file:') {
      return '请通过本地 HTTP 服务预览（例如 python3 -m http.server 8000），浏览器不允许 file:// 页面读取 JSON。';
    }
    return '作品数据暂时无法读取，请稍后再试。';
  }

  return { load: load, failMessage: failMessage };
})();
