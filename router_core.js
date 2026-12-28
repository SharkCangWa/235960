(function () {
  var BASE = window.__LW_BASE__ || '/235960/';
  var LW_PATH = window.__LW_PATH__ || '/';
  var LW_SEARCH = window.__LW_SEARCH__ || '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function L(u) {
    if (!u) return BASE;
    if (u === '/') return BASE;
    return BASE + String(u).replace(/^\/+/, '');
  }
  function parseQuery(s) {
    var o = {};
    s = (s || '').replace(/^\?/, '');
    if (!s) return o;
    s.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      var k = i >= 0 ? kv.slice(0, i) : kv;
      var v = i >= 0 ? kv.slice(i + 1) : '';
      try { k = decodeURIComponent(k); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) {}
      o[k] = v;
    });
    return o;
  }
  var Q = parseQuery(LW_SEARCH);
  try {
    var rawAction = sessionStorage.getItem('lw235960_action');
    if (rawAction) {
      var act = JSON.parse(rawAction);
      if (act && act.path === LW_PATH) {
        sessionStorage.removeItem('lw235960_action');
        for (var ak in act) {
          if (ak !== 'path' && Object.prototype.hasOwnProperty.call(act, ak)) Q[ak] = String(act[ak]);
        }
      }
    }
  } catch (e) {}
  function qs(o) {
    var a = [];
    for (var k in o) if (o[k] !== undefined && o[k] !== null && o[k] !== '') a.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k]));
    return a.length ? '?' + a.join('&') : '';
  }
  function state() { return window.LW ? window.LW.get() : {}; }
  function nick() { return state().nick || '无名校对员'; }
  function logged() { return !!(window.LW && window.LW.isLoggedIn()); }
  function invisible() { return !!(window.LW && window.LW.isInvisible()); }
  function A(u, t, extra) { return '<a href="' + L(u) + '"' + (extra || '') + '>' + t + '</a>'; }
  function pbody(inner) { return '<div class="pagebody">' + inner + '</div>'; }
  function phase() {
    if (window.LW && window.LW.phase) return window.LW.phase();
    var r = (window.LW && window.LW.result) ? window.LW.result() : null;
    return r === 'fixed' ? 'fixed' : (r === 'read' ? 'read' : 'pre');
  }
  function isArchived() { return phase() === 'fixed'; }
  function isRead() { return phase() === 'read'; }
  function wasRead() { return !!(window.LW && window.LW.wasRead && window.LW.wasRead()); }
  function notFound() {
    if (String(LW_PATH).indexOf('/system') === 0) {
      return sys('HTTP 404 - 文件未找到', '<div style="background:#fff;color:#000;font-family:\'宋体\',SimSun;font-size:13px;line-height:1.8;padding:18px 22px;min-height:240px"><h1 style="font-size:20px;font-weight:normal;margin:0 0 10px">HTTP 404 - 文件未找到</h1><hr><p>无法找到您请求的文件：<b>' + esc(LW_PATH) + '</b></p><p style="color:#555">请确认文件名与扩展名（例如 <b>.asp</b>）是否完整。</p><p>返回 <a href="' + L('/system/duty_log.asp') + '" style="color:#00f">系统值班日志</a> ｜ <a href="' + L('/system/archive.asp') + '" style="color:#00f">归档回执</a></p></div>');
    }
    return era('找不到服务器 · HTTP 404', hdr('portal'),
      pbody('<div class="mid" style="padding:30px 10px"><div style="font-size:26px;font-family:\'黑体\',SimHei;color:#004b8d">找不到服务器</div><p style="font-size:15px;margin:12px 0">您要访问的页面不存在，或已被删除、更名。</p><div class="err" style="display:inline-block;text-align:left">HTTP 404 - 文件未找到<br>Internet Explorer</div><p class="small" style="margin-top:14px">您访问的地址：' + esc(location.pathname) + '</p><p style="margin-top:14px">' + A('/www/', '返回临雾信息港首页') + ' ｜ ' + A('/so/', '使用临雾搜查找') + ' ｜ ' + A('/pager/', '寻呼查询') + '</p></div>'),
      FOOT.portal);
  }

  function emit(html) {
    document.open(); document.write(html); document.close();
  }
  function iconForPath(p) {
    p = String(p || '').split('?')[0];
    if (p.indexOf('/qicq') === 0) return 'favicon_oicq';
    if (p.indexOf('/school') === 0) return 'favicon_school';
    if (p.indexOf('/pager') === 0) return 'favicon_pager';
    if (p.indexOf('/fm') === 0) return 'favicon_fm';
    if (p.indexOf('/daily') === 0) return 'favicon_daily';
    if (p.indexOf('/home') === 0) return 'favicon_home';
    if (p.indexOf('/netbar') === 0) return 'favicon_netbar';
    if (p.indexOf('/hotel') === 0) return 'favicon_hotel';
    if (p.indexOf('/so') === 0) return 'favicon_so';
    return 'favicon_1999';
  }
  function headExtras(bodyClass) {
    var layer = String(bodyClass || '').split(' ')[0];
    var icon = layer === 'modern' ? 'favicon_2026' : (layer === 'sys' ? 'favicon_sys' : iconForPath(LW_PATH));
    var meta = layer === 'modern'
      ? '<meta name="description" content="临雾千禧记忆数字馆 · 千年镜像内测专区：把 1999 年的最后两分钟重新校对一遍。"><meta name="keywords" content="临雾,千禧记忆,数字馆,1999,千年虫,镜像"><meta name="generator" content="Linwu Memory Archive CMS 2026.12">'
      : (layer === 'sys'
        ? '<meta name="description" content="临雾电信备份软盘 99.12.31 · 系统内部归档记录"><meta name="generator" content="Microsoft IIS 4.0 / Active Server Pages 2.0">'
        : '<meta name="description" content="临雾本地网站 1999 年 12 月快照"><meta name="keywords" content="临雾,临雾信息港,1999,千年虫,OICQ,寻呼台,临雾二中"><meta name="generator" content="Microsoft FrontPage 4.0"><meta name="author" content="临雾市电信局信息中心">');
    return meta + '<link rel="icon" type="image/png" href="' + L('/assets/ui/favicons/' + icon + '.png') + '"><link rel="shortcut icon" type="image/x-icon" href="' + L('/favicon.ico') + '">';
  }
  function doc(title, bodyClass, inner) {
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + title + '</title>' + headExtras(bodyClass) + '<link rel="stylesheet" href="' + L('/assets/era.css') + '"></head>' +
      '<body class="' + bodyClass + '">' + inner + '<script src="' + L('/assets/game.js') + '"><\/script></body></html>';
  }
  var FOOT = {
    portal: '<div class="footer">临雾信息港 · 临雾市电信局主办 · 地址：临雾市解放路 10 号 · 电话：1680000<br>建议使用 IE4.0 以上版本、800×600 分辨率浏览 · ©1999-2000 临雾市电信局 版权所有</div>',
    qicq: '<div class="footer">临雾 OICQ 临雾节点网页版 · 临雾市电信局信息中心 内部测试（1999.12—2000.03）<br>本页非腾讯官方页面 · 客服电话 1680000 转 2359</div>',
    pager: '<div class="footer">临雾市电信局无线寻呼台 · 126（人工）/ 127（自动） · 地址：解放路 10 号 1 层<br>©1999 临雾电信</div>',
    chat: '<div class="footer">灵异茶座 · 临雾电信信息中心 聊天室 房间一 · 在线人数 <span class="counter" data-counter>00013</span><br>©1999-2000 临雾市电信局</div>',
    www: '<div class="footer">临雾信息港 · 临雾市电信局主办 · 地址：临雾市解放路 10 号 · 电话：1680000<br>©1999-2000 临雾市电信局 版权所有</div>',
    school: '<div class="footer">临雾市第二中学 校园网 · 地址：临雾市文化路 17 号 · 电话：1682020<br>网站维护：微机室 罗建国 · 服务器托管于临雾市电信局机房</div>',
    fm: '<div class="footer">临雾音乐广播 FM 99.9 · 临雾市广播电视局 主办 · 热线 1681234<br>©1999-2000</div>',
    video: '<div class="footer">临雾市红叶录像厅 · 人民路 31 号 · 通宵场 3 元 · 老板：老胖<br>©1999 红叶录像厅</div>',
    daily: '<div class="footer">临雾日报社 主办 · 临雾日报电子版（1999 年 12 月试刊） · 地址：市委大院 3 号楼<br>国内统一刊号 CN 32-0xxx · ©1999-2000</div>',
    zl: '<div class="footer">临雾市钟楼管理所 · 临雾市钟楼广场 · 值班电话 1680168<br>©1999 临雾市钟楼管理所</div>',
    y2k: '<div class="footer">临雾市电信局 千年虫应急专题 · 应急值班电话 1680060<br>©1999 临雾市电信局</div>',
    so: '<div class="footer">临雾搜 · 临雾市电信局信息中心 主办 · 电话 1680101<br>©1999 so.linwu.net.cn</div>'
  };

  function topbar() {
    return '<div class="topbar"><span>1999年12月31日 星期五 农历己卯年十一月廿四</span><span>临雾 晴 -3℃/4℃</span><span>距2000年还有 <b class="red">00天00时02分</b></span><span style="float:right">本站已运行 365 天</span></div>';
  }
  function portalHeader(active) {
    var NAV = [
      ['/www/', '首页'], ['/www/news/', '新闻'], ['/www/sports/', '体育'],
      ['/www/ent/', '娱乐'], ['/www/tech/', '科技'], ['/www/edu/', '教育'],
      ['/www/life/', '生活'], ['/www/finance/', '财经'], ['/www/bbs/index.asp', '论坛'],
      ['/www/chat/index.asp', '聊天室'], ['/school/class/984/', '同学录'], ['/pager/', '寻呼查询'],
      ['/www/soft/', '软件下载'], ['/www/music/', '音乐'], ['/www/game/', '游戏'],
      ['/www/friend/', '交友'], ['/www/service/', '网上营业厅'], ['/www/about/sitemap/', '网站导航']
    ];
    return topbar() +
      '<div class="masthead"><div class="logo">临雾信息港<small>LINWU INFO PORT · www.linwu.net.cn</small></div>' +
      '<div class="mast-right">临雾市电信局主办<br>农历己卯年 · 第 365 期<br><span class="counter" data-counter>05960</span></div><div style="clear:both"></div></div>' +
      '<div class="marquee"><span>&nbsp;&nbsp;热烈庆祝澳门回归祖国！（12·20）　　　【公告】今晚 23:59—00:05 全市千年虫应急演练，期间如有短暂断网属正常现象　　　临雾电信祝全市人民元旦快乐！　　　临雾百货大楼千禧跨年夜市今晚开张！</span></div>' +
      '<div class="nav">' + NAV.map(function (x) {
        return '<a href="' + L(x[0]) + '"' + (x[0] === active ? ' style="color:#ffff66;font-weight:bold"' : '') + '>' + x[1] + '</a>';
      }).join('') + '</div>';
  }
  function simpleHeader(name, sub, nav, color) {
    color = color || '#006699';
    var items = (nav || []).map(function (x) {
      return x[0] ? '<a href="' + L(x[0]) + '" style="color:' + color + ';text-decoration:underline;margin-right:6px">' + x[1] + '</a>' : '<span style="margin-right:6px">' + x[1] + '</span>';
    }).join('');
    return topbar() +
      '<div class="masthead" style="border-bottom-color:' + color + '"><div class="logo" style="color:' + color + ';font-size:22px">' + name + '<small>' + (sub || '') + '</small></div>' +
      '<div class="mast-right">临雾 <span class="counter" data-counter>05960</span></div><div style="clear:both"></div></div>' +
      (items ? '<div class="path">' + items + '</div>' : '');
  }
  function era(title, header, body, footer, bodyClass) {
    return doc(title, 'era ' + (bodyClass || ''), '<div class="wrap">' + header + '<div class="inner">' + body + '</div>' + (footer || FOOT.portal) + '</div>');
  }
  function sys(title, body) {
    return doc(title, 'sys', '<div class="syswrap">' + body + '</div>');
  }
  function modern(title, active, body) {
    var links = [['/', '首页'], ['/workorder/', '校对台'], ['/treasure/', '馆藏'], ['/join/', '志愿者'], ['/treasure/t-0060/notes/', '校注'], ['/about/', '关于']].map(function (x) {
      return '<a href="' + L(x[0]) + '"' + (x[0] === active ? ' style="border-color:#d9b36c"' : '') + '>' + x[1] + '</a>';
    }).join('');
    return doc(title, 'modern',
      '<div class="mhead"><div class="mw"><div><div class="brand">临雾千禧记忆数字馆</div><div class="sub">LINWU MILLENNIUM MEMORY ARCHIVE · 内测 2026.12</div></div><div class="mnav">' + links + '</div></div></div>' +
      '<div class="mw">' + body + '<div class="mfoot">临雾市档案馆 · 千禧记忆数字馆筹备组 ｜ 镜像时钟：1999-12-31 <span data-mirror-clock>23:58</span> ｜ 内测编号 T-0060 ｜ <a href="' + L('/restoration/') + '">修复日志</a></div></div>');
  }

  var NAV = {
    pager: [['/pager/', '首页'], ['/pager/seats/', '坐席表'], ['/pager/price/', '资费'], ['/pager/code/', '代码表'], ['/pager/memory/', '千禧留言馆']],
    chat: [['/chat/index.asp', '进入茶座'], ['/chat/archive/19991231_2350/', '跨夜存档一'], ['/chat/archive/20000101_0001/', '跨夜存档二'], ['/chat/notice/', '版务公告'], ['/chat/closed/', '茶座已关闭']],
    school: [['/school/', '校园网首页'], ['/school/about/', '学校简介'], ['/school/news/19991228/', '校园网开通'], ['/school/class/984/', '高二(4)班'], ['/school/class/984/tongxuelu/', '同学录'], ['/school/class/984/guestbook/', '班级留言本'], ['/school/teacher/luo/', '罗老师主页'], ['/school/autoexec/', '微机室开机流程'], ['/school/bbs/index.asp', '校园BBS']],
    fm: [['/fm/', '首页'], ['/fm/program/', '节目表'], ['/fm/dj/xunuo/', 'DJ许愿'], ['/fm/hotline/', '点歌热线'], ['/fm/order/19991231.asp', '跨夜点歌单']],
    video: [['/video/', '首页'], ['/video/shows/', '本周片单'], ['/video/price/', '票价'], ['/video/about/', '关于本厅']],
    daily: [['/daily/', '今日电子版'], ['/daily/19991231/', '12月31日'], ['/daily/20000101/', '1月1日'], ['/daily/20000102/', '1月2日'], ['/daily/search.asp', '检索'], ['/daily/about/', '关于本报']],
    zl: [['/zl/', '首页'], ['/zl/notice/', '公告'], ['/zl/wx/zl-0060/', '维修单 ZL-0060'], ['/zl/wx/baoxiu/', '报修流程']],
    y2k: [['/y2k/', '专题首页'], ['/y2k/notice/', '公告'], ['/y2k/duty/', '值班表'], ['/y2k/switch/', '切换流程'], ['/y2k/faq/', '常见问题'], ['/y2k/phone/', '应急电话'], ['/y2k/fault.asp', '故障报修']],
    qicq: [['/qicq/', 'OICQ 首页'], ['/qicq/login.asp', '登录'], ['/qicq/search.asp', '找人'], ['/qicq/download/', '下载'], ['/qicq/help/', '帮助'], ['/qicq/about/', '关于']],
    www: [['/www/', '首页'], ['/www/bbs/index.asp', '论坛'], ['/www/chat/index.asp', '聊天室'], ['/so/', '临雾搜'], ['/pager/', '寻呼查询']],
    so: [['/www/', '临雾信息港'], ['/so/help/', '搜索帮助'], ['/qicq/', 'OICQ'], ['/pager/', '寻呼查询']]
  };
  function hdr(key) {
    switch (key) {
      case 'portal': return portalHeader('/www/');
      case 'www': return portalHeader('');
      case 'pager': return simpleHeader('临雾寻呼 126/127', 'LINWU PAGING · pager.linwu.net.cn', NAV.pager, '#7a1f7a');
      case 'chat': return simpleHeader('灵异茶座', '临雾电信聊天室 · 房间一 · 都市怪谈', NAV.chat, '#4b3a8f');
      case 'school': return simpleHeader('临雾二中校园网', 'LINWU NO.2 MIDDLE SCHOOL · school.linwu.net.cn', NAV.school, '#a52a2a');
      case 'fm': return simpleHeader('临雾音乐广播', 'FM 99.9 · 音乐不打烊', NAV.fm, '#6a1b9a');
      case 'video': return simpleHeader('红叶录像厅', 'HONGYE VIDEO · 人民路 31 号', NAV.video, '#8a1c1c');
      case 'daily': return simpleHeader('临雾日报', 'LINWU DAILY · 临雾市委机关报', NAV.daily, '#7a1f1f');
      case 'zl': return simpleHeader('临雾钟楼管理所', 'LINWU BELL TOWER · 建于 1912 年', NAV.zl, '#5d4037');
      case 'y2k': return simpleHeader('千年虫应急专题', 'Y2K · 临雾市电信局', NAV.y2k, '#00695c');
      case 'qicq': return simpleHeader('临雾 OICQ 网页版', 'OICQ · 临雾节点 · qicq.linwu.net.cn', NAV.qicq, '#0b4ea2');
      case 'so': return simpleHeader('临雾搜', 'LINWU SEARCH · so.linwu.net.cn', NAV.so, '#005a8c');
    }
    return portalHeader('');
  }

  function homeShell(user, gbName, nickTitle, color, body) {
    var header = topbar() +
      '<div class="masthead" style="border-bottom-color:' + color + '"><div class="logo" style="color:' + color + ';font-size:20px">临雾信息港 · 个人主页基地<small>LINWU HOMEPAGE · 免费个人主页空间</small></div>' +
      '<div class="mast-right"><a href="' + L('/www/') + '" style="font-size:12px">返回信息港首页</a>　<span class="counter" data-counter>05960</span></div><div style="clear:both"></div></div>';
    var footer = '<div class="footer" style="background:#fff2fa">' + nickTitle + ' · 个人主页 · 由「临雾信息港·个人主页基地」提供空间<br>访客计数器 <span class="counter" data-counter>05960</span> · 建议 800×600 分辨率浏览 · 最后更新 1999-12-31</div>';
    return era(nickTitle + ' · 留言本', header, '<div class="pagebody">' + body + '</div>', footer);
  }

  window.LWR = {
    BASE: BASE, PATH: LW_PATH, SEARCH: LW_SEARCH, Q: Q,
    esc: esc, L: L, qs: qs, state: state, nick: nick, logged: logged, invisible: invisible,
    A: A, pbody: pbody, phase: phase, isArchived: isArchived, isRead: isRead, wasRead: wasRead, notFound: notFound,
    emit: emit, doc: doc, era: era, sys: sys, modern: modern, hdr: hdr, homeShell: homeShell, topbar: topbar, FOOT: FOOT,
    portalHeader: portalHeader, simpleHeader: simpleHeader, parseQuery: parseQuery, routes: {}
  };
})();