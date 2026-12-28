(function () {
  var R = window.LWR, P = R.PATH;
  function d(s) { return atob(s); }
  function pick(p) {
    if (p === d('L3FpY3EvY29ubi5hc3A=')) return 5;
    if (p.indexOf(d('L3N5c3RlbS8=')) === 0 || p.indexOf(d('L2RhdGEvbGlud3UubWRiLw==')) === 0) return 5;
    if (p.indexOf(d('L3NvLw==')) === 0) return 2;
    if (p.indexOf(d('L3dvcmtvcmRlci8=')) === 0 || p === d('L3Byb2dyZXNzLmFzcA==') || p === d('L21haWxib3guYXNw')) return 1;
    if (p.indexOf(d('L3FpY3Ev')) === 0) return 4;
    return 3;
  }
  function render() {
    window.__LW_CHUNK_READY__ = null;
    var fn = R.routes[P];
    if (!fn) { R.emit(R.notFound()); return; }
    try { R.emit(fn()); }
    catch (e) {
      R.emit(R.era('系统错误', R.hdr('portal'), R.pbody('<h1 class="eh">系统错误</h1><div class="err">系统繁忙，请稍后再试。</div><p>' + R.A('/www/', '返回首页') + '</p>'), R.FOOT.portal));
    }
  }
  function start() {
    if (document.readyState === 'complete') render();
    else window.addEventListener('load', render, { once: true });
  }
  window.__LW_CHUNK_READY__ = start;
  var id = pick(P);
  document.write('<script src="' + R.BASE + 'assets/pages/p' + id + '.js" onerror="window.__LW_CHUNK_READY__&&window.__LW_CHUNK_READY__()"><\/script>');
})();