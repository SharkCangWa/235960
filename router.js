(function () {
  var R = window.LWR, P = R.PATH, B = R.BASE;
  function queryObj() {
    var o = {}, s = (location.search || '').replace(/^\?/, '');
    if (!s) return o;
    s.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('='), k = i >= 0 ? kv.slice(0, i) : kv, v = i >= 0 ? kv.slice(i + 1) : '';
      try { k = decodeURIComponent(k); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) {}
      o[k] = v;
    });
    return o;
  }
  function goNew(path, search) {
    location.replace(B + String(path).replace(/^\/+/, '') + (search || ''));
  }
  var Q = queryObj();
  if (P === '/workorder/t-0060.asp') { goNew('/workorder/t-0060/', ''); return; }
  if (P === '/workorder/evidence.asp') { goNew('/workorder/evidence/', ''); return; }
  if (P === '/workorder/timeline.asp') { goNew('/workorder/timeline/', ''); return; }
  if (P === '/progress.asp') { goNew('/progress/', ''); return; }
  if (P === '/mailbox.asp') { goNew('/mailbox/', ''); return; }
  if (P === '/workorder/check.asp') {
    var it = (Q.item || '').trim();
    if (it !== 'time' && it !== 'name' && it !== 'msg') it = '';
    goNew('/workorder/check/' + (it ? it + '/' : ''), Q.checked === '1' ? '?checked=1' : '');
    return;
  }
  if (P === '/workorder/receipt.asp') {
    if ((Q.no || '').trim() === 'R-0060-01') goNew('/workorder/receipt/R-0060-01/', '');
    else goNew('/workorder/', '');
    return;
  }
  function d(s) { return atob(s); }
  function pick(p) {
    if (p === d('L3FpY3EvY29ubi5hc3A=')) return 5;
    if (p.indexOf(d('L3N5c3RlbS8=')) === 0 || p.indexOf(d('L2RhdGEvbGlud3UubWRiLw==')) === 0) return 5;
    if (p.indexOf(d('L3NvLw==')) === 0) return 2;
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