(function () {
  var R = window.LWR, routes = R.routes, P = R.PATH;
  var L = R.L, esc = R.esc, Q = R.Q, qs = R.qs, A = R.A, pbody = R.pbody, isArchived = R.isArchived;
  var USERS = {
    '235960': { uin: '235960', nick: '零点', sex: '男', age: 22, loc: '中国 临雾', email: 'zhidian@163.net', home: '/home/zhidian/', real: '何冬', sig: '机器不会骗人，人会。', last: '1999-12-31 23:59:60', status: 'online', intro: '临雾市电信局机务员。负责 OICQ 临雾节点、126 寻呼网关维护。235960 是分给六楼值班机的测试号，他也一直当个人号用。喜欢修电脑、听音乐广播、对表。' },
    '102458': { uin: '102458', nick: '小鱼', sex: '女', age: 19, loc: '中国 临雾', email: 'xiaoyu@163.net', home: '/home/xiaoyu/', real: '许曼', sig: '下雪天，等人的时候风很大。', last: '1999-12-31 23:50:12', status: 'offline', intro: '临雾二中高二(4)班学生，课余在百货大楼二楼钟表柜台帮工。喜欢下雪、大白兔奶糖、听《音乐不打烊》。' },
    '330013': { uin: '330013', nick: '夜猫子', sex: '男', age: 20, loc: '中国 临雾', email: 'yemaozi@163.net', home: '/home/yemaozi/', real: '陈志强', sig: '13号机勿动！', last: '2000-01-01 02:10:44', status: 'offline', intro: '新世纪网吧网管（解放路 48 号）。CS 高手。' },
    '126011': { uin: '126011', nick: '晓梅', sex: '女', age: 21, loc: '中国 临雾', email: 'xiaomei@126.com', home: '/home/xiaomei/', real: '林晓梅', sig: '晚安，打 126 转 11。', last: '2000-01-01 00:40:02', status: 'offline', intro: '临雾电信 126 人工台 11 号坐席话务员。' },
    '198060': { uin: '198060', nick: '老罗', sex: '男', age: 35, loc: '中国 临雾', email: 'luojg@linwu.net.cn', home: '/home/laoluo/', real: '罗建国', sig: '计算机要从娃娃抓起。', last: '2000-01-01 00:30:11', status: 'offline', intro: '临雾二中微机室负责人，原红旗小学电脑兴趣班辅导员。' },
    '520131': { uin: '520131', nick: '许愿', sex: '女', age: 24, loc: '中国 临雾', email: 'xuyuan@fm999.com', home: '/home/xuyuan/', real: '许愿', sig: '今晚 24:00 跨世纪点歌台，不见不散。', last: '2000-01-01 01:20:00', status: 'offline', intro: '临雾音乐广播 FM99.9 主持人。' },
    '404401': { uin: '404401', nick: '老胖', sex: '男', age: 38, loc: '中国 临雾', email: 'laopang@163.net', home: '/home/laopang/', real: '老胖', sig: '通宵场 3 元，别扔瓜子皮。', last: '2000-01-02 10:00:00', status: 'offline', intro: '红叶录像厅老板。' },
    '102000': { uin: '102000', nick: '老猫', sex: '男', age: 29, loc: '中国 临雾', email: 'laomao@163.net', home: '/home/laomao/', real: '老猫', sig: '十则就是十则。', last: '2000-01-01 00:01:00', status: 'offline', intro: '灵异茶座版主。' }
  };
  function qicqBody(inner) { return R.era(arguments[1] || '临雾 OICQ 网页版', R.hdr('qicq'), pbody(inner), R.FOOT.qicq); }

  function userCard(uin) {
    var u = USERS[uin];
    var back = '<p class="small">' + A('/qicq/search.asp', '返回搜索') + ' ｜ ' + A('/qicq/', 'OICQ 首页') + (R.logged() ? ' ｜ ' + A('/qicq/main.asp', '我的 OICQ') : '') + '</p>';
    if (uin === '235960' && isArchived()) {
      return qicqBody('<h1 class="eh">OICQ 用户资料</h1><div class="err" style="padding:14px"><b>该用户已注销。</b><br>您查询的号码 235960 已于镜像归档中归并清理（回执 ARC-2026-0060）。<br>最后登录：1999-12-31 23:59:59（离线）</div>' +
        '<div class="notice">该号码下所有记录已合并为标准时间，不再显示“值班中”。待发队列：0 条。</div>' + back, 'OICQ 用户资料 - 该用户已注销');
    }
    if (uin === '404404') {
      return qicqBody('<h1 class="eh">OICQ 用户资料</h1><div class="err" style="padding:14px"><b>该用户不存在，该号码为系统保留。</b><br>错误代码：UIN-404404　｜　查询时间：1999-12-31 23:59:60<br>系统保留号不对外显示资料，也不接受好友申请与消息。</div>' +
        '<div class="notice">系统提示：您已连续查询保留号码 1 次。请不要重复搜索此号码。也不要给这个号码留言。</div>' + back, 'OICQ 用户资料 - 404404');
    }
    if (uin === '0' || uin === '') {
      return qicqBody('<h1 class="eh">OICQ 用户资料</h1><div class="err"><b>号码格式错误。</b>QQ 号码不能以 0 开头，也不能为空。</div>' + back, 'OICQ 用户资料 - 号码格式错误');
    }
    if (!u) {
      if (/^\d+$/.test(uin) && uin.length <= 6) {
        return qicqBody('<h1 class="eh">OICQ 用户资料</h1><div class="err"><b>该用户不存在。</b><br>您查询的号码 ' + esc(uin) + ' 尚未注册，或已注销。</div>' + back, 'OICQ 用户资料 - 该用户不存在');
      }
      return qicqBody('<h1 class="eh">OICQ 用户资料</h1><div class="err"><b>该用户不存在。</b>您查询的号码格式不正确。</div>' + back, 'OICQ 用户资料 - 不存在');
    }
    var on = u.status === 'online';
    var statusHtml = on
      ? '<span class="red"><span class="blink">●</span> 值班中 · 永久在线</span>'
      : '<span class="offline">○ 离线</span>';
    var extra = '';
    if (uin === '235960') {
      extra = '<div class="notice"><b>系统记录：</b>该账户自 <b>1999-12-31 23:59:60</b> 起处于“值班中 · 永久在线”状态，未再更新资料。在线时长：<b>26 年 361 天</b>。<br>最后登录：<b>1999-12-31 23:59:60</b>　｜　登录 IP：168.169.235.960（临雾电信六楼机房值班机 ZBJ-01）</div>';
    }
    return qicqBody(
      '<h1 class="eh">OICQ 用户资料</h1>' +
      '<div class="oicq-win"><div class="oicq-title">基本资料　QQ ' + u.uin + '</div><div style="padding:10px 12px;display:flex;gap:14px">' +
      '<img class="avatar avatar-lg" src="' + L('/assets/ui/avatars/' + u.uin + '.png') + '" alt="' + u.nick + '头像" width="70" height="70">' +
      '<div style="flex:1"><table class="tbl" style="margin:0">' +
      '<tr><th style="width:90px">昵称</th><td><b>' + u.nick + '</b>　' + statusHtml + '</td><th style="width:70px">QQ 号</th><td>' + u.uin + '</td></tr>' +
      '<tr><th>年龄</th><td>' + u.age + '</td><th>性别</th><td>' + u.sex + '</td></tr>' +
      '<tr><th>国家/地区</th><td>' + u.loc + '</td><th>城市</th><td>临雾</td></tr>' +
      '<tr><th>邮箱</th><td colspan="3">' + u.email + '</td></tr>' +
      '<tr><th>个人主页</th><td colspan="3">' + A(u.home, esc(u.home)) + '</td></tr>' +
      '<tr><th>个性签名</th><td colspan="3">' + u.sig + '</td></tr>' +
      '<tr><th>最后登录</th><td colspan="3">' + u.last + '</td></tr>' +
      '</table></div></div></div>' +
      '<p style="margin-top:8px">' + u.intro + '</p>' + extra +
      '<div style="margin-top:10px">' +
      (uin === '235960'
        ? '<div class="err">对方不是您的好友，且状态异常。您仍可发送临时会话（系统将记录）。</div><p style="margin-top:6px">' + A('/qicq/chat.asp?to=235960', '发送消息') + '　' + A('/qicq/u/235960/', '访问个人主页') + '　' + A('/home/zhidian/photo/', '查看相册') + '</p>'
        : '<p>' + A('/qicq/chat.asp?to=' + u.uin, '发送消息') + '　' + A('/qicq/u/' + u.uin + '/', '访问个人主页') + '</p>') +
      '</div>' + back,
      'OICQ 用户资料 - ' + u.nick + '(' + u.uin + ')');
  }

  routes['/qicq/cgi-bin/user_info'] = function () { return userCard((Q.uin || '').trim()); };

  function profileHome(uin) {
    var u = USERS[uin];
    if (!u) {
      return R.era('找不到该用户', R.hdr('qicq'), pbody('<h1 class="eh">该用户不存在</h1><p>该用户未开通 OICQ 临雾节点个人主页。</p><p>' + A('/qicq/', '返回 OICQ 首页') + '</p>'), R.FOOT.qicq);
    }
    var on = u.status === 'online';
    if (uin === '235960' && isArchived()) {
      return R.era('该用户已注销 - QQ 235960', R.hdr('qicq'), pbody('<div class="oicq-win"><div class="oicq-title">QQ 235960</div><div style="padding:12px"><div class="err"><b>该用户已注销。</b>该号码下所有记录已归并清理（回执 ARC-2026-0060）。</div></div></div><p class="small">' + A('/qicq/', 'OICQ 首页') + '</p>'), R.FOOT.qicq);
    }
    return R.era(u.nick + ' 的 OICQ 主页 - QQ ' + u.uin, R.hdr('qicq'), pbody(
      '<div class="oicq-win"><div class="oicq-title">' + u.nick + ' 的 OICQ 主页　QQ ' + u.uin + '　' + (on ? '<span style="color:#ffeb3b">● 值班中 · 永久在线</span>' : '○ 离线') + '</div>' +
      '<div style="padding:10px 12px">' +
      '<img class="avatar avatar-lg" style="float:right;margin:0 0 6px 10px" src="' + L('/assets/ui/avatars/' + u.uin + '.png') + '" alt="' + u.nick + '头像">' +
      '<p><b>' + u.nick + '</b>　' + u.sex + '　' + u.age + ' 岁　' + u.loc + '</p>' +
      '<p>个性签名：' + u.sig + '</p>' +
      '<p>最后登录：<b>' + u.last + '</b></p>' +
      (uin === '235960' ? '<p class="red">该用户的 OICQ 主页自 1999-12-31 23:59:60 起未再更新。最近访客：小鱼、老罗、夜猫子、匿名。</p>' : '') +
      '<table class="tbl"><tr><td style="width:50%"><b>我的资料</b><br>' + A('/qicq/cgi-bin/user_info?uin=' + u.uin, '查看 OICQ 资料卡') + '<br>' + A(u.home, '我的个人主页') + '</td>' +
      '<td><b>联系我</b><br>' + (uin === '235960' ? A('/qicq/chat.asp?to=235960', '发送 OICQ 消息') : A('/qicq/chat.asp?to=' + u.uin, '发送 OICQ 消息')) + '<br>' + A('/home/' + (uin === '235960' ? 'zhidian' : u.home.split('/')[2]) + '/guestbook.asp', '我的留言本') + '</td></tr></table>' +
      '</div></div>' +
      '<p class="small">' + A('/qicq/', 'OICQ 首页') + ' ｜ ' + A('/qicq/search.asp', '找朋友') + '</p>'
    ), R.FOOT.qicq);
  }
  var UM = P.match(/^\/qicq\/u\/([^\/]+)\/?$/);
  if (UM) { R.emit(profileHome(decodeURIComponent(UM[1]))); return; }

  routes['/qicq/login.asp'] = function () {
    var uin = (Q.uin || '').trim(), pwd = Q.pwd || '';
    var errMsg = '';
    if (Q.pwd !== undefined) {
      if (uin === '235960' && pwd === '1213') {
        window.LW.login('235960', Q.invisible === '1');
        return qicqBody(
          '<h1 class="eh">登录成功</h1><div class="ok"><b>正在登录临雾 OICQ 网页版……</b><br>账号：235960（零点）　｜　状态：' + (Q.invisible === '1' ? '隐身' : '在线') + '<br>上次登录：1999-12-31 23:59:60</div>' +
          '<p style="margin-top:10px"><a class="btn btn-primary" href="' + L('/qicq/main.asp') + '">进入我的 OICQ &gt;&gt;</a></p>', 'OICQ 登录成功');
      } else if (uin !== '235960') {
        errMsg = '该号码不存在或未在临雾节点注册。';
      } else {
        errMsg = '号码或密码不正确。';
      }
    }
    if (R.logged() && Q.pwd === undefined) {
      return qicqBody('<h1 class="eh">用户登录</h1><div class="notice">您已经以 <b>235960（零点）</b> 登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/main.asp') + '">进入我的 OICQ</a>　' + A('/qicq/logout.asp', '退出登录') + '</p>', 'OICQ 登录');
    }
    return qicqBody(
      '<h1 class="eh">OICQ 用户登录 · 临雾节点网页版</h1>' +
      '<div class="oicq-win" style="max-width:460px;margin:10px auto"><div class="oicq-title">用户登录</div><div style="padding:14px 16px">' +
      (errMsg ? '<div class="err">' + errMsg + '</div>' : '') +
      '<form method="get" action="' + L('/qicq/login.asp') + '">' +
      '<div class="formrow"><label>QQ 号码：</label><input type="text" name="uin" size="18" maxlength="7" value="' + esc(uin) + '"></div>' +
      '<div class="formrow"><label>密码：</label><input type="password" name="pwd" size="18" maxlength="16"></div>' +
      '<div class="formrow"><label></label><input type="checkbox" name="invisible" value="1" id="inv"> <label for="inv" style="width:auto">隐身登录（好友将看不到您在线）</label></div>' +
      '<div class="formrow" style="text-align:center;margin-top:12px"><button class="btn btn-primary" type="submit" style="padding:3px 22px">登 录</button></div>' +
      '</form>' +
      '<p style="text-align:center;font-size:12px">' + A('/qicq/findpwd.asp', '忘记密码？') + ' ｜ ' + A('/qicq/reg.asp', '申请新号码') + ' ｜ ' + A('/qicq/help/', '使用帮助') + '</p>' +
      '<p class="small" style="text-align:center">为了您的账号安全，网吧用户请勿勾选“记住密码”。<br>本页为临雾电信内部测试页（1999.12—2000.03），非腾讯官方登录页。</p>' +
      '</div></div>', 'OICQ 用户登录');
  };

  routes['/qicq/findpwd.asp'] = function () {
    return qicqBody('<h1 class="eh">找回密码</h1>' +
      '<form method="get" action="' + L('/qicq/findpwd_q.asp') + '"><p>请输入要找回密码的 QQ 号码：<input type="text" name="uin" size="14" maxlength="7" placeholder="QQ 号码"> <button class="btn btn-primary" type="submit">下一步</button></p></form>' +
      '<p class="small">系统将通过您注册时设置的“密码提示”验证身份。若您没设置过提示，请联系网管。</p>' +
      '<p class="small">' + A('/qicq/login.asp', '返回登录') + '</p>', '找回密码 - OICQ');
  };

  routes['/qicq/findpwd_q.asp'] = function () {
    var uin = (Q.uin || '').trim(), u = USERS[uin];
    if (!u) return qicqBody('<h1 class="eh">找回密码</h1><div class="err">该用户不存在或未设置密保。</div><p>' + A('/qicq/findpwd.asp', '重新输入号码') + '</p>', '找回密码 - OICQ');
    var prompt = uin === '235960' ? '我们第一次见面的日子（几月几日，4 位数字）' : '您就读过的小学名称';
    return qicqBody('<h1 class="eh">找回密码 · 回答密码提示</h1>' +
      '<div class="oicq-win" style="max-width:480px"><div class="oicq-title">QQ ' + uin + '（' + u.nick + '）</div><div style="padding:12px 14px">' +
      '<p><b>密码提示：</b>' + prompt + '</p>' +
      '<form method="get" action="' + L('/qicq/findpwd_ok.asp') + '"><input type="hidden" name="uin" value="' + uin + '"><p>您的答案：<input type="text" name="a" size="22" placeholder="答案"> <button class="btn btn-primary" type="submit">提交</button></p></form>' +
      '<p class="small">提示：15 位老号码与 7 位新号段的密保规则相同，答案不区分大小写。</p>' +
      '</div></div><p class="small">' + A('/qicq/findpwd.asp', '重新输入号码') + '</p>', '找回密码 - 密码提示');
  };

  routes['/qicq/findpwd_ok.asp'] = function () {
    var uin = (Q.uin || '').trim(), a = (Q.a || '').trim();
    if (uin !== '235960') return qicqBody('<h1 class="eh">找回密码</h1><div class="err">该号码未绑定密保邮箱，无法找回。</div><p>' + A('/qicq/login.asp', '返回登录') + '</p>', '找回密码 - OICQ');
    if (a !== '1213') {
      return qicqBody('<h1 class="eh">找回密码</h1><div class="err">输入有误。</div><p><a href="' + L('/qicq/findpwd_q.asp?uin=235960') + '">重新作答</a></p>' +
        '', '找回密码 - 验证未通过');
    }
    if (window.LW && window.LW.mark) window.LW.mark('findpwd');
    return qicqBody('<h1 class="eh">找回密码</h1><div class="ok">验证通过！<br>重置密码已发送至您的密保邮箱：<b>235960@163.net</b><br>请登录邮箱查收后返回登录。</div>' +
      '<p class="small">（系统备注：该邮箱为 163.net 免费邮箱，本页只负责发送，不显示密码。请使用您记得的密码直接登录。）</p>' +
      '<p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">返回登录</a></p>', '找回密码 - 验证通过');
  };

  routes['/qicq/search.asp'] = function () {
    var kw = (Q.kw || '').trim(), res = [];
    if (kw) {
      if (/^\d+$/.test(kw)) {
        if (USERS[kw]) res.push(USERS[kw]);
        if (kw !== '404404' && !res.length) res.push({ uin: kw, nick: '（未注册）', dummy: true });
      } else {
        Object.keys(USERS).forEach(function (k) { if (USERS[k].nick.indexOf(kw) !== -1 || USERS[k].real.indexOf(kw) !== -1) res.push(USERS[k]); });
      }
    }
    var out = '<h1 class="eh">OICQ 查找用户</h1>' +
      '<form method="get" action="' + L('/qicq/search.asp') + '"><p>按 QQ 号码 / 昵称 / 姓名查找：<input type="text" name="kw" size="24" value="' + esc(kw) + '" placeholder="QQ 号 / 昵称 / 姓名"> <button class="btn btn-primary" type="submit">查找</button></p></form>';
    if (kw) {
      if (kw === '404404') {
        out += '<div class="err">查找结果：0 人。<br>您查找的号码 <b>404404</b> 为系统保留号，不存在对应用户。</div><div class="notice">请不要重复搜索此号码。</div>';
      } else if (!res.length) {
        out += '<div class="notice">没有找到符合条件 “' + esc(kw) + '” 的用户。</div>';
      } else {
        out += '<table class="tbl"><tr><th>QQ 号码</th><th>昵称</th><th>状态</th><th>最后登录</th><th>操作</th></tr>' +
          res.map(function (u) {
            if (u.dummy) return '<tr><td>' + u.uin + '</td><td colspan="4">该号码尚未注册（<a href="' + L('/qicq/reg.asp') + '">申请</a>）</td></tr>';
            return '<tr><td>' + u.uin + '</td><td>' + u.nick + ((u.uin === '235960' && isArchived()) ? '（该用户已注销）' : '') + '</td><td>' + (u.status === 'online' && !(u.uin === '235960' && isArchived()) ? '<span class="red">值班中 · 永久在线</span>' : '<span class="offline">离线</span>') + '</td><td>' + (u.uin === '235960' && isArchived() ? '1999-12-31 23:59:59' : u.last) + '</td><td><a href="' + L('/qicq/cgi-bin/user_info?uin=' + u.uin) + '">查看资料卡</a></td></tr>';
          }).join('') + '</table>';
      }
    }
    out += '<p class="small">小技巧：直接输入 7 位以内的数字，可以精确查找 QQ 号。' + A('/qicq/main.asp', '返回我的 OICQ') + ' ｜ ' + A('/so/', '用临雾搜搜 QQ 号') + '</p>';
    return qicqBody(out, 'OICQ 查找用户');
  };

  routes['/qicq/main.asp'] = function () {
    if (!R.logged()) {
      return qicqBody('<h1 class="eh">我的 OICQ</h1><div class="err">您还没有登录。请先登录临雾 OICQ 网页版。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录 &gt;&gt;</a></p>', '请先登录 - OICQ');
    }
    var inv = R.invisible();
    var fixedNow = isArchived();
    var verified = !!(window.LW && window.LW.has('addfriend'));
    var friends = ['102458', '102000', '330013', '126011', '198060', '520131'];
    var list = friends.map(function (k) {
      var u = USERS[k];
      return '<tr><td><img class="avatar avatar-sm" src="' + L('/assets/ui/avatars/' + k + '.png') + '" alt="">' + A('/qicq/chat.asp?to=' + k, u.nick) + '（' + k + '）</td><td class="offline">○ 离线</td><td>' + u.last + '</td><td>' + A(u.home, '主页') + '</td></tr>';
    }).join('');
    if (fixedNow) {
      list += '<tr><td>零点（235960）</td><td class="offline">该用户已注销</td><td>1999-12-31 23:59:59</td><td>—</td></tr>';
    } else if (verified) {
      list += '<tr><td><img class="avatar avatar-sm" src="' + L('/assets/ui/avatars/235960.png') + '" alt="">' + A('/qicq/chat.asp?to=235960', '零点') + '（235960）</td><td class="red">● 值班中 · 永久在线</td><td>1999-12-31 23:59:60</td><td>' + A('/qicq/u/235960/', '主页') + '</td></tr>';
    } else {
      list += '<tr><td><img class="avatar avatar-sm" src="' + L('/assets/ui/avatars/235960.png') + '" alt="">零点（235960）<span class="small">（待验证）</span></td><td class="offline">待验证</td><td>' + A('/qicq/addfriend.asp?uin=235960', '通过好友验证') + '</td><td>' + A('/qicq/u/235960/', '主页') + '</td></tr>';
    }
    var friendTitle = fixedNow ? '我的好友（6 人，在线 0 人）' : (verified ? '我的好友（7 人，在线 1 人）' : '我的好友（6 人，在线 0 人 · 1 人待验证）');
    return qicqBody(
      '<div class="oicq-win"><div class="oicq-title">临雾 OICQ 网页版 · 我的 OICQ　　' + A('/qicq/logout.asp', '退出') + '</div>' +
      '<div style="padding:8px 10px;background:#e8f0fb;border-bottom:1px solid #9bb8dd"><img class="avatar avatar-sm" src="' + L('/assets/ui/avatars/235960.png') + '" alt="">欢迎你，<b>零点</b>（QQ 235960）　｜　当前状态：' + (inv ? '<b>隐身</b>（好友看不到你在线）' : '<span class="red"><span class="blink">●</span> 值班中 · 永久在线</span>') + '　｜　在线时长：<b>26 年 361 天</b></div>' +
      '<div class="oicq-cols" style="display:flex;gap:8px;padding:8px">' +
      '<div style="flex:1">' +
      '<div class="box" style="margin-bottom:8px"><div class="box-title">' + friendTitle + '</div><div class="box-body" style="padding:0"><table class="friend-list">' + list + '</table></div></div>' +
      '<div class="box"><div class="box-title">系统消息</div><div class="box-body"><ul class="news-list">' +
      ((!fixedNow && !verified) ? '<li class="red"><a href="' + L('/qicq/addfriend.asp?uin=235960') + '">好友验证：235960（零点）请求加您为好友（待验证）</a></li>' : '') +
      '<li class="red"><a href="' + L('/qicq/outbox.asp') + '">待发队列中有 1 条待确认留言（已等待 26 年 361 天）</a></li>' +
      '<li><a href="' + L('/qicq/visitors.asp') + '">今日访客记录（4）</a></li>' +
      '<li>跨年夜系统维护公告：23:59—00:05 可能短暂断线。</li>' +
      '<li>临雾节点网页版将于 2000 年 3 月 1 日下线，请提前备份聊天记录。</li>' +
      '</ul></div></div>' +
      '</div>' +
      '<div class="oicq-side" style="width:230px">' +
      '<div class="box"><div class="box-title">功能</div><div class="box-body" style="line-height:2.1">' +
      A('/qicq/outbox.asp', '★ 待发队列（1）') + '<br>' +
      A('/qicq/stranger.asp', '陌生人') + '<br>' +
      A('/qicq/visitors.asp', '访客记录') + '<br>' +
      A('/qicq/search.asp', '查找用户') + '<br>' +
      A('/qicq/invisible.asp', inv ? '切换为在线' : '隐身设置') + '<br>' +
      A('/qicq/u/235960/', '我的 OICQ 主页') + '<br>' +
      A('/qicq/cgi-bin/user_info?uin=235960', '我的资料卡') + '<br>' +
      A('/home/zhidian/guestbook.asp', '我的留言本') +
      '</div></div>' +
      '<div class="notice" style="font-size:12px">' + (inv ? '您正在隐身登录。访客记录中会显示“零点刚才看了你”。' : '提示：您的好友均显示离线。00:01 之后没有新的登录记录。') + '</div>' +
      '</div></div></div>', '我的 OICQ - 临雾节点网页版');
  };

  routes['/qicq/addfriend.asp'] = function () {
    if (!R.logged()) return qicqBody('<h1 class="eh">添加好友</h1><div class="err">请先登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 添加好友');
    var uin = (Q.uin || '235960').trim();
    if (isArchived()) return qicqBody('<h1 class="eh">添加好友</h1><div class="err">该用户已注销，无法添加为好友。</div><p>' + A('/qicq/main.asp', '返回我的 OICQ') + '</p>', 'OICQ 添加好友 - 已注销');
    if (uin !== '235960') return qicqBody('<h1 class="eh">添加好友</h1><div class="err">未找到该用户。</div><p>' + A('/qicq/search.asp', '重新查找') + '</p>', 'OICQ 添加好友');
    var ok = !!(window.LW && window.LW.has('addfriend'));
    var ans = (Q.ans || '').trim(), msg = '';
    if (!ok && ans) {
      var v = ans.replace(/\s+/g, '');
      if (/^(6|六)(楼|层)?(机房)?$/.test(v)) {
        if (window.LW) window.LW.mark('addfriend');
        ok = true;
        msg = '<div class="ok">验证通过：<b>6 楼机房</b>。235960（零点）已加入您的好友列表。</div>';
      } else {
        msg = '<div class="err">验证失败。</div>';
      }
    }
    if (ok) {
      return qicqBody('<h1 class="eh">添加好友 · 235960（零点）</h1>' + (msg || '<div class="ok">235960（零点）已经是您的好友。</div>') +
        '<p>' + A('/qicq/main.asp', '返回我的 OICQ') + ' ｜ ' + A('/qicq/chat.asp?to=235960', '打开会话') + '</p>', 'OICQ 添加好友');
    }
    return qicqBody('<h1 class="eh">添加好友 · 235960（零点）</h1>' + msg +
      '<div class="notice">对方设置了好友验证，请回答问题后发送申请：</div>' +
      '<form method="get" action="' + L('/qicq/addfriend.asp') + '"><input type="hidden" name="uin" value="235960">' +
      '<p>验证问题：<b>零点值班的机房在几楼？</b><br><input type="text" name="ans" size="18" maxlength="10" placeholder="填写答案"> <button class="btn btn-primary" type="submit">提交验证</button></p></form>' +
      '', 'OICQ 好友验证');
  };

  routes['/qicq/chat.asp'] = function () {
    if (!R.logged()) {
      return qicqBody('<h1 class="eh">OICQ 消息</h1><div class="err">请先登录后再收发消息。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 请先登录');
    }
    var to = (Q.to || '').trim(), u = USERS[to];
    if (!u) return qicqBody('<h1 class="eh">OICQ 消息</h1><div class="err">对方号码不存在。</div><p>' + A('/qicq/main.asp', '返回我的 OICQ') + '</p>', 'OICQ 消息');
    var msg = (Q.msg || '').trim();

    if (to === '235960') {
      if (isArchived()) {
        return qicqBody('<h1 class="eh">OICQ 临时会话 · 235960</h1><div class="err">该用户已注销，无法发送消息。</div><p>' + A('/qicq/main.asp', '返回我的 OICQ') + '</p>', 'OICQ 消息 - 已注销');
      }
      if (!(window.LW && window.LW.has('addfriend'))) {
        return qicqBody('<h1 class="eh">OICQ 临时会话 · 零点（235960）</h1>' +
          '<div class="notice"><b>对方已开启好友验证。</b>通过验证后才能向 235960 发送消息；待发队列仍可直接前往处理。</div>' +
          '<p><a class="btn btn-primary" href="' + L('/qicq/addfriend.asp?uin=235960') + '">通过好友验证 &gt;&gt;</a>　' + A('/qicq/main.asp', '返回我的 OICQ') + '　' + A('/qicq/outbox.asp', '查看待发队列') + '</p>', 'OICQ 临时会话 - 需要好友验证');
      }
      if (msg) {
        if (window.LW) window.LW.setResult('read');
        return qicqBody(
          '<h1 class="eh">OICQ 临时会话 · 零点（235960）</h1><span data-sfx-auto="oicq" hidden></span>' +
          '<div class="chatbox" style="height:auto;background:#fff">' +
          '<div class="msg me"><span class="t">23:59:60</span> 我：<span class="bubble">' + esc(msg) + '</span></div>' +
          '<div class="msg"><span class="t">00:01:00</span> <b>系统</b>：消息已送达 2000-01-01 00:01:00。对方已读。</div>' +
          '<div class="msg"><span class="t">00:01:00</span> <b>系统</b>：235960 名下的待发队列 Q-2000-0001（102458 小鱼 → 235960）已确认收件，已读回执发往发送方。</div>' +
          '<div class="msg"><span class="t">00:01:00</span> <b>系统</b>：235960 的最后登录时间已更新为 2000-01-01 00:01:00。当前状态：离线（值班结束）。</div>' +
          '</div>' +
          '<p style="margin-top:12px"><a class="btn btn-primary" href="' + L('/receipts/q-2000-0001/') + '">查看消息状态回执 &gt;&gt;</a></p>' +
          '<p class="small">你回复了他。二十六年来第一次有人回复他。</p>', 'OICQ 消息 - 已送达（已读）');
      }
      return qicqBody(
        '<h1 class="eh">OICQ 会话 · 零点（235960）</h1>' +
        '<div class="err"><b>对方是你的好友（好友验证已通过）。</b>系统记录显示该账户自 1999-12-31 23:59:60 起处于“值班中 · 永久在线”状态。与其会话将被记录并归档。</div>' +
        '<div class="chatbox" style="height:auto"><div class="msg"><span class="t">23:59:60</span> <b>[系统]</b>：该用户尚未对您说话。最后一条动态：待发队列未完成。</div></div>' +
        '<form method="get" action="' + L('/qicq/chat.asp') + '" style="margin-top:8px"><input type="hidden" name="to" value="235960">' +
        '<textarea name="msg" rows="2" cols="58" placeholder="输入消息……（罗老师说过：别回他）"></textarea><br><button class="btn btn-primary" type="submit" style="margin-top:4px">发送消息</button>　' + A('/qicq/main.asp', '返回我的 OICQ') + '</form>' +
        '<div class="notice">警告：对方状态异常，不会回复。消息一经发出不可撤回。</div>', 'OICQ 会话 - 零点');
    }

    var hist = {
      '102458': [['1999-12-30 13:42', 'me', '明天夜市到几点？'], ['1999-12-30 13:50', 'them', '到零点以后呢。你来不来？'], ['1999-12-31 23:50', 'them', '我先去钟楼了。你下了班就过来，我等你。'], ['1999-12-31 23:50', 'them', '风好大。']],
      '102000': [['1999-12-28 22:10', 'them', '十则我发到茶座公告了。第 11 则你别问，我删了。'], ['1999-12-31 23:55', 'me', '零点以后真会有人来收第 11 则？']],
      '330013': [['1999-12-30 23:20', 'them', '何师傅，13号机今晚又自己打字了，吓人。'], ['1999-12-31 21:40', 'them', '今晚包夜，13号机又亮了。你那边连上来了吗？']]
    }[to];

    var out = '<h1 class="eh">OICQ 聊天 · ' + u.nick + '（' + to + '）</h1>' +
      '<div class="path" style="border:1px solid #ddd">对方状态：<span class="offline">○ 离线</span>　最后登录：' + u.last + '　｜　' + A(u.home, '查看主页') + '　｜　' + A('/qicq/cgi-bin/user_info?uin=' + to, '资料卡') + '</div>' +
      '<div class="chatbox" style="height:200px">' +
      (hist ? hist.map(function (h) {
        return '<div class="msg ' + (h[1] === 'me' ? 'me' : '') + '"><span class="t">' + h[0] + '</span> ' + (h[1] === 'me' ? '我' : u.nick) + '：<span class="bubble">' + esc(h[2]) + '</span></div>';
      }).join('') : '<div class="msg"><span class="t">—</span><b>[系统]</b>：没有聊天记录。</div>') +
      (msg ? '<div class="msg me"><span class="t">23:59:60</span> 我：<span class="bubble">' + esc(msg) + '</span></div><div class="msg"><span class="t">23:59:60</span><b>[系统]</b>：对方已离线，消息未能送达。' + (to === '102458' ? '该消息已存入离线消息，对方下次登录时可见。' : '对方最后登录后未再上线。') + '</div>' : '') +
      '</div>' +
      (msg ? '<span data-sfx-auto="oicq" hidden></span>' : '') +
      '<form method="get" action="' + L('/qicq/chat.asp') + '" style="margin-top:8px"><input type="hidden" name="to" value="' + to + '">' +
      '<textarea name="msg" rows="2" cols="58" placeholder="输入消息……"></textarea><br><button class="btn" type="submit" style="margin-top:4px">发送</button>　<button class="btn" type="button" data-sfx="oicq">试听提示音</button>　' + A('/qicq/main.asp', '返回我的 OICQ') + '　' + A('/qicq/outbox.asp', '查看待发队列') + '</form>';
    return qicqBody(out, 'OICQ 聊天 - ' + u.nick);
  };

  routes['/qicq/stranger.asp'] = function () {
    if (!R.logged()) return qicqBody('<h1 class="eh">陌生人</h1><div class="err">请先登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 陌生人');
    var rows = [
      ['235960', '零点', '来自：临雾茶座（陌生会话）', '<span class="red">值班中 · 永久在线</span>', '/qicq/chat.asp?to=235960'],
      ['102000', '老猫', '来自：灵异茶座版务', '<span class="offline">离线</span>', '/qicq/chat.asp?to=102000'],
      ['404404', '（无法显示）', '系统保留号', '<span class="offline">—</span>', '/qicq/cgi-bin/user_info?uin=404404']
    ];
    return qicqBody('<h1 class="eh">陌生人</h1><div class="notice">您有 1 条来自陌生人的临时会话请求。来自：<b>零点（235960）</b>。对方没有说任何话。</div>' +
      '<table class="tbl"><tr><th>QQ</th><th>昵称</th><th>来源</th><th>状态</th><th>操作</th></tr>' +
      rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td><a href="' + L(r[4]) + '">' + (r[0] === '404404' ? '查看资料' : '发消息') + '</a></td></tr>'; }).join('') +
      '</table><p class="small">' + A('/qicq/main.asp', '返回我的 OICQ') + '</p>', 'OICQ 陌生人');
  };

  routes['/qicq/visitors.asp'] = function () {
    if (!R.logged()) return qicqBody('<h1 class="eh">访客记录</h1><div class="err">请先登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 访客记录');
    var inv = R.invisible();
    return qicqBody('<h1 class="eh">今日访客记录</h1>' +
      (inv ? '<div class="notice"><b>您正在隐身登录。</b>好友看不到你在线。但你刚才点开的每一个好友主页，对方的访客记录里都会留下：<b>“零点刚才看了你”</b>（IP 属地：临雾）。</div>' : '') +
      '<table class="tbl"><tr><th>访客</th><th>时间</th><th>来自</th><th>备注</th></tr>' +
      '<tr><td>小鱼（102458）</td><td>1999-12-31 23:50</td><td>个人主页</td><td>她来过你的主页，没有留言。</td></tr>' +
      '<tr><td>老罗（198060）</td><td>1999-12-31 21:15</td><td>OICQ</td><td>——</td></tr>' +
      '<tr><td>夜猫子（330013）</td><td>1999-12-30 21:40</td><td>OICQ</td><td>——“13号机又亮了”</td></tr>' +
      '<tr><td>匿名（102000）</td><td>2000-01-01 00:01</td><td>灵异茶座</td><td>只看了资料，没说话。</td></tr>' +
      (inv ? '<tr><td>你 → 小鱼</td><td>23:59:60</td><td>隐身访问</td><td class="red">小鱼会看到：零点刚才看了你（IP 属地：临雾）</td></tr><tr><td>你 → 老罗</td><td>23:59:60</td><td>隐身访问</td><td class="red">老罗会看到：零点刚才看了你（IP 属地：临雾）</td></tr>' : '') +
      '</table>' +
      '<p class="small">' + A('/qicq/invisible.asp', '隐身设置') + ' ｜ ' + A('/qicq/main.asp', '返回我的 OICQ') + ' ｜ ' + A('/qicq/outbox.asp', '待发队列（1）') + '</p>', '访客记录 - OICQ');
  };

  routes['/qicq/outbox.asp'] = function () {
    if (!R.logged()) return qicqBody('<h1 class="eh">待发队列</h1><div class="err">请先登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 待发队列');
    if (isArchived()) {
      return qicqBody('<h1 class="eh">待发队列（OUTBOX）</h1><div class="ok">队列为空（0 条）。<br>所有待发消息已于归档时合并清理（回执 ARC-2026-0060）。</div>' +
        '<div class="notice">镜像修复完成：没有“待确认”的记录，也没有需要放行的消息。</div>' +
        '<p>' + A('/qicq/main.asp', '返回我的 OICQ') + ' ｜ ' + A('/system/archive.asp', '归档回执') + '</p>', '待发队列 - 空');
    }
    if (Q.act === 'send') {
      if (window.LW) window.LW.setResult('read');
      return qicqBody('<h1 class="eh">待发队列 · 放行</h1><span data-sfx-auto="oicq" hidden></span>' +
        '<div class="ok">正在放行队列第 1 条……<br>已确认收件：<b>2000-01-01 00:01:00</b><br>发送方：102458（小鱼）<br>接收方：235960（零点）<br>状态：<b>已读</b></div>' +
        '<div class="chatbox" style="height:auto;margin-top:8px"><div class="msg me"><span class="t">00:01:00</span> 102458 → 235960：<span class="bubble">我在钟楼等你，不来我就走了。</span></div><div class="msg"><span class="t">00:01:00</span><b>[系统]</b>：机主已读。已读回执发往 102458（小鱼）；235960 最后登录时间更新为 2000-01-01 00:01:00，值班结束。</div></div>' +
        '<p style="margin-top:10px"><a class="btn btn-primary" href="' + L('/receipts/q-2000-0001/') + '">查看消息状态回执 &gt;&gt;</a></p>', '待发队列 - 已放行（已读）');
    }
    return qicqBody('<h1 class="eh">待发队列（OUTBOX）</h1>' +
      '<div class="notice">值班账户 <b>235960</b> 名下有 1 条待确认留言：126 寻呼网关把呼给值班机务员的留言转入本队列，须由值班机务员本人点“放行”确认收件，系统才会向发送方回执“已读”。不得代发，不得清理。</div>' +
      '<table class="tbl"><tr><th>编号</th><th>发送方</th><th>接收方</th><th>队列时间</th><th>内容</th><th>状态</th></tr>' +
      '<tr><td>Q-2000-0001</td><td>102458（小鱼）</td><td>235960（零点）</td><td>1999-12-31 23:59:30</td><td>“我在钟楼等你，不来我就走了。”</td><td class="red">等待确认（已超时 26 年 361 天）</td></tr>' +
      '</table>' +
      '<div style="margin-top:10px"><a class="btn btn-primary" href="' + L('/qicq/outbox.asp?act=send') + '">放行此消息</a>　<button class="btn" type="button" data-sfx="oicq">试听提示音</button>　' +
      '<span class="btn" style="color:#888;cursor:not-allowed" title="需值班机务员本人确认，不可删除">删除队列（不可用）</span>　' + A('/qicq/main.asp', '返回我的 OICQ') + '</div>' +
      '<p class="small" style="margin-top:8px">提示：放行后，系统向发送方回执“已读”，235960 的最后登录时间更新为回执时间，其“值班中 · 永久在线”状态将结束。此操作不可撤销。</p>', '待发队列 - OICQ');
  };

  routes['/qicq/invisible.asp'] = function () {
    if (!R.logged()) return qicqBody('<h1 class="eh">隐身设置</h1><div class="err">请先登录。</div><p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">前往登录</a></p>', 'OICQ 隐身设置');
    if (Q.mode === 'in' || Q.mode === 'out') {
      window.LW.login('235960', Q.mode === 'in');
      return qicqBody('<h1 class="eh">隐身设置</h1><div class="ok">已切换为：<b>' + (Q.mode === 'in' ? '隐身' : '在线') + '</b></div>' +
        '<p>' + (Q.mode === 'in' ? '好友将看不到你在线。你访问好友主页时，对方访客记录会显示“零点刚才看了你”。<br><span class="red">注意：无论是否隐身，235960 的“最后登录”仍显示 23:59:60。</span>' : '已恢复“值班中 · 永久在线”。') + '</p>' +
        '<p><a class="btn btn-primary" href="' + L('/qicq/main.asp') + '">返回我的 OICQ</a>　' + A('/qicq/visitors.asp', '查看访客记录') + '</p>', 'OICQ 隐身设置');
    }
    var cur = R.invisible();
    return qicqBody('<h1 class="eh">隐身设置</h1><p>当前状态：<b>' + (cur ? '隐身' : '值班中 · 永久在线') + '</b></p>' +
      '<p>' + A('/qicq/invisible.asp?mode=in', '设为隐身登录') + ' ｜ ' + A('/qicq/invisible.asp?mode=out', '设为在线') + ' ｜ ' + A('/qicq/main.asp', '返回') + '</p>', 'OICQ 隐身设置');
  };

  routes['/qicq/reg.asp'] = function () {
    var n = Q.nick || '';
    return qicqBody('<h1 class="eh">申请 OICQ 号码</h1>' +
      '<form method="get" action="' + L('/qicq/reg.asp') + '"><p>昵称：<input type="text" name="nick" size="18" value="' + esc(n) + '"> 密码：<input type="password" size="12"> <button class="btn" type="submit">申请</button></p></form>' +
      (n ? '<div class="err">申请失败：临雾 OICQ 临雾节点网页版为 1999 年内部测试页，号码由电信局统一分配，暂不开放自助注册。<br>请使用 169 拨号上网时附送的测试号。</div>' : '') +
      '<p class="small">' + A('/qicq/login.asp', '返回登录') + ' ｜ ' + A('/qicq/faq/', '常见问题') + '</p>', '申请 OICQ 号码');
  };

  routes['/qicq/logout.asp'] = function () {
    if (window.LW) window.LW.logout();
    return qicqBody('<h1 class="eh">已退出 OICQ</h1><div class="ok">您已安全退出临雾 OICQ 网页版。请关闭浏览器，或清除 IE 缓存。</div>' +
      '<div class="notice">系统提示：235960 的会话仍保持“值班中 · 永久在线”。<br><span class="small">（最后登录：1999-12-31 23:59:60）</span></div>' +
      '<p><a class="btn btn-primary" href="' + L('/qicq/login.asp') + '">重新登录</a>　' + A('/www/', '返回临雾信息港') + '</p>', '已退出 - OICQ');
  };

  routes['/qicq/404.asp'] = function () {
    return qicqBody('<h1 class="eh">找不到该用户或页面</h1><div class="err">您访问的 OICQ 页面不存在。<br>HTTP 404 - Not Found</div><p>' + A('/qicq/', '返回 OICQ 首页') + ' ｜ ' + A('/qicq/search.asp', '查找用户') + '</p>', '找不到页面 - OICQ');
  };
  if (window.__LW_CHUNK_READY__) { var _cb = window.__LW_CHUNK_READY__; _cb(); }
})();
