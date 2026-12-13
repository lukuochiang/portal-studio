/* Leo's World — JSON data access, with a file:// fallback */
window.LeoData = (function () {
  'use strict';

  function normalize(payload) {
    return {
      demo: !!payload._demo,
      notice: payload._notice || '',
      items: Array.isArray(payload.items) ? payload.items : []
    };
  }

  function mirror(name) {
    var all = window.LEO_DATA;
    return all && all[name] ? normalize(all[name]) : null;
  }

  function load(name) {
    /* browsers block fetch() on file://, so use data/bundle.js there */
    if (window.location.protocol === 'file:') {
      var local = mirror(name);
      return local ? Promise.resolve(local) : Promise.reject(new Error('no local data bundle'));
    }

    var url = 'data/' + name + '.json';
    return fetch(url, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('Could not load ' + url + ' (HTTP ' + res.status + ')');
        return res.json();
      })
      .then(normalize)
      .catch(function (err) {
        var fallback = mirror(name);
        if (fallback) return fallback;
        throw err;
      });
  }

  function failMessage(err) {
    if (window.location.protocol === 'file:') {
      return '请重新运行 python3 tools/sync-data.py 生成数据镜像，然后再打开页面。';
    }
    return '作品数据暂时无法读取，请稍后再试。';
  }

  return { load: load, failMessage: failMessage };
})();
