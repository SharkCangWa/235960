(function () {
  var R = window.LWR, routes = R.routes;
  var L = R.L, esc = R.esc, Q = R.Q, qs = R.qs, A = R.A, pbody = R.pbody, isArchived = R.isArchived, isRead = R.isRead;
  routes['/www/bbs/index.asp'] = function () {
    var body = pbody(
      '<div class="box"><div class="box-title">临雾信息港 · 网友论坛</div><div class="box-body">' +
      '<div class="path" style="border:0;background:transparent;padding:0 0 6px">当前身份：' + (R.logged() ? '零点（235960）' : '游客（未登录）') + '　|　' + A('/qicq/login.asp', 'OICQ 登录') + '　|　' + A('/qicq/', '返回 OICQ') + '</div>' +
      '<table class="tbl"><tr><th>版块</th><th>主题</th><th>帖数</th><th>最后发表</th></tr>' +
      '<tr><td>' + A('/www/bbs/list.asp?board=1', '临雾杂谈') + '</td><td>今晚跨年夜，听到钟声数了几声？</td><td>13</td><td>2000-01-01 00:01<br><span class="small">系统锁定</span></td></tr>' +
      '<tr><td>寻呼与 OICQ</td><td>关于 235960 这个号</td><td>6</td><td>1999-12-31 23:59<br><span class="small">已关闭</span></td></tr>' +
      '<tr><td>校园生活</td><td>' + A('/school/bbs/index.asp', '二中校园论坛') + '</td><td>21</td><td>1999-12-31 19:30</td></tr>' +
      '<tr><td>版务公告</td><td>论坛跨年夜维护通知</td><td>3</td><td>1999-12-30</td></tr>' +
      '</table>' +
      '<p class="small">发帖须知：请勿发布谣言、广告及涉及他人隐私的内容。论坛服务器将于 23:59—00:05 切换，期间只读。</p>' +
      '</div></div>');
    return R.era('网友论坛——临雾信息港', R.hdr('www'), body, R.FOOT.www);
  };

  routes['/www/bbs/list.asp'] = function () {
    var b = Q.board || '1';
    if (b !== '1') {
      return R.era('论坛版块不存在', R.hdr('www'), pbody('<h1 class="eh">版块不存在</h1><p>您访问的版块不存在或已归档。</p><p>' + A('/www/bbs/index.asp', '返回论坛首页') + '</p>'), R.FOOT.www);
    }
    var body = pbody(
      '<h1 class="eh">论坛 · 临雾杂谈</h1>' +
      '<div class="path" style="border:1px solid #ddd">' + A('/www/bbs/index.asp', '论坛首页') + ' &gt; 临雾杂谈</div>' +
      '<table class="tbl"><tr><th>状态</th><th>主题</th><th>作者</th><th>回复/点击</th><th>最后发表</th></tr>' +
      '<tr><td><img class="inline-new" src="' + L('/assets/ui/misc/hot.gif') + '" alt="HOT"></td><td>' + A('/www/bbs/view.asp?id=1213', '今晚跨年夜，大家听到钟声数了几声？') + ' <span class="small">' + A('/www/bbs/snapshot.asp?id=1213', '[快照]') + '</span></td><td>夜猫子</td><td>13 / 060</td><td>2000-01-01 00:01</td></tr>' +
      '<tr><td></td><td>【转】临雾电信关于千年虫演练的公告</td><td>老罗</td><td>4 / 88</td><td>1999-12-30 19:12</td></tr>' +
      '<tr><td></td><td>问：网吧 13 号机到底是什么</td><td>匿名</td><td>7 / 121</td><td>1999-12-31 21:40</td></tr>' +
      '<tr><td></td><td>世纪宝宝哪家医院送脚印卡？</td><td>准爸爸</td><td>2 / 39</td><td>1999-12-31 15:02</td></tr>' +
      '</table><p class="small">（其余帖子因“千年虫应急演练”被设为只读，无法打开。）</p>');
    return R.era('临雾杂谈——临雾信息港论坛', R.hdr('www'), body, R.FOOT.www);
  };

  routes['/www/bbs/view.asp'] = function () {
    if (Q.id !== '1213') {
      return R.era('提示信息——临雾信息港论坛', R.hdr('www'), pbody('<h1 class="eh">提示信息</h1><div class="err">指定的主题不存在或已被删除。</div><p>' + A('/www/bbs/list.asp?board=1', '返回临雾杂谈') + '</p>'), R.FOOT.www);
    }
    var posts = [
      ['楼主', '夜猫子', '2000-01-01 00:03:12', '我在新世纪网吧听的广场广播，数了两遍，好像十三下？旁边哥们非说是十一下。你们呢？'],
      ['1楼', '小鱼', '2000-01-01 00:09:40', '我在钟楼下面。十一下。没了。'],
      ['2楼', '阿强', '2000-01-01 00:15:02', '广播里的是十三下，我用录音机录下来了。现场的我没听见，我在网吧。'],
      ['3楼', '老猫', '2000-01-01 00:20:18', '别数了。'],
      ['4楼', '匿名', '2000-01-01 00:44:55', '你们有没有注意到 10 楼？'],
      ['10楼', '匿名', isArchived() ? '2000-01-01 00:00:00' : '1999-12-31 23:59:60', isArchived() ? '（该楼时间戳已随归档归并）' : '？'],
      ['11楼', '零点', isArchived() ? '2000-01-01 00:00:00' : '1999-12-31 23:59:60', isArchived() ? '（该楼内容已随归档归并）' : '我这边还有一条队列没跑完，等我一下。'],
      ['12楼', '匿名', '2000-01-01 00:01:00', '刚才那是谁？'],
      ['13楼', '系统', '2000-01-01 00:01:00', '本帖已被管理员锁定。']
    ];
    var body = pbody(
      '<h1 class="eh">今晚跨年夜，大家听到钟声数了几声？</h1>' +
      '<div class="path" style="border:1px solid #ddd">' + A('/www/bbs/index.asp', '论坛首页') + ' &gt; ' + A('/www/bbs/list.asp?board=1', '临雾杂谈') + ' &gt; 正文　<span class="red">[' + A('/www/bbs/snapshot.asp?id=1213', '查看 00:01 自动快照') + ']</span></div>' +
      posts.map(function (p2) {
        var time = p2[2], cls = '';
        if (time === '1999-12-31 23:59:60') cls = ' style="background:#fff0f0"';
        return '<div class="box"' + cls + '><div class="box-title">' + p2[0] + '　' + esc(p2[1]) + '　<span style="font-weight:normal">发表于 ' + time + '</span></div><div class="box-body">' + esc(p2[3]) + '</div></div>';
      }).join('') +
      '<p class="small">本主题已被锁定，不能再回复。 ｜ ' + A('/www/bbs/list.asp?board=1', '返回列表') + '</p>');
    return R.era('今晚跨年夜，大家听到钟声数了几声？——临雾杂谈', R.hdr('www'), body, R.FOOT.www);
  };

  routes['/www/bbs/snapshot.asp'] = function () {
    if (Q.id !== '1213') {
      return R.era('快照不存在', R.hdr('www'), pbody('<h1 class="eh">快照不存在</h1><p>' + A('/www/bbs/list.asp?board=1', '返回临雾杂谈') + '</p>'), R.FOOT.www);
    }
    var snapT = isArchived() ? '2000-01-01 00:00:00' : '23:59:60';
    var snapNote = isArchived()
      ? '检测到 1 条时间戳越界记录（UIN 235960），已随归档归并至 2000-01-01 00:00:00。'
      : '检测到 1 条时间戳越界记录（UIN 235960，T=1999-12-31 23:59:60）。已隔离，等待值班机务员本人确认。';
    var body = pbody(
      '<h1 class="eh">页面快照 · 临雾杂谈 #1213</h1>' +
      '<div class="notice">本快照由系统于 <b>2000-01-01 00:01:00</b> 自动保存（抓取进程：值班机 ZBJ-01）。与当前页面不一致之处，以快照为准。</div>' +
      '<div class="box"><div class="box-title">原帖（快照）　主题：今晚跨年夜，大家听到钟声数了几声？</div><div class="box-body">' +
      '<div class="msg"><span class="t">00:03:12</span><b>夜猫子</b>：我在新世纪网吧听的广场广播，数了两遍，好像十三下？旁边哥们非说是十一下。你们呢？</div>' +
      '<div class="msg"><span class="t">00:09:40</span><b>小鱼</b>：我在钟楼下面。十一下。没了。</div>' +
      '<div class="msg" style="background:#fff0f0;padding:4px"><span class="t">' + snapT + '</span><b>零点（11楼）</b>：' + (isArchived() ? '（该楼内容已随归档归并）' : '我这边还有一条队列没跑完，等我一下。') + '</div>' +
      '<div class="msg"><span class="t">00:01:00</span><b>系统</b>：' + snapNote + '<br><span class="small">（注：当前页面中的 12 楼“刚才那是谁？”为快照保存后新增，未收录。）</span></div>' +
      '</div></div>' +
      '<p class="small">快照文件：/www/bbs/snapshot_1213/（只读） ｜ ' + A('/www/bbs/view.asp?id=1213', '返回主题当前页面') + '</p>');
    return R.era((isArchived() ? '页面快照 #1213（已归档）' : '页面快照 #1213') + '——临雾信息港论坛', R.hdr('www'), body, R.FOOT.www);
  };

  routes['/www/chat/index.asp'] = function () {
    var body = pbody(
      '<h1 class="eh">临雾电信聊天室</h1>' +
      '<table class="tbl"><tr><th>房间</th><th>主题</th><th>在线</th><th>状态</th></tr>' +
      '<tr><td>' + A('/chat/room.asp?room=1', '房间一 · 灵异茶座') + '</td><td>跨年夜（今晚通宵）</td><td>13 人</td><td class="green">开放中</td></tr>' +
      '<tr><td>房间二 · 临雾杂谈</td><td>——</td><td>0 人</td><td>维护中</td></tr>' +
      '<tr><td>房间三 · 缘分的天空</td><td>——</td><td>4 人</td><td>仅限 18 岁以上</td></tr>' +
      '</table>' +
      '<div class="box"><div class="box-title">进入房间一 · 灵异茶座</div><div class="box-body">' +
      '<form method="get" action="' + L('/chat/room.asp') + '"><input type="hidden" name="room" value="1"> 您的昵称：<input type="text" name="nick" maxlength="10" value="' + esc(R.nick()) + '"> <button class="btn btn-primary" type="submit">进入茶座</button></form>' +
      '<p class="small">进入即表示同意《临雾电信聊天室管理暂行规定》。请勿在房间内发布不实传言。房间一设有自动存档，所有发言将被记录。</p>' +
      '</div></div>' +
      '<p class="small">' + A('/chat/notice/', '茶座版务公告（十则）') + ' ｜ ' + A('/chat/closed/', '茶座关闭通知（2000-03）') + ' ｜ ' + A('/www/', '返回信息港首页') + '</p>');
    return R.era('临雾电信聊天室', R.hdr('www'), body, R.FOOT.www);
  };

  routes['/www/404.asp'] = function () {
    var body = pbody('<div class="mid" style="padding:24px 10px"><div style="font-size:34px;font-family:\'黑体\',SimHei;color:#004b8d">HTTP 404</div><p style="font-size:15px;margin:10px 0">文件未找到：您访问的页面不存在或已被删除。</p><div class="err" style="display:inline-block;text-align:left">找不到服务器<br>Internet Explorer</div><p style="margin-top:14px">' + A('/www/', '返回临雾信息港首页') + ' ｜ ' + A('/so/', '临雾搜') + '</p></div>');
    return R.era('找不到服务器——临雾信息港', R.hdr('portal'), body, R.FOOT.portal);
  };

  routes['/www/service/card.asp'] = function () {
    var no = (Q.no || '').trim();
    var inner;
    if (!no) {
      inner = '<h1 class="eh">201 电话磁卡余额查询</h1><div class="err">请输入卡号后四位。</div><p>' + A('/www/service/info/', '返回查询页') + '</p>';
    } else if (no === '0413') {
      inner = '<h1 class="eh">201 电话磁卡余额查询结果</h1>' +
        '<table class="tbl">' +
        '<tr><th style="width:150px">卡号</th><td>201****0413（面值 30 元 临雾电信发行）</td></tr>' +
        '<tr><th>当前余额</th><td><b class="red">0.01 元</b></td></tr>' +
        '<tr><th>状态</th><td>余额不足（低于本地通话首分钟资费 0.10 元）</td></tr>' +
        '<tr><th>最后通话</th><td>1999-12-31 23:58:04　拨打 <b>126</b> 人工台　通话时长 00:00:59　计费 0.10 元</td></tr>' +
        '<tr><th>查询记录</th><td>本次查询为首次查询（1999-12-31 23:58 后无其他查询）</td></tr>' +
        '</table>' +
        '<div class="notice">该卡最后一通电话在 23:58:04 拨入 126 人工台，通话 59 秒后挂机，卡内仅余 0.01 元。<br><b>系统备注：</b>本次通话由 11 号坐席（林晓梅）受理，留言代码 1213。</div>';
    } else {
      inner = '<h1 class="eh">201 电话磁卡余额查询结果</h1><div class="err">查无此卡。请核对卡号后四位。</div><p>' + A('/www/service/info/', '重新查询') + '</p>';
    }
    return R.era('201 卡余额查询——临雾电信', R.hdr('portal'), pbody(inner), R.FOOT.portal);
  };

  routes['/netbar/dialup.asp'] = function () {
    if (window.LW && window.LW.mark) window.LW.mark('dial');
    var NB_NAV = [['/netbar/', '网吧首页'], ['/netbar/price/', '价目表'], ['/netbar/env/', '机器配置'], ['/netbar/notice/', '上机守则'], ['/netbar/event/', 'CS 联赛']];
    var inner = '<h1 class="eh">新世纪网吧 · 01 号机拨号窗口</h1>' +
      '<p>你双击了桌面的 <b>DIAL.BAT</b>。调制解调器开始拨号……</p>' +
      '<pre style="background:#000;color:#33ff66;padding:10px 12px;font-family:\'Courier New\',monospace;font-size:12px;line-height:1.8;overflow-x:auto">ATZ<br>OK<br>ATDT 169<br>CONNECT 56000/ARQ/V90<br>验证账号：235960<br>验证密码：********<br>登录网络 169 …… 成功<br>正在同步时钟：1999-12-31 23:59:60<br>远程主机时间异常：来源 零点值班机（ZBJ-01）<br>已建立连接。按任意键继续……</pre>' +
      '<div class="notice"><b>拨号成功。</b>远程主机的时间停在 <b>1999-12-31 23:59:60</b>。线路那头只有一台值班机还开着：临雾 OICQ 临雾节点。</div>' +
      '<p><button type="button" class="btn" data-sfx="dial">重新拨号（播放握手音）</button> <span class="small">点一下可以再听一遍 56K 猫的拨号握手声。</span></p>' +
      '<p><a class="btn btn-primary" href="' + L('/qicq/') + '">进入临雾 OICQ 网页版 &gt;&gt;</a>　' + A('/school/autoexec/', '返回微机室开机流程') + '　' + A('/netbar/', '返回网吧首页') + '</p>' +
      '<p class="small">拨号日志已同步到工单 T-0060 的系统批注。</p>';
    return R.era('新世纪网吧 · 拨号上网', R.simpleHeader('新世纪网吧', 'LINWU NETBAR · 解放路 48 号', NB_NAV, '#0a5a2e'), pbody(inner), '<div class="footer">新世纪网吧 · 临雾市解放路 48 号 · 网管：阿强（陈志强）· 电话 1682048<br>©1999 新世纪网吧</div>');
  };

  routes['/pager/query.asp'] = function () {
    var code = (Q.code || '').trim();
    var inner;
    if (!code) {
      inner = '<h1 class="eh">寻呼留言查询</h1><div class="err">请输入 4 位寻呼代码。</div><p>' + A('/pager/', '返回寻呼台首页') + '</p>';
    } else if (code === '1213') {
      if (window.LW) window.LW.mark('pager_view');
      inner = '<h1 class="eh">寻呼留言查询结果</h1>' +
        '<table class="tbl">' +
        '<tr><th style="width:140px">寻呼代码</th><td><b>1213</b>　老地方见；若等不到，我先走了</td></tr>' +
        '<tr><th>被呼号码</th><td>235960（中文 BP 机）　机主：<span data-phase-text data-pre="何冬" data-fixed="某机务员">何冬</span></td></tr>' +
        '<tr><th>主叫号码</th><td>201 磁卡电话　卡号 201****0413　' + A('/www/service/info/', '点此查询此卡余额') + ' <span class="small">（凭尾号 0413 查询）</span></td></tr>' +
        '<tr><th>受理坐席</th><td>126 人工台 11 号坐席（林晓梅）</td></tr>' +
        '<tr><th>呼叫时间</th><td>1999-12-31 23:58:04</td></tr>' +
        '<tr><th>留言全文</th><td class="red">“我在钟楼等你，不来我就走了。”</td></tr>' +
        '<tr><th>队列时间</th><td>1999-12-31 23:59:30</td></tr>' +
        '<tr><th>送达时间</th><td class="green">2000-01-01 00:01:00（网关重试 1 次后送达）</td></tr>' +
        '<tr><th>送达状态</th><td>寻呼台侧已送达（BP 机收到代码 1213）</td></tr>' +
        '</table>' +
        '<div class="notice">备注：该留言在 23:59 网关切换时进入重试队列，00:01 重试送达 BP 机；机主是否确认收件，以 OICQ 值班队列为准。<br><b>另：</b>' +
        (isArchived()
          ? '机主 235960 名下的 OICQ 待发队列记录 Q-2000-0001 已随归档清理（0 条），相关异常时间戳已归并。'
          : (isRead()
            ? '机主 235960 名下的 OICQ 待发队列记录 Q-2000-0001 已由值班机务员本人确认收件（已读回执已发往 102458），235960 已离线（值班结束）。'
            : '机主 235960 名下另有一条 23:59:30 的 OICQ 待发队列记录 Q-2000-0001，内容与本条相同，状态“等待确认”（机主尚未点“放行”）。')) + '</div>';
    } else if (code === '2000') {
      inner = '<h1 class="eh">寻呼留言查询结果</h1><table class="tbl">' +
        '<tr><th style="width:140px">寻呼代码</th><td><b>2000</b>　新年快乐</td></tr>' +
        '<tr><th>被呼号码</th><td>数字机 0882</td></tr>' +
        '<tr><th>主叫号码</th><td>固定电话 168****</td></tr>' +
        '<tr><th>送达时间</th><td class="green">2000-01-01 00:00:32</td></tr>' +
        '<tr><th>状态</th><td>已送达</td></tr></table><p class="small">' + A('/pager/memory/', '查看更多千禧留言') + ' ｜ ' + A('/pager/', '返回寻呼台首页') + '</p>';
    } else if (code === '0413') {
      inner = '<h1 class="eh">寻呼留言查询结果</h1><table class="tbl">' +
        '<tr><th style="width:140px">寻呼代码</th><td><b>0413</b>　晚点回，勿等</td></tr>' +
        '<tr><th>被呼号码</th><td>—</td></tr><tr><th>主叫号码</th><td>201****0413</td></tr>' +
        '<tr><th>备注</th><td>本记录不是留言代码，而是 201 卡尾号。请勿混淆。</td></tr></table>' +
        '<p class="small">相关：' + A('/www/service/card.asp?no=0413', '查询 201 卡尾号 0413 的余额') + '</p>';
    } else {
      inner = '<h1 class="eh">寻呼留言查询结果</h1><div class="err">未找到代码 “' + esc(code) + '” 的留言。请核对后重试。</div><p>' + A('/pager/code/', '查看代码表') + ' ｜ ' + A('/pager/', '返回寻呼台首页') + '</p>';
    }
    inner += '<p class="small"><button class="btn" type="button" data-sfx="pager">试听寻呼机提示音</button></p>';
    return R.era('寻呼留言查询——临雾寻呼', R.hdr('pager'), pbody(inner), R.FOOT.pager);
  };

  routes['/chat/index.asp'] = function () {
    var body = pbody(
      '<h1 class="eh">灵异茶座 · 临雾电信聊天室 房间一</h1>' +
      '<div class="notice"><b>今晚主题：跨年夜。</b>茶座通宵开放。请文明聊天，请勿在零点后回复 00:01 之后的留言。—— 版主 老猫</div>' +
      '<table class="tbl"><tr><th>在线</th><th>昵称</th><th>状态</th></tr>' +
      '<tr><td>1</td><td>老猫（版主）</td><td class="green">在线</td></tr>' +
      '<tr><td>2</td><td>夜猫子</td><td class="green">在线（新世纪网吧 12 号机）</td></tr>' +
      '<tr><td>3</td><td>阿强</td><td class="green">在线</td></tr>' +
      '<tr><td>4</td><td>小鱼</td><td class="offline">离开（23:53 离开聊天室）</td></tr>' +
      '<tr><td>5</td><td>' + (isArchived() ? '235960（已注销）' : '<span data-phase-text data-pre="零点" data-fixed="零点">零点</span>（235960）') + '</td><td class="' + (isArchived() ? 'offline' : (isRead() ? 'offline' : 'red')) + '">' + (isArchived() ? '已注销' : (isRead() ? '离线（值班结束）' : '值班中 · 永久在线')) + '</td></tr>' +
      '<tr><td>6—13</td><td colspan="2">其他游客 / 匿名 / <span class="offline">（部分昵称已被系统隐藏）</span></td></tr>' +
      '</table>' +
      '<p style="margin:10px 0"><a class="btn btn-primary" href="' + L('/chat/room.asp?room=1&nick=' + encodeURIComponent(R.nick())) + '">进入房间一 · 灵异茶座</a>　' + A('/chat/archive/19991231_2350/', '查看跨年夜存档') + '</p>' +
      '<p class="small">房间内所有发言将被自动存档。存档时间以服务器时间为准。</p>');
    return R.era('灵异茶座——临雾电信聊天室', R.hdr('chat'), body, R.FOOT.chat);
  };

  routes['/chat/room.asp'] = function () {
    var room = Q.room || '1';
    if (room !== '1') {
      return R.era('聊天室提示', R.hdr('chat'), pbody('<h1 class="eh">房间不存在</h1><div class="err">您要进入的房间不存在或正在维护。</div><p>' + A('/www/chat/index.asp', '返回聊天室入口') + '</p>'), R.FOOT.chat);
    }
    var me = (Q.nick || R.nick() || '游客').slice(0, 10);
    var sent = Q.msg ? '<div class="msg me"><span class="t">23:59:60</span> <b>' + esc(me) + '</b>：<span class="bubble">' + esc(Q.msg) + '</span></div><div class="err" style="margin:6px 0">发言失败：房间已冻结在 1999-12-31 23:59:60，无法写入新消息。系统提示：本房间已于 2000-01-01 00:01 改为只读。</div>' : '';
    var body = pbody(
      '<h1 class="eh">房间一 · 灵异茶座　<span class="small" style="font-weight:normal">主题：跨年夜 ｜ 在线 13 人 ｜ 当前昵称：' + esc(me) + '</span></h1>' +
      '<div class="chatbox" style="height:250px">' +
      '<div class="msg"><span class="t">23:56:20</span><b>[夜猫子]</b>：卧槽，阿强把13号机网线拔了，屏还亮着。</div>' +
      '<div class="msg"><span class="t">23:58:59</span><b>[小鱼]</b>：零点在不在？我快到钟楼了，今晚风好大。</div>' +
      '<div class="msg"><span class="t">23:59:00</span><b>[系统]</b>：本聊天室即将进行千年虫应急切换，请勿重复刷新。</div>' +
      '<div class="msg"><span class="t">23:59:58</span><b>[零点]</b>：在。值班中。</div>' +
      '<div class="msg"><span class="t">23:59:60</span><b>[零点]</b>：这边还有一条队列没跑完，等我一下。</div>' +
      '<div class="msg"><span class="t">23:59:60</span><b>[系统]</b>：当前房间时间戳异常，已停止写入。</div>' +
      sent +
      '</div>' +
      '<form method="get" action="' + L('/chat/room.asp') + '" style="margin-top:8px">' +
      '<input type="hidden" name="room" value="1"><input type="hidden" name="nick" value="' + esc(me) + '">' +
      '<input type="text" name="msg" size="52" placeholder="对 零点 说点什么……（提示：不要回他）"> <button class="btn" type="submit">发送</button>' +
      '</form>' +
      '<p class="small" style="margin-top:8px">' + A('/chat/notice/', '版务公告（十则）') + ' ｜ ' + A('/chat/archive/19991231_2350/', '23:50 存档') + ' ｜ ' + A('/chat/archive/20000101_0001/', '00:01 存档') + ' ｜ ' + A('/www/chat/index.asp', '更换昵称') + '</p>');
    return R.era('灵异茶座 · 房间一——临雾电信聊天室', R.hdr('chat'), body, R.FOOT.chat);
  };

  routes['/school/bbs/index.asp'] = function () {
    var body = pbody(
      '<h1 class="eh">临雾二中校园 BBS</h1>' +
      '<div class="notice">校园网服务器托管于临雾市电信局机房。跨年夜 23:59—00:05 可能短暂断线，请提前保存。 —— 罗建国</div>' +
      '<table class="tbl"><tr><th>版块</th><th>主题</th><th>作者</th><th>最后回复</th></tr>' +
      '<tr><td>微机室答疑</td><td>' + A('/school/autoexec/', '微机室开机批处理里的 235960 是啥？') + '</td><td>王磊</td><td>罗老师：别改也别拨</td></tr>' +
      '<tr><td>高二(4)班</td><td>' + A('/school/class/984/tongxuelu/', '同学录第 60 页谁写了？') + '</td><td>赵敏</td><td>许曼：借我题个字</td></tr>' +
      '<tr><td>高二(4)班</td><td>今晚跨年夜有人去钟楼吗</td><td>小鱼</td><td>夜猫子：我在网吧听广播</td></tr>' +
      '<tr><td>站务</td><td>祝全体师生新年快乐</td><td>校园网编辑部</td><td>2000-01-01 00:00:00（自动发布）</td></tr>' +
      '</table>' +
      '<p class="small">' + A('/school/', '返回校园网首页') + ' ｜ ' + A('/school/class/984/guestbook/', '班级留言本') + '</p>');
    return R.era('临雾二中校园 BBS', R.hdr('school'), body, R.FOOT.school);
  };

  routes['/fm/order/19991231.asp'] = function () {
    var rows = [
      ['23:31', '匿名', '全体同学', '明天会更好', '热线，接通后只笑了一声'],
      ['23:36', '小美', '妈妈', '常回家看看', '热线'],
      ['23:41', '阿强', '网吧兄弟们', '朋友', '热线'],
      ['23:47', '匿名', '喜欢的人', '星语心愿', '热线，未留称呼'],
      ['23:52', '老罗', '高二(4)班全体同学', '明天会更好', '热线，导播代记'],
      ['23:58', '小鱼', '零点', '星语心愿', '201 卡来电，信号有风声，导播代记']
    ];
    var body = pbody(
      '<h1 class="eh">《午夜点歌台》跨年夜点歌单 · 1999-12-31</h1>' +
      '<p class="small">主持：许愿　｜　导播：小周　｜　热线：1681234　｜　页面每 30 秒自动刷新（当前显示：23:59:00）</p>' +
      '<table class="tbl"><tr><th>时间</th><th>点歌人</th><th>送给</th><th>曲目</th><th>备注</th></tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 4 ? ' class="small"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '<tr><td>23:59</td><td>系统</td><td>全体听众</td><td>（钟声转播）</td><td class="small">与临雾钟楼同步，直播延时 3—5 秒</td></tr>' +
      '</table>' +
      '<div class="notice">导播提醒：00:00 起切为《跨世纪点歌台》录音转播，点歌单转入下一张表。<br><b>' + A('/fm/order/20000101.asp', '前往 2000-01-01 点歌单 &gt;&gt;') + '</b></div>' +
      '<p class="small">' + A('/fm/', '返回音乐广播首页') + ' ｜ ' + A('/fm/hotline/', '点歌热线说明') + ' ｜ ' + A('/fm/player/', '▶ 打开在线回放机') + '</p>');
    return R.era('跨年夜点歌单（1999-12-31）——临雾音乐广播', R.hdr('fm'), body, R.FOOT.fm);
  };

  routes['/fm/order/20000101.asp'] = function () {
    var rows = [
      ['00:01', '零点', '小鱼', '明天会更好', '<span class="red">已读</span>｜导播记录：本时段无来电'],
      ['00:06', '匿名', '全体听众', '真心英雄', '热线'],
      ['00:15', '小美', '妈妈', '常回家看看', '重播（录音）'],
      ['00:31', '匿名', '网吧的兄弟们', '朋友', '热线，背景有键盘声'],
      ['00:48', '老罗', '高三的孩子们', '明天会更好', '热线']
    ];
    var body = pbody(
      '<h1 class="eh">《跨世纪点歌台》点歌单 · 2000-01-01</h1>' +
      '<div class="notice"><b>数据异常提示：</b>本表 00:01 行由系统自动写入，导播小周的值班记录本上该时段为空白。</div>' +
      '<table class="tbl"><tr><th>时间</th><th>点歌人</th><th>送给</th><th>曲目</th><th>备注</th></tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 4 ? ' class="small"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</table>' +
      '<p class="small">相关：' + A('/home/xuyuan/diary/', '许愿的直播台本') + ' ｜ ' + A('/fm/order/19991231.asp', '前一页：12-31 点歌单') + ' ｜ ' + A('/fm/', '返回音乐广播首页') + ' ｜ ' + A('/fm/player/', '▶ 打开在线回放机') + '</p>');
    return R.era('跨世纪点歌单（2000-01-01）——临雾音乐广播', R.hdr('fm'), body, R.FOOT.fm);
  };

  routes['/video/show.asp'] = function () {
    var id = Q.id || '00';
    if (id !== '00') {
      return R.era('红叶录像厅 · 碟片信息', R.hdr('video'), pbody('<h1 class="eh">碟号不存在</h1><div class="err">该碟片已下架或为测试碟，不能播放。</div><p>' + A('/video/shows/', '返回片单') + '</p>'), R.FOOT.video);
    }
    var body = pbody(
      '<h1 class="eh">红叶录像厅 · VCD 播放器（碟号 00）</h1>' +
      '<div style="background:#000;border:8px solid #222;padding:40px 10px;text-align:center;color:#ddd;font-family:\'Courier New\',monospace">' +
      '<div style="height:150px;display:flex;align-items:center;justify-content:center;font-size:22px;letter-spacing:4px;color:#fff">QICQ 404404</div>' +
      '<div style="margin-top:26px;font-size:12px;color:#888">00:00:01 / 00:00:01　　　碟号 00 · 00 章（测试画面）</div>' +
      '<div style="margin-top:10px;color:#555">▶ ‖ ■　　◀◀　▶▶　　[下一章 无效]</div>' +
      '</div>' +
      '<figure class="doc-scan"><img src="' + L('/assets/ui/photos/photo_vcd_00_test_disc_1999.jpg') + '" width="1200" height="900" alt="录像厅柜台碟盒中的 00 号测试碟实物，碟面蓝笔手写 00、测试勿放"><figcaption>柜台碟盒中的 00 号碟：空白 CD-R，碟面蓝笔手写“00”“测试勿放”</figcaption></figure>' +
      '<table class="tbl" style="margin-top:10px">' +
      '<tr><th style="width:120px">碟号</th><td>00（碟面蓝圆珠笔手写“00”）</td></tr>' +
      '<tr><th>读碟信息</th><td>无片名 · 仅 1 个章节（00 章） · 总时长 00:00:01</td></tr>' +
      '<tr><th>画面文字</th><td>QICQ 404404（白色，居中偏下）</td></tr>' +
      '<tr><th>备注</th><td>该碟为测试碟，不对外租借。按遥控器“下一章”无效，按“停止”可退出。</td></tr>' +
      '</table>' +
      '<div class="notice">老胖留：谁把这张碟放进机器的？我说了多少次别放。<br><span class="small">（系统备注：QICQ 为 OICQ 早期拼写。404404 是系统保留号。）</span></div>' +
      '<p class="small">' + A('/video/', '退出播放，返回录像厅') + ' ｜ ' + A('/qicq/search.asp', '去 OICQ 搜搜 404404') + '</p>');
    return R.era('播放：碟号 00——红叶录像厅', R.hdr('video'), body, R.FOOT.video);
  };

  routes['/daily/search.asp'] = function () {
    var qv = (Q.q || '').trim(), res = [];
    if (qv) {
      if (qv.indexOf('钟楼') !== -1 || qv.indexOf('钟声') !== -1) res = [['/daily/20000101/', '钟楼鸣钟迎千禧 市民称只听到十一声'], ['/daily/20000102/', '钟楼管理所：少响系授时切换跳秒，已修复']];
      else if (qv.indexOf('千年虫') !== -1) res = [['/daily/19991231/', '备电亮起来的一夜：我市千年虫应急切换准备就绪'], ['/daily/20000101/', '新世纪第一缕阳光照临雾']];
      else if (qv.indexOf('宝宝') !== -1) res = [['/daily/20000101/', '市妇幼保健院迎来 7 名“世纪宝宝”']];
      else if (qv.indexOf('寻呼') !== -1) res = [['/daily/20000101/', '临雾电信：跨年夜 126 寻呼量创新高']];
      else if (qv.indexOf('新世纪') !== -1 || qv.indexOf('网吧') !== -1) res = [['/daily/20000102/', '简讯：临雾 OICQ 临雾节点网页版即日起关停测试']];
    }
    var body = pbody(
      '<h1 class="eh">临雾日报电子版 · 往期检索</h1>' +
      '<form method="get" action="' + L('/daily/search.asp') + '"><input type="text" name="q" size="24" value="' + esc(qv) + '" placeholder="关键词"> <button class="btn btn-primary" type="submit">检索</button></form>' +
      (qv ? '<div class="path" style="border:1px solid #ddd;margin-top:8px">关键词 “<b>' + esc(qv) + '</b>” 共找到 ' + res.length + ' 条结果</div>' : '<p class="small">可检索 1999 年 12 月试刊的电子版。</p>') +
      res.map(function (x, i) { return '<div style="padding:6px 2px"><b>' + (i + 1) + '. ' + A(x[0], x[1]) + '</b></div>'; }).join('') +
      (qv && !res.length ? '<div class="notice">没有找到相关报道。</div>' : '') +
      '<p class="small" style="margin-top:10px">' + A('/daily/', '返回今日电子版') + '</p>');
    return R.era('检索结果——临雾日报电子版', R.hdr('daily'), body, R.FOOT.daily);
  };

  routes['/y2k/fault.asp'] = function () {
    var submitted = Q.unit || Q.desc;
    var inner;
    if (!submitted) {
      inner = '<h1 class="eh">千年虫应急故障报修</h1>' +
        '<div class="notice">当前报修队列：<b>0 条</b>　｜　受理：六楼机房值班机务员（235960）</div>' +
        '<form method="get" action="' + L('/y2k/fault.asp') + '">' +
        '<p>报修单位：<input type="text" name="unit" size="24" placeholder="填写单位名称"></p>' +
        '<p>故障描述：<input type="text" name="desc" size="52" placeholder="简述故障现象"></p>' +
        '<p><button class="btn btn-primary" type="submit">提交报修</button></p></form>' +
        '<p class="small">如遇占线，请直接拨打应急值班电话 1680060。</p>';
    } else {
      inner = '<h1 class="eh">故障报修回执</h1>' +
        '<div class="ok">故障单已提交。<br>工单号：<b>F-0060</b>　｜　报修单位：' + esc(Q.unit || '未填写') + '<br>提单时间：<b>1999-12-31 23:59:60</b>（系统时间异常）<br>受理人：<b>值班机务员 235960</b>　｜　状态：已认领，处理中</div>' +
        '<div class="notice">系统附注：本工单已排入值班机务员的待办队列，位于寻呼留言队列之后。<br>预计处理时间：—</div>' +
        '<p>' + A('/y2k/fault.asp', '再提一单') + ' ｜ ' + A('/y2k/', '返回专题首页') + '</p>';
    }
    return R.era('故障报修——千年虫应急专题', R.hdr('y2k'), pbody(inner), R.FOOT.y2k);
  };

  var GUEST = {
    zhidian: { title: '零点的工作间', color: '#1e88e5', entries: [
      ['小鱼', '1999-12-30 14:22', '明天跨年夜记得早点下班！我在钟楼等你，不来我就走了哦。'],
      ['老罗', '1999-12-29 20:10', '何冬，主页做得不错。工作别太拼，跨年夜注意休息。'],
      ['夜猫子', '1999-12-31 21:40', '何师傅，13号机今晚又自己亮了，你那边连上来了吗？'],
      ['匿名', '1999-12-31 23:58', '零点，明天值班别忘了。'],
      ['系统', '2000-01-01 00:01', '检测到 102458 于 1999-12-31 23:50:12 访问了您的留言本，留言未提交。']
    ] },
    xiaoyu: { title: '小鱼的糖果盒', color: '#e91e63', entries: [
      ['零点', '1999-12-31 18:30', '别等太久，风大。等我下了班就去。'],
      ['晓梅', '1999-12-30 19:02', '小鱼你好，我是 126 台 11 号，跨年夜值班不能去夜市了，新年快乐！'],
      ['匿名', '1999-12-29 11:20', '小鱼姐姐，钟表柜台那种夜光小方表还有货吗？'],
      ['老罗', '1999-12-28 09:15', '许曼同学，同学录第 60 页写完记得还给班长。']
    ] },
    yemaozi: { title: '夜猫子的窝', color: '#2e7d32', entries: [
      ['小磊', '1999-12-31 22:05', '阿强哥，今晚包夜给我留 11 号机，不要 13 号！'],
      ['零点', '1999-12-29 23:10', '阿强，13 号机晚上如果自己亮了，别拔线，那是我在测节点。'],
      ['妙妙', '1999-12-28 16:40', '网管，帮我申请个 QQ 号呗，叫小仙女。'],
      ['夜猫子', '2000-01-01 02:20', '自己给自己留一条：13 号机还回去了。别再问了。']
    ] },
    xiaomei: { title: '晓梅的小屋', color: '#8e24aa', entries: [
      ['周丽', '1999-12-31 17:00', '晓梅，今晚我买夜宵，你想吃什么？'],
      ['小鱼', '1999-12-30 21:05', '晓梅姐姐，谢谢你教我呼 126，我跨年夜想给一个人留言。'],
      ['匿名', '1999-12-29 10:30', '11 号坐席的声音最好听！'],
      ['老罗', '1999-12-28 19:40', '小林，上次问的寻呼代码表我贴到微机室了，谢谢。']
    ] },
    laoluo: { title: '老罗的微机室', color: '#1565c0', entries: [
      ['王磊', '1999-12-30 16:22', '罗老师，AUTOEXEC 里的 235960 千万别删啊，不然我们晚上传作业就传不上去了。'],
      ['何冬', '1999-12-29 22:31', '罗老师，红旗小学那间电脑兴趣班的桌子我还记得。今晚值班，明天去看您。'],
      ['许曼', '1999-12-28 12:10', '罗老师，何冬说您教过他数学，还让他在兴趣班蹭了两年电脑，他到现在打字还只会用两个指头。'],
      ['匿名', '1999-12-27 08:50', '老师好，请问微机室寒假开放吗？']
    ] },
    xuyuan: { title: '许愿的音乐盒', color: '#d81b60', entries: [
      ['听众小刘', '1999-12-31 22:12', '许愿姐，今晚点一首《谢谢你的爱1999》送给我班长！'],
      ['临雾一中 阿峰', '1999-12-30 20:05', '每晚都在听《音乐不打烊》，宿舍熄灯后偷偷用随身听。'],
      ['匿名', '1999-12-29 23:59', '请问零点钟声真的会直播吗？'],
      ['小周', '1999-12-31 17:30', '许愿，明晚跨年特别版的台本我放你桌上了。']
    ] },
    laopang: { title: '老胖的录像厅', color: '#8d6e63', entries: [
      ['常客老李', '1999-12-31 16:05', '老胖，今晚通宵场还有座没？'],
      ['匿名', '1999-12-30 20:44', '老板，那盘 00 号碟别放，上次我租回去看，开头黑屏写着 QICQ 404404，吓死我了。'],
      ['老胖', '1999-12-30 21:00', '楼上：再乱租出去我压金不退。'],
      ['街坊王大妈', '1999-12-28 10:10', '小胖，今晚通宵场别放太吵的枪战片啊。']
    ] },
    laomao: { title: '老猫的茶座', color: '#37474f', entries: [
      ['夜猫子', '1999-12-29 02:14', '版主，第 11 则到底是什么？我睡不着。'],
      ['老猫', '1999-12-29 08:30', '没有第 11 则。'],
      ['小鱼', '1999-12-30 13:50', '猫叔，十则里第 7 则“同学录第 60 页”是真的吗？我们班同学录刚好 60 页。'],
      ['老猫', '1999-12-30 14:02', '小鱼：别翻。'],
      ['系统', '2000-01-01 00:01', '版主 老猫 修改了置顶帖。草稿箱 1 条内容被删除。']
    ] }
  };

  function guestbook(u) {
    var g = GUEST[u], user = R.nick();
    if (Q.msg) {
      g = { title: g.title, color: g.color, entries: g.entries.concat([[esc(user), '1999-12-31 23:59:60', esc(Q.msg)]]) };
    }
    var entries = g.entries.map(function (e) {
      return '<div class="gb-entry"><b>' + esc(e[0]) + '</b> <span class="small">' + e[1] + '</span><br>' + e[2] + '</div>';
    }).join('');
    var body = '<div style="background:#fff7fd;border:2px solid ' + g.color + ';padding:10px 14px">' +
      '<div style="font-size:18px;font-weight:bold;color:' + g.color + '">' + g.title + ' · 留言本</div>' +
      '<p class="small">［' + A('/home/' + u + '/', '返回主页') + '］［' + A('/home/' + u + '/' + (u === 'zhidian' ? 'photo/' : 'diary/'), u === 'zhidian' ? '我的相册' : '我的日记') + '］［' + A('/home/', '主页基地') + '］</p>' +
      '<div style="background:#fff;border:1px solid #ddd;padding:8px;margin:8px 0">' + entries + '</div>' +
      '<form method="get" action="' + L('/home/' + u + '/guestbook.asp') + '">' +
      '留言内容：<input type="text" name="msg" size="46" maxlength="80" placeholder="说点什么……"> <button class="btn" type="submit">提交留言</button>' +
      '</form>';
    if (Q.msg) {
      body += '<div class="ok" style="margin-top:8px">您的留言已提交，正在等待版主审核。<br><span class="small">审核提示：版主上次在线时间 1999-12-31 23:59:60。留言已排入队列，预计审核时间：—</span></div>';
    }
    body += '<p class="small" style="margin-top:8px">留言本服务由「临雾信息港·个人主页基地」提供。请勿发布广告及不实信息。</p></div>';
    return R.homeShell(u, 'guestbook.asp', g.title, g.color, body);
  }
  Object.keys(GUEST).forEach(function (u) {
    routes['/home/' + u + '/guestbook.asp'] = function () { return guestbook(u); };
  });
  if (window.__LW_CHUNK_READY__) { var _cb = window.__LW_CHUNK_READY__; _cb(); }
})();
