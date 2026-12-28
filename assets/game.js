(function () {
  var KEY = 'lw235960_v1';
  var SFX_FILES = {
    dial: 'dialup_56k.wav',
    pager: 'pager_beep.wav',
    oicq: 'oicq_beep.wav'
  };
  var currentAudio = null;
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  function assetBase() {
    var sc = document.querySelector('script[src*="assets/game.js"]');
    var src = sc ? (sc.getAttribute('src') || '') : '';
    if (src) return src.replace(/assets\/game\.js.*$/, '');
    return window.__LW_BASE__ || '/';
  }
  function sfxEnabled() {
    var s = load();
    return s.sfx === true;
  }
  function setSfx(on) {
    var s = load();
    s.sfx = !!on;
    save(s);
    syncSfxToggle();
  }
  function stopSfx() {
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
      currentAudio = null;
    }
  }
  function playSfx(name) {
    var file = SFX_FILES[name];
    if (!file) return false;
    try {
      stopSfx();
      var a = new Audio(assetBase() + 'assets/sfx/' + file);
      a.volume = name === 'dial' ? 0.55 : 0.5;
      currentAudio = a;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  function syncSfxToggle() {
    var btns = document.querySelectorAll('[data-sfx-toggle]');
    for (var i = 0; i < btns.length; i++) {
      var on = sfxEnabled();
      btns[i].textContent = on ? '音效：开' : '音效：关';
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      btns[i].title = on ? '点击关闭全站提示音' : '点击开启全站提示音（不会自动播放音乐）';
    }
  }

  var LW = {
    get: function () {
      var s = load();
      s.visited = s.visited || [];
      return s;
    },
    login: function (uin, invisible) {
      var s = this.get();
      s.loggedIn = (uin === '235960');
      s.invisible = !!invisible;
      s.loginAt = Date.now();
      save(s);
    },
    logout: function () {
      var s = this.get(); s.loggedIn = false; save(s);
    },
    isLoggedIn: function () { return !!this.get().loggedIn; },
    isInvisible: function () { return !!this.get().invisible; },
    setResult: function (type) {
      var s = this.get(); s.result = type; s.resultAt = Date.now(); save(s);
    },
    result: function () { var s = this.get(); return s.result || s.ending || null; },
    mark: function (name) {
      var s = this.get();
      s.flags = s.flags || {};
      if (!s.flags[name]) { s.flags[name] = true; save(s); }
      return !!s.flags[name];
    },
    has: function (name) { var s = this.get(); return !!(s.flags && s.flags[name]); },
    set: function (name, val) { var s = this.get(); s[name] = val; save(s); },
    getDraft: function (name) { try { return localStorage.getItem('lw235960_draft_' + name) || ''; } catch (e) { return ''; } },
    setDraft: function (name, val) {
      try {
        if (val === undefined || val === null || val === '') localStorage.removeItem('lw235960_draft_' + name);
        else localStorage.setItem('lw235960_draft_' + name, String(val));
      } catch (e) {}
    },
    clearDraft: function (name) { try { localStorage.removeItem('lw235960_draft_' + name); } catch (e) {} },
    reset: function () {
      try {
        localStorage.removeItem(KEY);
        for (var i = localStorage.length - 1; i >= 0; i--) {
          var k = localStorage.key(i);
          if (k && k.indexOf('lw235960_draft_') === 0) localStorage.removeItem(k);
        }
      } catch (e) {}
    },
    sfxOn: sfxEnabled,
    playSfx: function (name) { if (sfxEnabled()) return playSfx(name); return false; },
    sfx: function (name) { setSfx(true); return playSfx(name); },
    stopSfx: stopSfx
  };
  window.LW = LW;

  function maskNames(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf('何冬') !== -1) list.push(n);
    }
    list.forEach(function (t) {
      var p = t.parentNode;
      if (!p) return;
      var tag = (p.nodeName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') return;
      t.nodeValue = t.nodeValue.split('何冬').join('某机务员');
    });
  }

  function applyArchiveState() {
    var result = LW.result();
    if (result === 'fixed') {
      document.documentElement.setAttribute('data-mode', 'archived');
      maskNames(document.body);
      var hides = document.querySelectorAll('[data-archive-hide]');
      for (var i = 0; i < hides.length; i++) hides[i].style.display = 'none';
      var cnts = document.querySelectorAll('[data-counter]');
      for (var j = 0; j < cnts.length; j++) cnts[j].textContent = '00060';
      var titles = document.querySelectorAll('[data-archive-title]');
      for (var k = 0; k < titles.length; k++) titles[k].textContent = '九则';
      var s0 = LW.get();
      var roles = document.querySelectorAll('[data-archive-role]');
      for (var r = 0; r < roles.length; r++) roles[r].textContent = '零点值班员：' + (s0.nick || '你');
    } else if (result === 'read') {
      document.documentElement.setAttribute('data-mode', 'receipt');
    }
  }

  function trackVisit() {
    try {
      var s = LW.get();
      var p = location.pathname;
      if (p.indexOf('/assets/') !== -1) return;
      if (s.visited.indexOf(p) === -1) { s.visited.push(p); save(s); }
    } catch (e) {}
  }

  function hashStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function fnvHex(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }
  function saltedHash(salt, val) { return fnvHex('lw2|' + fnvHex(salt + '|' + val)); }
  function normVal(v, mode) {
    v = String(v == null ? '' : v);
    if (mode === 'digits') return v.replace(/\D/g, '');
    return v.toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function pad5(n) {
    var s = String(Math.max(0, n));
    while (s.length < 5) s = '0' + s;
    return s;
  }
  function odometer(n) {
    var s = pad5(n);
    var out = '<span class="odometer" aria-label="' + s + '">';
    for (var i = 0; i < s.length; i++) {
      var d = s.charCodeAt(i) - 48;
      out += '<i style="background-position:-' + (d * 12) + 'px 0"></i>';
    }
    return out + '</span>';
  }
  function addPageStamp() {
    if (!document.body || !document.body.classList.contains('era')) return;
    var foot = document.querySelector('.footer');
    if (!foot || foot.querySelector('.pagestamp')) return;
    var path = location.pathname + (location.search || '');
    var h = hashStr(path);
    var s = load();
    s.hits = s.hits || {};
    var n = (parseInt(s.hits[path], 10) || 0) + 1;
    s.hits[path] = n;
    save(s);
    var base = 120 + (h % 8600);
    var total = base + n;
    var mins = 18 * 60 + (hashStr(path + '#t') % 355);
    var timeStr = ('0' + Math.floor(mins / 60)).slice(-2) + ':' + ('0' + (mins % 60)).slice(-2);
    var explicit = (document.body.textContent || '').indexOf('本页最后更新') !== -1;
    var stamp = document.createElement('div');
    stamp.className = 'pagestamp';
    stamp.innerHTML =
      (explicit ? '' : '本页最后更新：1999-12-31 ' + timeStr + '　｜　') +
      '您是第 ' + odometer(total) + ' 位访问者　｜　' +
      '<a href="#" data-add-fav>加入收藏</a>　｜　' +
      '<a href="#" data-set-home>设为首页</a>';
    foot.appendChild(stamp);
  }

  function closeIE() {
    var old = document.querySelector('.iedlg-mask');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }
  function showIEDialog(text) {
    closeIE();
    var mask = document.createElement('div');
    mask.className = 'iedlg-mask';
    var box = document.createElement('div');
    box.className = 'iedlg';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    var title = document.createElement('div');
    title.className = 'iedlg-title';
    title.textContent = 'Microsoft Internet Explorer';
    var msg = document.createElement('div');
    msg.className = 'iedlg-body';
    msg.textContent = text;
    var btns = document.createElement('div');
    btns.className = 'iedlg-btns';
    var ok = document.createElement('button');
    ok.type = 'button';
    ok.className = 'btn btn-primary';
    ok.textContent = '确定';
    ok.onclick = closeIE;
    btns.appendChild(ok);
    box.appendChild(title); box.appendChild(msg); box.appendChild(btns);
    mask.appendChild(box);
    mask.addEventListener('click', function (e) { if (e.target === mask) closeIE(); });
    document.body.appendChild(mask);
    try { ok.focus(); } catch (e) {}
  }

  function addSfxToggle() {
    if (!document.body || !document.body.classList.contains('era')) return;
    if (document.querySelector('[data-sfx-toggle]')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sfx-toggle';
    btn.setAttribute('data-sfx-toggle', '1');
    document.body.appendChild(btn);
    syncSfxToggle();
  }

  function bindCheckForms() {
    var forms = document.querySelectorAll('[data-check-form]');
    for (var i = 0; i < forms.length; i++) (function (form) {
      var input = form.querySelector('[data-check-input]');
      if (!input) return;
      var draftKey = form.getAttribute('data-draft');
      var d = LW.getDraft(draftKey);
      if (d) input.value = d;
      input.addEventListener('input', function () { LW.setDraft(draftKey, input.value); });
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var mode = form.getAttribute('data-mode') || 'alnum';
        var val = normVal(input.value, mode);
        var ok = !!val && saltedHash(form.getAttribute('data-salt'), val) === form.getAttribute('data-hash');
        var msg = document.querySelector('[data-check-msg]');
        if (ok) {
          LW.mark(form.getAttribute('data-key'));
          LW.clearDraft(draftKey);
          location.href = form.getAttribute('data-next');
        } else if (msg) {
          msg.style.display = 'block';
          msg.className = 'err';
          msg.textContent = '核对未通过。';
        }
      });
    })(forms[i]);
  }

  function bindSortable() {
    var box = document.querySelector('[data-sortable]');
    if (!box) return;
    var list = box.querySelector('.sortlist');
    if (!list) return;
    var cards = Array.prototype.slice.call(list.querySelectorAll('[data-card]'));
    var ids = cards.map(function (c) { return c.getAttribute('data-card'); });
    var draftKey = box.getAttribute('data-draft') || 'timeline';
    var draft = LW.getDraft(draftKey);
    if (draft) {
      var arr = draft.split(',');
      if (arr.length === ids.length && arr.every(function (x) { return ids.indexOf(x) !== -1; })) {
        arr.forEach(function (id) {
          var el = list.querySelector('[data-card="' + id + '"]');
          if (el) list.appendChild(el);
        });
      }
    }
    function currentOrder() {
      return Array.prototype.slice.call(list.querySelectorAll('[data-card]')).map(function (c) { return c.getAttribute('data-card'); });
    }
    function saveOrder() { LW.setDraft(draftKey, currentOrder().join(',')); }
    list.addEventListener('click', function (e) {
      var b = e.target;
      while (b && b !== list && !(b.getAttribute && b.getAttribute('data-move'))) b = b.parentNode;
      if (!b || b === list) return;
      var li = b.closest ? b.closest('.sortcard') : b.parentNode;
      while (li && !li.getAttribute('data-card')) li = li.parentNode;
      if (!li) return;
      e.preventDefault();
      if (b.getAttribute('data-move') === 'up') {
        var p = li.previousElementSibling;
        if (p) list.insertBefore(li, p);
      } else {
        var n = li.nextElementSibling;
        if (n) list.insertBefore(n, li);
      }
      saveOrder();
      try { b.focus(); } catch (err) {}
    });
    var submit = document.querySelector('[data-sort-submit]');
    if (submit) submit.addEventListener('click', function () {
      var cur = currentOrder().join('');
      var ok = saltedHash(box.getAttribute('data-salt'), cur) === box.getAttribute('data-hash');
      var msg = document.querySelector('[data-sort-msg]');
      if (ok) {
        LW.mark(box.getAttribute('data-success-key') || 'review_ok');
        LW.set('reviewAt', Date.now());
        LW.clearDraft(draftKey);
        location.href = box.getAttribute('data-next');
      } else if (msg) {
        msg.style.display = 'block';
        msg.textContent = '顺序与现有档案记录不符，已保留当前顺序。';
      }
    });
  }

  function syncMailState() {
    var box = document.querySelector('[data-mailbox-page]');
    if (box) {
      if (!LW.has('mail_read')) LW.mark('mail_read');
      var unreadEls = document.querySelectorAll('[data-mail-unread]');
      for (var i = 0; i < unreadEls.length; i++) unreadEls[i].textContent = '未读 0 封';
      var badges = document.querySelectorAll('[data-unread-mail]');
      for (var j = 0; j < badges.length; j++) badges[j].textContent = '【已读】';
    }
    var links = document.querySelectorAll('[data-mail-link-count]');
    var unread = LW.has('mail_read') ? 0 : 1;
    for (var k = 0; k < links.length; k++) links[k].textContent = '（' + unread + '）';
  }

  function bindGlobalUI() {
    document.addEventListener('click', function (e) {
      var el = e.target;
      while (el && el !== document && !(el.getAttribute && (
        el.hasAttribute('data-add-fav') || el.hasAttribute('data-set-home') ||
        el.hasAttribute('data-sfx') || el.hasAttribute('data-sfx-toggle') ||
        el.hasAttribute('data-lw-reset')))) {
        el = el.parentNode;
      }
      if (!el || el === document) return;
      if (el.hasAttribute('data-lw-reset')) {
        e.preventDefault();
        if (!window.confirm('确认重新登记本次值班？本次夜班校对记录、工单批注、卷宗、复核回执与站内信已读状态将清除，且不可恢复。')) return;
        LW.reset();
        var to = el.getAttribute('data-lw-reset-to') || 'join/';
        location.href = (window.__LW_BASE__ || '/') + to;
      } else if (el.hasAttribute('data-add-fav')) {
        e.preventDefault();
        showIEDialog('请按 Ctrl + D 将本站加入收藏夹。');
      } else if (el.hasAttribute('data-set-home')) {
        e.preventDefault();
        showIEDialog('请在浏览器菜单中选择“将此页设为首页”。');
      } else if (el.hasAttribute('data-sfx-toggle')) {
        e.preventDefault();
        setSfx(!sfxEnabled());
      } else if (el.hasAttribute('data-sfx')) {
        e.preventDefault();
        LW.sfx(el.getAttribute('data-sfx'));
      }
    });
  }

  function boot() {
    trackVisit();
    try {
      var st = LW.get();
      var nicks = document.querySelectorAll('[data-staff-nick]');
      for (var q = 0; q < nicks.length; q++) nicks[q].textContent = st.nick || '无名校对员';
      var chks = document.querySelectorAll('[data-duty-list]');
      if (chks.length) {
        var f = st.flags || {};
        var cn = (f.chk_time ? 1 : 0) + (f.chk_name ? 1 : 0) + (f.chk_msg ? 1 : 0);
        var ctxt = '本班校对清单：' + cn + ' / 3（时间戳 / 值班名单 / 待发留言）' + (cn === 3 ? ' · 已完成' : '');
        for (var ci = 0; ci < chks.length; ci++) chks[ci].textContent = ctxt;
      }
    } catch (e) {}
    try {
      var clocks = document.querySelectorAll('[data-mirror-clock]');
      if (clocks.length) {
        var v = (LW.get().visited || []).length;
        var t = v < 10 ? '23:58' : (v < 22 ? '23:59' : '23:59:60');
        for (var i = 0; i < clocks.length; i++) clocks[i].textContent = t;
      }
    } catch (e) {}
    applyArchiveState();
    try { addPageStamp(); } catch (e) {}
    try { addSfxToggle(); } catch (e) {}
    bindGlobalUI();
    try { bindCheckForms(); } catch (e) {}
    try { bindSortable(); } catch (e) {}
    try { syncMailState(); } catch (e) {}
    try {
      var autos = document.querySelectorAll('[data-sfx-auto]');
      for (var ai = 0; ai < autos.length; ai++) {
        if (sfxEnabled()) playSfx(autos[ai].getAttribute('data-sfx-auto'));
      }
    } catch (e) {}
    try { document.documentElement.setAttribute('data-lw-ready', '1'); } catch (e) {}
  }
  var __lwBooted = false;
  function runBoot() { if (__lwBooted) return; __lwBooted = true; boot(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runBoot);
  runBoot();
})();