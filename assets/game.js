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
      var s = this.get();
      var prev = s.result || s.ending || null;
      if (prev === 'fixed' && type !== 'fixed') return;
      if (type === 'fixed') {
        s.result = 'fixed';
      } else if (type === 'read') {
        s.result = 'read';
        s.wasRead = true;
      } else {
        s.result = type;
      }
      s.resultAt = Date.now();
      save(s);
    },
    result: function () { var s = this.get(); return s.result || s.ending || null; },
    phase: function () {
      var r = this.result();
      return r === 'fixed' ? 'fixed' : (r === 'read' ? 'read' : 'pre');
    },
    wasRead: function () { var s = this.get(); return !!(s.wasRead || s.result === 'read'); },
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
        sessionStorage.removeItem('lw235960_action');
      } catch (e) {}
    },
    sfxOn: sfxEnabled,
    playSfx: function (name) { if (sfxEnabled()) return playSfx(name); return false; },
    sfx: function (name) { setSfx(true); return playSfx(name); },
    stopSfx: stopSfx
  };
  window.LW = LW;

  function applyArchiveState() {
    var phase = LW.phase();
    document.documentElement.setAttribute('data-phase', phase);
    document.documentElement.setAttribute('data-mode', phase === 'fixed' ? 'archived' : (phase === 'read' ? 'receipt' : 'pre'));

    var shows = document.querySelectorAll('[data-phase-show]');
    for (var a = 0; a < shows.length; a++) {
      var allow = (' ' + shows[a].getAttribute('data-phase-show') + ' ').indexOf(' ' + phase + ' ') !== -1;
      shows[a].hidden = !allow;
      shows[a].style.display = allow ? '' : 'none';
    }
    var hides = document.querySelectorAll('[data-phase-hide]');
    for (var b = 0; b < hides.length; b++) {
      var deny = (' ' + hides[b].getAttribute('data-phase-hide') + ' ').indexOf(' ' + phase + ' ') !== -1;
      hides[b].hidden = deny;
      if (deny) hides[b].style.display = 'none';
    }
    var ptexts = document.querySelectorAll('[data-phase-text]');
    for (var c = 0; c < ptexts.length; c++) {
      var txt = ptexts[c].getAttribute('data-' + phase);
      if (txt === null) txt = ptexts[c].getAttribute('data-pre');
      if (txt !== null) ptexts[c].textContent = txt;
    }

    if (phase === 'fixed') {
      var ahides = document.querySelectorAll('[data-archive-hide]');
      for (var i = 0; i < ahides.length; i++) { ahides[i].style.display = 'none'; ahides[i].hidden = true; }
      var ashows = document.querySelectorAll('[data-archive-show]');
      for (var si = 0; si < ashows.length; si++) { ashows[si].hidden = false; ashows[si].style.display = ''; }
      var cnts = document.querySelectorAll('[data-counter]');
      for (var j = 0; j < cnts.length; j++) cnts[j].textContent = '00060';
      var titles = document.querySelectorAll('[data-archive-title]');
      for (var k = 0; k < titles.length; k++) titles[k].textContent = '九则';
      var s0 = LW.get();
      var roles = document.querySelectorAll('[data-archive-role]');
      for (var r = 0; r < roles.length; r++) roles[r].textContent = '零点值班员：' + (s0.nick || '你');
      var dutyStatus = document.querySelectorAll('[data-archive-duty-status]');
      for (var ds = 0; ds < dutyStatus.length; ds++) dutyStatus[ds].textContent = '已完成';
      var slotStatus = document.querySelectorAll('[data-archive-slot-status]');
      for (var ss = 0; ss < slotStatus.length; ss++) slotStatus[ss].textContent = '已归档（记录已抹平）';
    } else {
      var oldShows = document.querySelectorAll('[data-archive-show]');
      for (var os = 0; os < oldShows.length; os++) { oldShows[os].hidden = true; oldShows[os].style.display = 'none'; }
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
  function updatedByPath(path) {
    var rules = [
      ['/home/yemaozi/', '2000-01-01 02:10'],
      ['/home/xiaomei/', '2000-01-01 00:40'],
      ['/home/laoluo/', '2000-01-02'],
      ['/home/xuyuan/', '2000-01-01 01:20'],
      ['/home/laopang/', '2000-01-02 10:00'],
      ['/home/laomao/', '2000-01-01 00:01'],
      ['/home/zhidian/', '1999-12-31 23:58'],
      ['/www/bbs/view.asp', '2000-01-01 00:44'],
      ['/www/bbs/list.asp', '2000-01-01 00:03'],
      ['/www/bbs/index.asp', '2000-01-01 00:01'],
      ['/chat/index.asp', '2000-01-01 00:01'],
      ['/chat/room.asp', '2000-01-01 00:01'],
      ['/fm/order/20000101.asp', '2000-01-01'],
      ['/www/news/19991231/', '1999-12-31 23:58']
    ];
    for (var i = 0; i < rules.length; i++) if (path.indexOf(rules[i][0]) !== -1) return rules[i][1];
    return null;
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
    var updated = updatedByPath(location.pathname) || ('1999-12-31 ' + timeStr);
    var stamp = document.createElement('div');
    stamp.className = 'pagestamp';
    stamp.innerHTML =
      (explicit ? '' : '本页最后更新：' + updated + '　｜　') +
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
      var before = LW.get().flags || {};
      if (!LW.has('mail_read')) LW.mark('mail_read');
      if (before.chk_time && !LW.has('mail2_read')) LW.mark('mail2_read');
      var stM = LW.get();
      if ((stM.wasRead || stM.result === 'read') && !LW.has('mail_end_read')) LW.mark('mail_end_read');
      if (stM.result === 'fixed' && !LW.has('mail_end_fixed')) LW.mark('mail_end_fixed');
      var unreadEls = document.querySelectorAll('[data-mail-unread]');
      var unreadNow = mailUnread(LW.get());
      for (var i = 0; i < unreadEls.length; i++) unreadEls[i].textContent = '未读 ' + unreadNow + ' 封';
      var badges = document.querySelectorAll('[data-unread-mail]');
      for (var j = 0; j < badges.length; j++) badges[j].textContent = '【已读】';
      var badges2 = document.querySelectorAll('[data-unread-mail2]');
      for (var j2 = 0; j2 < badges2.length; j2++) badges2[j2].textContent = '【已读】';
      var ebadges = document.querySelectorAll('[data-end-badge]');
      for (var j3 = 0; j3 < ebadges.length; j3++) ebadges[j3].textContent = '【已读】';
    }
    var links = document.querySelectorAll('[data-mail-link-count]');
    var unread = mailUnread(LW.get());
    for (var k = 0; k < links.length; k++) links[k].textContent = '（' + unread + '）';
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function rootLink(p) {
    return assetBase() + String(p == null ? '/' : p).replace(/^\/+/, '');
  }
  function doneCount(f) {
    f = f || {};
    return (f.chk_time ? 1 : 0) + (f.chk_name ? 1 : 0) + (f.chk_msg ? 1 : 0);
  }
  function checklistNotes(st) {
    st = st || {};
    var f = st.flags || {}, done = doneCount(f), notes = [];
    if (f.findpwd) notes.push('23:59:41　密保答案核对无误（1213）。——系统自动');
    if (f.pager_view) notes.push('23:59:47　寻呼留言 1213 与待发队列内容一致。');
    if (f.dial) notes.push('23:59:49　169 拨号日志：远程主机时间 23:59:60。');
    if (f.listen_song) notes.push('23:59:52　试听带《送小鱼》已回放。带尾有 0.3 秒空白，不是损坏。');
    if (done === 3) notes.push('（系统批注 S）第 60 条不用核。60 号槽位不在工单里，在 /system/1999/1231/60.asp（60 号缓冲槽）。时间会自己走到你那一格。');
    return notes;
  }
  function goalInfo(st) {
    st = st || {};
    if (st.result === 'fixed' || st.ending === 'fixed') return { text: '本班（T-0060）已归档；归档时间 2000-01-01 00:06；下一班 T-0061 待开放', href: '/receipts/arc-2026-0060/', cta: '查看归档回执' };
    var f = st.flags || {}, vis = st.visited || [], done = doneCount(f), seenMirror = false;
    for (var i = 0; i < vis.length; i++) {
      if (vis[i].indexOf('/www/') === 0 || vis[i].indexOf('/y2k/') === 0 || vis[i].indexOf('/qicq/') === 0 || vis[i].indexOf('/pager/') === 0 || vis[i].indexOf('/zl/') === 0) { seenMirror = true; break; }
    }
    if (!st.nick) return { text: '先完成夜班登记', href: '/join/', cta: '前往志愿者入口' };
    if (!seenMirror) return { text: '打开 1999 年镜像入口', href: '/www/', cta: '打开镜像入口' };
    if (done < 3) return { text: '回工单 T-0060 核对本班记录（已核对 ' + done + ' / 3）', href: '/workorder/t-0060/', cta: '返回工单' };
    if (!f.review_ok) return { text: '查看工单系统批注，整理校对卷宗', href: '/workorder/t-0060/', cta: '查看工单' };
    return { text: '复核已签收；按个人判断处理镜像异常', href: '/workorder/t-0060/', cta: '返回工单' };
  }
  function seenLabels(st) {
    var vis = (st && st.visited) || [];
    var map = [
      ['/www/', '临雾信息港首页'],
      ['/y2k/', '千年虫应急专题'],
      ['/zl/wx/zl-0060/', '钟楼维修单 ZL-0060'],
      ['/qicq/cgi-bin/user_info', 'OICQ 公开资料卡'],
      ['/qicq/u/235960/', '值班账户 235960 主页'],
      ['/home/zhidian/', '零点的工作间'],
      ['/pager/memory/', '126 寻呼台留言收藏馆'],
      ['/pager/query.asp', '寻呼留言查询结果'],
      ['/school/class/984/tongxuelu/', '临雾二中同学录'],
      ['/archive/press/20030916/', '馆藏剪报 2003-09-16'],
      ['/archive/press/20030917/', '馆藏剪报 2003-09-17'],
      ['/treasure/t-0060/', '藏品 T-0060 详情'],
      ['/survey/notice9909/', '测绘队公告原件']
    ];
    var out = [], used = {};
    function has(part) { for (var i = 0; i < vis.length; i++) if (vis[i].indexOf(part) !== -1) return true; return false; }
    map.forEach(function (x) { if (!used[x[1]] && has(x[0])) { used[x[1]] = true; out.push(x[1]); } });
    return out;
  }
  function mailUnread(st) {
    var f = (st && st.flags) || {};
    var n = (f.mail_read ? 0 : 1) + ((f.chk_time && !f.mail2_read) ? 1 : 0);
    if (st && st.result === 'fixed') {
      if ((st.wasRead || st.result === 'read') && !f.mail_end_read) n++;
      if (!f.mail_end_fixed) n++;
    } else if (st && (st.wasRead || st.result === 'read')) {
      if (!f.mail_end_read) n++;
    }
    return n;
  }
  function setText(sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; }
  function showStateBlocks(selector, attr, active) {
    var els = document.querySelectorAll(selector);
    for (var i = 0; i < els.length; i++) {
      var on = els[i].getAttribute(attr) === active;
      els[i].hidden = !on;
      els[i].style.display = on ? '' : 'none';
    }
  }
  function hydrateModern() {
    var page = document.querySelector('[data-modern-page]');
    if (!page) return;
    var kind = page.getAttribute('data-modern-page');
    var phase = LW.phase(), fixedPhase = phase === 'fixed';
    if (kind === 'arcreceipt') {
      var arcState = fixedPhase ? (LW.wasRead() ? 'fixed-read' : 'fixed-direct') : (phase === 'read' ? 'read' : 'pre');
      showStateBlocks('[data-arc-state]', 'data-arc-state', arcState);
      return;
    }
    if (kind === 'qreceipt') {
      var qState = (phase === 'read' || (fixedPhase && LW.wasRead())) ? 'valid' : (fixedPhase ? 'direct' : 'pending');
      showStateBlocks('[data-q-state]', 'data-q-state', qState);
      return;
    }
    var st = LW.get(), f = st.flags || {}, done = doneCount(f), labels = seenLabels(st);
    var gi = goalInfo(st);
    setText('[data-goal-label]', fixedPhase ? '本班状态：' : '本班下一步：');
    var gt = document.querySelector('[data-goal-text]');
    if (gt) gt.textContent = gi.text;
    var gl = document.querySelector('[data-goal-link]');
    if (gl) { gl.textContent = gi.cta; gl.setAttribute('href', rootLink(gi.href)); }

    if (kind === 'workorder') {
      var unread = mailUnread(st);
      var reviewState = done < 3 ? ('未开放（关键记录 ' + done + ' / 3）') : (f.review_ok ? '已签收' : '待提交');
      setText('[data-wo-nick]', st.nick ? st.nick : '尚未登记');
      setText('[data-wo-status]', fixedPhase ? '已归档' : (done === 3 ? '已核对' : '待校对'));
      setText('[data-wo-metric-done]', done + ' / 3');
      setText('[data-wo-metric-labels]', String(labels.length));
      setText('[data-wo-metric-unread]', unread + ' 封');
      setText('[data-wo-metric-review]', reviewState);
      setText('[data-wo-row-t0060-status]', fixedPhase ? ('已归档（已核对 ' + done + ' / 3）') : (done === 3 ? '三项已核对' : '待核对 ' + (3 - done) + ' 项'));
      setText('[data-wo-row-evidence-status]', done === 3 ? '三项客观记录已归档' : '已写入 ' + done + ' / 3 条');
      setText('[data-wo-row-review-status]', reviewState);
      setText('[data-wo-row-mail-status]', unread ? '有 ' + unread + ' 封新通知' : '没有未读通知');
      setText('[data-wo-row-progress-status]', '已打开 ' + labels.length + ' 条档案记录');
      var rec = document.querySelector('[data-wo-recent]');
      if (rec) {
        if (labels.length) {
          rec.hidden = false;
          setText('[data-wo-recent-text]', labels.slice(0, 3).join('　｜　'));
        } else {
          rec.hidden = true;
        }
      }
      return;
    }

    if (kind === 't0060') {
      setText('[data-wo-status-tag]', '状态：' + (fixedPhase ? '已归档' : (done === 3 ? '已核对' : '待校对')));
      setText('[data-wo-nick]', st.nick || '无名校对员');
      setText('[data-wo-checklist-title]', '本班待校清单（' + done + ' / 3）');
      setText('[data-wo-fixed-summary]', '已核对 ' + done + ' / 3，余项随归档关闭。');
      var keys = { time: 'chk_time', name: 'chk_name', msg: 'chk_msg' };
      Object.keys(keys).forEach(function (k) {
        var row = document.querySelector('[data-chk-row="' + k + '"]');
        if (!row) return;
        var stateEl = row.querySelector('[data-chk-state]');
        var actionEl = row.querySelector('[data-chk-action]');
        if (f[keys[k]]) {
          if (stateEl) stateEl.innerHTML = '<span class="verify-ok">✓ 已核对</span>';
          if (actionEl) actionEl.innerHTML = '<span class="msmall">已归档</span>';
        } else if (fixedPhase) {
          if (stateEl) stateEl.innerHTML = '<span class="msmall">未核对（已归档关闭）</span>';
          if (actionEl) actionEl.innerHTML = '<span class="msmall">—</span>';
        } else {
          if (stateEl) stateEl.innerHTML = '<span class="msmall">待核对</span>';
          if (actionEl) actionEl.innerHTML = '<a href="' + rootLink('/workorder/check/' + k + '/') + '">去核对</a>';
        }
      });
      var notes = checklistNotes(st), nb = document.querySelector('[data-wo-notes]');
      if (nb) {
        if (notes.length) {
          nb.hidden = false;
          nb.innerHTML = '<h2>系统批注</h2><div class="mnote">' + notes.map(function (n) {
            var line = escHtml(n).replace('/system/1999/1231/60.asp', '<a href="' + rootLink('/system/1999/1231/60.asp') + '">/system/1999/1231/60.asp</a>');
            return '<div>' + line + '</div>';
          }).join('') + '</div>';
        } else {
          nb.hidden = true; nb.innerHTML = '';
        }
      }
      return;
    }

    if (kind === 'check-index') {
      setText('[data-wo-check-heading]', '校对核验 · 本班待校清单（' + done + ' / 3）');
      var listKeys = { time: 'chk_time', name: 'chk_name', msg: 'chk_msg' };
      Object.keys(listKeys).forEach(function (k) {
        var row = document.querySelector('[data-check-list-row="' + k + '"]');
        if (!row) return;
        var sEl = row.querySelector('[data-check-list-state]');
        var aEl = row.querySelector('[data-check-list-action]');
        if (f[listKeys[k]]) {
          if (sEl) sEl.innerHTML = '<span class="verify-ok">✓ 已核对</span>';
          if (aEl) aEl.innerHTML = '—';
        } else {
          if (sEl) sEl.innerHTML = '<span class="msmall">待核对</span>';
          if (aEl) aEl.innerHTML = '<a href="' + rootLink('/workorder/check/' + k + '/') + '">去核对</a>';
        }
      });
      var doneNote = document.querySelector('[data-wo-check-done-note]');
      if (doneNote) doneNote.hidden = done !== 3;
      return;
    }

    if (kind === 'check-item') {
      var item = page.getAttribute('data-check-item');
      var defMap = { time: ['chk_time', '时间戳异常'], name: ['chk_name', '值班名单异常'], msg: ['chk_msg', '待发留言异常'] };
      var d = defMap[item] || ['', ''];
      var passed = !!f[d[0]];
      setText('[data-wo-check-heading]', '校对核验 · 本班待校清单（' + done + ' / 3）');
      var formWrap = document.querySelector('[data-check-form-wrap]');
      var doneBox = document.querySelector('[data-check-done]');
      var msgEl = document.querySelector('[data-check-msg]');
      if (passed) {
        if (formWrap) formWrap.hidden = true;
        if (doneBox) {
          doneBox.hidden = false;
          doneBox.innerHTML = '<div class="ok">✓ 本项已核对通过。</div><p class="msmall">查看已写入的客观记录：<a href="' + rootLink('/workorder/evidence/') + '">校对卷宗</a></p>';
        }
        if (msgEl) {
          if (/[?&]checked=1(?:&|$)/.test(location.search)) {
            msgEl.className = 'ok';
            msgEl.style.display = 'block';
            msgEl.textContent = '核对无误：已登记为「' + d[1] + '」的校对记录。';
          } else {
            msgEl.style.display = 'none'; msgEl.textContent = '';
          }
        }
      } else {
        if (formWrap) formWrap.hidden = false;
        if (doneBox) { doneBox.hidden = true; doneBox.innerHTML = ''; }
        if (msgEl) { msgEl.className = 'err'; msgEl.style.display = 'none'; msgEl.textContent = ''; }
      }
      var checkDoneNote = document.querySelector('[data-wo-check-done-note]');
      if (checkDoneNote) checkDoneNote.hidden = done !== 3;
      return;
    }

    if (kind === 'evidence') {
      setText('[data-wo-evidence-count]', done + ' / 3');
      var defs = [
        { key: 'chk_time', no: '01', name: '时间戳异常', check: 'time', fact: '钟楼维修单 ZL-0060：1999-12-31 23:59:59 之后，授时记录缺少 1 秒；钟控器按整点报时，零点实际只响 11 下。', src: [['钟楼管理所维修单 ZL-0060', '/zl/wx/zl-0060/']] },
        { key: 'chk_name', no: '02', name: '值班名单异常', check: 'name', fact: '临雾 OICQ 夜班值班账户 235960：最后登录时间显示为 1999-12-31 23:59:60，状态为“值班中 · 永久在线”。', src: [['OICQ 公开资料卡', '/qicq/cgi-bin/user_info?uin=235960'], ['零点的工作间', '/home/zhidian/']] },
        { key: 'chk_msg', no: '03', name: '待发留言异常', check: 'msg', fact: '126 寻呼台 11 号坐席记录：201 卡（尾号 0413）于 23:58:04 拨入，寻呼代码 1213；23:59:30 寻呼 1213 与 OICQ 待发留言进入队列。', src: [['寻呼留言收藏馆', '/pager/memory/'], ['寻呼查询 1213', '/pager/query.asp?code=1213']] }
      ];
      defs.forEach(function (item) {
        var el = document.querySelector('[data-ledger="' + item.key + '"]');
        if (!el) return;
        if (f[item.key]) {
          el.className = 'ledger-item';
          el.innerHTML = '<b>✓ 记录 ' + item.no + '　' + item.name + '</b><p>' + item.fact + '</p><p class="msmall">来源：' + item.src.map(function (s) { return '<a href="' + rootLink(s[1]) + '">' + s[0] + '</a>'; }).join('　｜　') + '</p>';
        } else {
          el.className = 'ledger-item pending';
          el.innerHTML = '<b>待核对</b>　<span>' + item.name + '</span> <a href="' + rootLink('/workorder/check/' + item.check + '/') + '">去核对</a>';
        }
      });
      return;
    }

    if (kind === 'timeline') {
      var sealed = document.querySelector('[data-tl-sealed]');
      var task = document.querySelector('[data-tl-task]');
      var doneEl = document.querySelector('[data-tl-done]');
      if (done < 3) {
        if (sealed) sealed.hidden = false;
        if (task) task.hidden = true;
        if (doneEl) doneEl.hidden = true;
        setText('[data-tl-sealed-count]', done + ' / 3');
      } else if (f.review_ok) {
        if (sealed) sealed.hidden = true;
        if (task) task.hidden = true;
        if (doneEl) doneEl.hidden = false;
      } else {
        if (sealed) sealed.hidden = true;
        if (doneEl) doneEl.hidden = true;
        if (task) task.hidden = false;
        var box = task ? task.querySelector('[data-sortable]') : null;
        var list = box ? box.querySelector('.sortlist') : null;
        if (box && list && box.getAttribute('data-filled') !== '1') {
          var cards = {
            a: '23:58:04　201 卡（尾号 0413）拨入 126 人工台，由 11 号坐席受理。',
            b: '201 卡通话 59 秒后挂机，卡内仅余 0.01 元。',
            c: '23:59:30　寻呼 1213 与 OICQ 留言 Q-2000-0001 同时进入待发队列。',
            d: '23:59:59　钟楼授时记录缺了 1 秒，维修单 ZL-0060 记为 23:59:60。',
            e: '00:00:00　钟控器按整点报时，钟楼实际只响 11 下。'
          };
          var seq = ['c', 'a', 'e', 'd', 'b'];
          list.innerHTML = seq.map(function (id) {
            return '<li class="sortcard" data-card="' + id + '"><div class="sorttxt">' + cards[id] + '</div><div class="sortbtns"><button type="button" class="mbtn ghost" data-move="up" aria-label="上移这一条">上移</button> <button type="button" class="mbtn ghost" data-move="down" aria-label="下移这一条">下移</button></div></li>';
          }).join('');
          box.setAttribute('data-filled', '1');
        }
      }
      return;
    }

    if (kind === 'progress') {
      setText('[data-wo-done-title]', '已核对条目（' + done + ' / 3）');
      var pKeys = { time: 'chk_time', name: 'chk_name', msg: 'chk_msg' };
      Object.keys(pKeys).forEach(function (k) {
        var row = document.querySelector('[data-progress-check="' + k + '"]');
        if (!row) return;
        var cell = row.querySelector('td:last-child');
        if (cell) cell.innerHTML = f[pKeys[k]] ? '<span class="verify-ok">✓ 已核对</span>' : '<span class="msmall">待核对</span>';
      });
      setText('[data-wo-labels-title]', '已打开档案（' + labels.length + ' 条）');
      var lbox = document.querySelector('[data-progress-labels]');
      if (lbox) {
        if (labels.length) lbox.innerHTML = '<ul class="mlist">' + labels.map(function (x) { return '<li>' + escHtml(x) + '</li>'; }).join('') + '</ul>';
        else lbox.innerHTML = '<p class="msmall">尚未打开任何镜像档案。打开档案只计查阅，不计入核对完成度。</p>';
      }
      return;
    }

    if (kind === 'mailbox') {
      var m2 = document.querySelector('[data-mail2]');
      if (m2) m2.style.display = f.chk_time ? '' : 'none';
      var eRead = document.querySelector('[data-end-mail="read"]');
      var eFixed = document.querySelector('[data-end-mail="fixed"]');
      if (eRead) eRead.hidden = !(st.wasRead || st.result === 'read');
      if (eFixed) eFixed.hidden = !(st.result === 'fixed');
      var eb = document.querySelectorAll('[data-end-badge]');
      for (var ebi = 0; ebi < eb.length; ebi++) eb[ebi].textContent = '【已读】';
      var mnotes = checklistNotes(st);
      var mbox = document.querySelector('[data-mail-notes]');
      if (mbox) {
        if (mnotes.length) mbox.innerHTML = '<div class="mail" style="border-left:4px solid #7a2e1d"><b>【系统】校对批注抄送</b> <span class="msmall">— 工单 T-0060 自动记录</span><div style="margin-top:8px">' + mnotes.map(function (n) { return escHtml(n).replace('/system/1999/1231/60.asp', '<a href="' + rootLink('/system/1999/1231/60.asp') + '">/system/1999/1231/60.asp</a>'); }).join('<br>') + '</div></div>';
        else mbox.innerHTML = '';
      }
      return;
    }

    if (kind === 'receipt') {
      var signed = !!f.review_ok;
      var tag = document.querySelector('[data-receipt-tag]');
      var status = document.querySelector('[data-receipt-status]');
      var pendingBox = document.querySelector('[data-receipt-pending]');
      var signedBox = document.querySelector('[data-receipt-signed]');
      var reviewer = document.querySelector('[data-receipt-reviewer]');
      if (tag) {
        tag.textContent = signed ? '已签收' : '待复核';
        tag.className = signed ? 'tag tag-ok' : 'tag tag-warn';
      }
      if (status) {
        status.textContent = signed ? '已签收（排序复核通过）' : '尚未提交时序复核，本签收单未生效';
        status.className = signed ? 'verify-ok' : 'msmall';
      }
      if (pendingBox) pendingBox.hidden = signed;
      if (signedBox) signedBox.hidden = !signed;
      if (reviewer) reviewer.textContent = signed ? ((st.nick || '无名校对员') + '（夜班）') : '—（待签收）';
      return;
    }
  }

  function bindSmartForms() {
    var forms = document.querySelectorAll('form[data-lw-form]');
    for (var i = 0; i < forms.length; i++) (function (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var path = form.getAttribute('data-lw-form') || '';
        var payload = { path: path };
        var els = form.querySelectorAll('input[name],textarea[name],select[name]');
        for (var j = 0; j < els.length; j++) {
          var el = els[j];
          if (el.disabled) continue;
          if ((el.type === 'checkbox' || el.type === 'radio') && !el.checked) continue;
          payload[el.name] = el.value;
        }
        try {
          sessionStorage.setItem('lw235960_action', JSON.stringify(payload));
        } catch (e) {
          try { form.submit(); } catch (e2) {}
          return;
        }
        var dest = form.getAttribute('action') || path;
        var url = dest;
        try { url = new URL(dest, location.href).href; } catch (e3) {}
        location.href = url;
      });
    })(forms[i]);
  }

  function hydrateOicqHome() {
    var root = document.querySelector('[data-qicq-home]');
    if (!root) return;
    var phase = LW.phase(), logged = LW.isLoggedIn();
    var loginBox = root.querySelector('[data-qicq-login-box]');
    var loggedBox = root.querySelector('[data-qicq-logged-box]');
    var statusEl = root.querySelector('[data-qicq-home-status]');
    if (loginBox) { loginBox.hidden = logged; loginBox.style.display = logged ? 'none' : ''; }
    if (loggedBox) {
      loggedBox.hidden = !logged;
      loggedBox.style.display = logged ? '' : 'none';
      var lt = loggedBox.querySelector('[data-qicq-logged-text]');
      if (lt) lt.textContent = phase === 'fixed' ? '值班已归档：235960 已注销' : (phase === 'read' ? '值班已结束：235960 离线' : '已登录值班账户：235960（零点）');
    }
    if (statusEl) {
      if (phase === 'fixed') statusEl.innerHTML = '当前在线：<b>12</b> 人<br><span class="red">235960（零点）：该用户已注销</span>';
      else if (phase === 'read') statusEl.innerHTML = '当前在线：<b>12</b> 人<br><span class="offline">235960（零点）：离线（值班结束）· 最后登录 2000-01-01 00:01:00</span>';
      else statusEl.innerHTML = '当前在线：<b>13</b> 人<br><span class="red">235960（零点）：值班中 · 永久在线</span>';
    }
  }

  function syncOicqNav() {
    if (!LW.isLoggedIn()) return;
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (/\/qicq\/login\.asp(?:$|[?#])/.test(href) && (links[i].textContent || '').trim() === '登录') {
        links[i].textContent = '我的 OICQ';
        links[i].setAttribute('href', href.replace(/\/qicq\/login\.asp(?=$|[?#])/, '/qicq/main.asp'));
      }
    }
  }

  function hydrateMail163() {
    var root = document.querySelector('[data-mail163-page]');
    if (!root) return;
    var ok = LW.has('findpwd');
    var lock = root.querySelector('[data-mail163-lock]');
    var inbox = root.querySelector('[data-mail163-inbox]');
    if (lock) { lock.hidden = ok; lock.style.display = ok ? 'none' : ''; }
    if (inbox) { inbox.hidden = !ok; inbox.style.display = ok ? '' : 'none'; }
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
      var visRows = document.querySelectorAll('[data-visitor-self]');
      for (var vi = 0; vi < visRows.length; vi++) visRows[vi].style.display = (st.flags && st.flags.chk_time) ? '' : 'none';
    } catch (e) {}
    try {
      var clocks = document.querySelectorAll('[data-mirror-clock]');
      if (clocks.length) {
        var v = (LW.get().visited || []).length;
        var t = LW.phase() === 'fixed' ? '00:00' : (v < 10 ? '23:58' : (v < 22 ? '23:59' : '23:59:60'));
        for (var i = 0; i < clocks.length; i++) clocks[i].textContent = t;
      }
    } catch (e) {}
    applyArchiveState();
    try { hydrateModern(); } catch (e) {}
    try { hydrateOicqHome(); } catch (e2) {}
    try { syncOicqNav(); } catch (e3) {}
    try { hydrateMail163(); } catch (e4) {}
    try { addPageStamp(); } catch (e) {}
    try { addSfxToggle(); } catch (e) {}
    bindGlobalUI();
    try { bindSmartForms(); } catch (e5) {}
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