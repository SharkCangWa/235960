(function () {
  var R = window.LWR, routes = R.routes;
  var L = R.L, esc = R.esc, Q = R.Q, A = R.A;
  var HASH = { time: '67631a95', name: '52d5272e', msg: '711b2619', timeline: 'df56136b' };

  function doneCount(f) { f = f || {}; return (f.chk_time ? 1 : 0) + (f.chk_name ? 1 : 0) + (f.chk_msg ? 1 : 0); }
  function checklistInfo(st) {
    st = st || {};
    var f = st.flags || {};
    var done = doneCount(f);
    var notes = [];
    if (f.findpwd) notes.push('23:59:41　密保答案核对无误（1213）。——系统自动');
    if (f.pager_view) notes.push('23:59:47　寻呼留言 1213 与待发队列内容一致。');
    if (f.dial) notes.push('23:59:49　169 拨号日志：远程主机时间 23:59:60。');
    if (f.listen_song) notes.push('23:59:52　试听带《送小鱼》已回放。带尾有 0.3 秒空白，不是损坏。');
    if (f.addfriend) notes.push('23:59:55　好友验证通过：值班机房 6 楼。');
    if (done === 3) notes.push('（系统批注 S）第 60 条不用核。60 号槽位不在工单里，在 /system 的 1999/1231 下面。时间会自己走到你那一格。');
    return { done: done, notes: notes };
  }
  function goalInfo(st) {
    st = st || {};
    var f = st.flags || {}, vis = st.visited || [], done = doneCount(f);
    var seenMirror = false;
    for (var i = 0; i < vis.length; i++) {
      if (vis[i].indexOf('/www/') === 0 || vis[i].indexOf('/y2k/') === 0 || vis[i].indexOf('/qicq/') === 0 || vis[i].indexOf('/pager/') === 0 || vis[i].indexOf('/zl/') === 0) { seenMirror = true; break; }
    }
    if (!st.nick) return { text: '先完成夜班登记', href: '/join/', cta: '前往志愿者入口' };
    if (!seenMirror) return { text: '打开 1999 年镜像入口', href: '/www/', cta: '打开镜像入口' };
    if (done < 3) return { text: '回工单 T-0060 核对本班记录（已核对 ' + done + ' / 3）', href: '/workorder/t-0060.asp', cta: '返回工单' };
    if (!f.review_ok) return { text: '查看工单系统批注，整理校对卷宗', href: '/workorder/t-0060.asp', cta: '查看工单' };
    return { text: '复核已签收；按个人判断处理镜像异常', href: '/workorder/t-0060.asp', cta: '返回工单' };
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
  function mailUnread(st) { var f = (st && st.flags) || {}; return f.mail_read ? 0 : 1; }
  function backLinks() {
    return '<p style="margin-top:14px">' + A('/workorder/', '返回夜班校对台') + '　｜　' + A('/workorder/t-0060.asp', '工单 T-0060') + '　｜　' + A('/workorder/evidence.asp', '校对卷宗') + '　｜　' + A('/progress.asp', '值班记录') + '</p>';
  }

  routes['/workorder/'] = function () {
    var st = R.state(), f = st.flags || {}, done = doneCount(f), gi = goalInfo(st), unread = mailUnread(st);
    var uname = st.nick ? esc(st.nick) : '尚未登记';
    var labels = seenLabels(st);
    var reviewState = done < 3 ? ('未开放（关键记录 ' + done + ' / 3）') : (f.review_ok ? '已签收' : '待提交');
    var body = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">夜班</span><span class="tag">内测校对</span>
  <h1>夜班校对台</h1>
  <p class="msmall">值班校对员：<b>${uname}</b>　｜　班次：23:58—00:05　｜　工单状态：${done === 3 ? '已核对' : '待校对'}</p>
  <div class="mnote" data-goal-box><b>本班下一步：</b><span data-goal-text>${esc(gi.text)}</span>　<a class="mbtn" style="padding:4px 12px;font-size:13px" href="${L(gi.href)}">${gi.cta}</a></div>
  <div class="mmetrics">
    <div><b>${done} / 3</b><span>已核对条目</span></div>
    <div><b>${labels.length}</b><span>已打开档案</span></div>
    <div><b>${unread} 封</b><span>未读站内信</span></div>
    <div><b>${esc(reviewState)}</b><span>卷宗复核</span></div>
  </div>
  <table class="mtable">
    <tr><th>模块</th><th>当前状态</th><th style="width:120px">操作</th></tr>
    <tr><td>工单 T-0060</td><td>${done === 3 ? '三项已核对' : '待核对 ' + (3 - done) + ' 项'}</td><td><a href="${L('/workorder/t-0060.asp')}">打开工单</a></td></tr>
    <tr><td>校对卷宗</td><td>${done === 3 ? '三项客观记录已归档' : '已写入 ' + done + ' / 3 条'}</td><td><a href="${L('/workorder/evidence.asp')}">查看卷宗</a></td></tr>
    <tr><td>卷宗时序复核</td><td>${esc(reviewState)}</td><td><a href="${L('/workorder/timeline.asp')}">进入复核</a></td></tr>
    <tr><td>志愿者站内信</td><td>${unread ? '有 1 封新通知' : '没有未读通知'}</td><td><a href="${L('/mailbox.asp')}">查看站内信</a></td></tr>
    <tr><td>值班记录</td><td>已打开 ${labels.length} 条档案记录</td><td><a href="${L('/progress.asp')}">查看记录</a></td></tr>
    ${seenLabels(st).length ? '<tr><td>最近打开</td><td colspan="2" class="msmall">' + labels.slice(0, 3).map(function (x) { return esc(x); }).join('　｜　') + '</td></tr>' : ''}
  </table>
  <p style="margin-top:14px"><a class="mbtn" href="${L('/www/')}">打开镜像入口（临雾信息港 1999）</a>　<a class="mbtn ghost" href="${L('/workorder/t-0060.asp')}">返回工单 T-0060</a></p>
  <p class="msmall">说明：打开档案只计查阅，不计入核对完成数；完成工单核对后，客观记录才会写入校对卷宗。</p>
</div>`;
    return R.modern('夜班校对台 · 临雾千禧记忆数字馆', '/workorder/', body);
  };

  routes['/workorder/t-0060.asp'] = function () {
    var st = R.state();
    var ci = checklistInfo(st);
    var f = st.flags || {};
    var items = [
      ['time', '时间戳异常：钟楼只响 11 下', f.chk_time],
      ['name', '值班名单异常：夜班值班机务员', f.chk_name],
      ['msg', '待发留言异常：一条未确认的待发留言', f.chk_msg]
    ];
    var body = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">状态：${ci.done === 3 ? '已核对' : '待校对'}</span><span class="tag">夜班</span>
  <h1>工单 T-0060 · 千年镜像夜班校对</h1>
  <table class="mtable">
    <tr><th style="width:130px">发单单位</th><td>临雾千禧记忆数字馆筹备组</td></tr>
    <tr><th>发单时间</th><td>2026-12-27 23:58</td></tr>
    <tr><th>校对员</th><td>${esc(R.nick())}（夜班）</td></tr>
    <tr><th>镜像入口</th><td>临雾信息港（1999-12-31 23:58 快照）</td></tr>
  </table>
  <h2>本班待校清单（${ci.done} / 3）</h2>
  <table class="mtable">
    <tr><th>核对项</th><th style="width:96px">状态</th><th style="width:96px">操作</th></tr>
    ${items.map(function (it) { return '<tr><td>' + it[1] + '</td><td>' + (it[2] ? '<span class="verify-ok">✓ 已核对</span>' : '<span class="msmall">待核对</span>') + '</td><td>' + (it[2] ? '<span class="msmall">已归档</span>' : '<a href="' + L('/workorder/check.asp?item=' + it[0]) + '">去核对</a>') + '</td></tr>'; }).join('')}
  </table>
  <h2>校对目标</h2>
  <p>请从镜像入口进入 1999 年 12 月 31 日晚的临雾本地网页快照，核对以下四类记录是否与纸质档案一致；其中发现异常的三项，在本工单登记：</p>
  <ol>
    <li>临雾信息港当晚发布的两条本地新闻与“千年虫应急演练”公告</li>
    <li>临雾 OICQ 临雾节点：夜班值班账户的最后登录时间与状态</li>
    <li>126 寻呼台 23:58—00:05 的留言记录</li>
    <li>临雾钟楼零点报时记录</li>
  </ol>
  ${ci.notes.length ? '<h2>系统批注</h2><div class="mnote">' + ci.notes.map(function (n) { return '<div>' + esc(n) + '</div>'; }).join('') + '</div>' : ''}
  <div class="mnote">校对期间镜像页面为只读。若在镜像中遇到仍显示“在线”的老账户，<b>不要回复</b>。校对完成后可回到本馆填写进度；是否处理镜像内的“异常时间戳”，由您自行判断。</div>
  <p style="margin-top:14px"><a class="mbtn" href="${L('/www/')}">打开镜像入口（临雾信息港 1999）</a>　<a class="mbtn ghost" href="${L('/workorder/check.asp')}">校对核验</a>　<a class="mbtn ghost" href="${L('/workorder/evidence.asp')}">校对卷宗</a>　<a class="mbtn ghost" href="${L('/workorder/')}">返回校对台</a></p>
  <p class="msmall">技术支持：临雾市档案馆信息科 · 内测期间仅开放此一条工单。</p>
</div>`;
    return R.modern('工单 T-0060 · 临雾千禧记忆数字馆', '/workorder/', body);
  };

  routes['/workorder/check.asp'] = function () {
    var defs = {
      time: { key: 'chk_time', name: '时间戳异常', q: '1999-12-31 23:59:59 之后，钟楼授时记录缺了哪一秒？请填写对应的钟楼维修单编号（格式 ZL-0000）。', mode: 'alnum', salt: 'lw-time', hash: HASH.time, draft: 'check_time' },
      name: { key: 'chk_name', name: '值班名单异常', q: '1999-12-31 夜班值班机务员，他的 OICQ 号码是多少？', mode: 'digits', salt: 'lw-name', hash: HASH.name, draft: 'check_name' },
      msg: { key: 'chk_msg', name: '待发留言异常', q: '23:58:04 由 201 卡拨入 126 台、23:59:30 进入待发队列的留言，寻呼代码是多少？', mode: 'digits', salt: 'lw-msg', hash: HASH.msg, draft: 'check_msg' }
    };
    var id = (Q.item || '').trim(), def = defs[id];
    var f = R.state().flags || {};
    var ci = checklistInfo(R.state());
    var inner = '<div class="mcard" style="border-top:4px solid #7a2e1d"><span class="tag">工单 T-0060</span><span class="tag">校对核验</span><h1>校对核验 · 本班待校清单（' + ci.done + ' / 3）</h1>';
    if (def) {
      var okNow = !!f[def.key];
      inner += '<div data-check-msg class="' + (Q.checked === '1' && okNow ? 'ok' : 'err') + '" style="' + (Q.checked === '1' && okNow ? '' : 'display:none') + '">' + (Q.checked === '1' && okNow ? '核对无误：已登记为「' + def.name + '」的校对记录。' : '') + '</div>';
      inner += '<h2>' + def.name + '</h2><p>' + def.q + '</p>';
      if (okNow) {
        inner += '<div class="ok">✓ 本项已核对通过。</div><p class="msmall">查看已写入的客观记录：<a href="' + L('/workorder/evidence.asp') + '">校对卷宗</a></p>';
      } else {
        inner += '<form method="get" action="' + L('/workorder/check.asp') + '" class="mnote" data-check-form data-item="' + id + '" data-key="' + def.key + '" data-mode="' + def.mode + '" data-salt="' + def.salt + '" data-hash="' + def.hash + '" data-draft="' + def.draft + '" data-next="' + L('/workorder/check.asp?item=' + id + '&checked=1') + '"><input type="hidden" name="item" value="' + id + '">填入证据：<input class="m" id="checkAns" maxlength="24" placeholder="在此填写" autocomplete="off" data-check-input> <button class="mbtn" type="submit" style="padding:6px 16px;font-size:14px">提交核对</button></form>';
      }
      inner += '<p style="margin-top:12px"><a class="mbtn" href="' + L('/workorder/t-0060.asp') + '">返回工单 T-0060</a>　<a class="mbtn ghost" href="' + L('/workorder/') + '">返回校对台</a></p>';
    } else {
      inner += '<p class="msmall">三项全部核对通过后，系统会把最后一条批注写进工单。</p><table class="mtable"><tr><th>核对项</th><th>问题</th><th style="width:96px">状态</th><th style="width:96px">操作</th></tr>';
      ['time', 'name', 'msg'].forEach(function (k) {
        var d = defs[k], done = !!f[d.key];
        inner += '<tr><td>' + d.name + '</td><td>' + d.q + '</td><td>' + (done ? '<span class="verify-ok">✓ 已核对</span>' : '<span class="msmall">待核对</span>') + '</td><td>' + (done ? '—' : '<a href="' + L('/workorder/check.asp?item=' + k) + '">去核对</a>') + '</td></tr>';
      });
      inner += '</table><p style="margin-top:12px"><a class="mbtn" href="' + L('/workorder/t-0060.asp') + '">返回工单 T-0060</a>　<a class="mbtn ghost" href="' + L('/workorder/') + '">返回校对台</a></p>';
    }
    if (ci.done === 3) inner += '<div class="mnote">三项核对完成。系统批注已写入工单 T-0060，请回到工单查看。</div>';
    inner += '</div>';
    return R.modern('校对核验 · 工单 T-0060', '/workorder/', inner);
  };

  routes['/progress.asp'] = function () {
    var st = R.state(), f = st.flags || {}, done = doneCount(f), labels = seenLabels(st), gi = goalInfo(st);
    var checks = [
      ['时间戳异常（钟楼维修单编号）', f.chk_time],
      ['值班名单异常（夜班值班机务员 OICQ）', f.chk_name],
      ['待发留言异常（寻呼代码）', f.chk_msg]
    ];
    var body = `
<div class="mcard">
  <h1>值班记录</h1>
  <p class="msmall">本页只记录您在当前浏览器中的查阅与核对情况；清除浏览器数据或更换设备后将无法恢复。</p>
  <div class="mnote" data-goal-box><b>本班下一步：</b><span data-goal-text>${esc(gi.text)}</span>　<a class="mbtn" style="padding:4px 12px;font-size:13px" href="${L(gi.href)}">${gi.cta}</a></div>
  <h2>已核对条目（${done} / 3）</h2>
  <table class="mtable">
    <tr><th>核对项</th><th style="width:120px">状态</th></tr>
    ${checks.map(function (c) { return '<tr><td>' + c[0] + '</td><td>' + (c[1] ? '<span class="verify-ok">✓ 已核对</span>' : '<span class="msmall">待核对</span>') + '</td></tr>'; }).join('')}
  </table>
  <h2>已打开档案（${labels.length} 条）</h2>
  ${labels.length ? '<ul class="mlist">' + labels.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="msmall">尚未打开任何镜像档案。打开档案只计查阅，不计入核对完成度。</p>'}
  <h2>下一步</h2>
  <p>${A('/workorder/', '返回夜班校对台')}　｜　${A('/workorder/t-0060.asp', '返回工单 T-0060')}　｜　${A('/workorder/evidence.asp', '查看校对卷宗')}　｜　${A('/mailbox.asp', '查看站内信')}</p>
  <div class="mnote">
    <b>重新登记本次值班</b><br>
    如需更换值班员或重新开始本班校对，可重新登记。本次夜班校对记录、工单批注、卷宗、复核回执与站内信已读状态将清除，且不可恢复。
    <p style="margin-top:8px"><button class="mbtn ghost" type="button" data-lw-reset data-lw-reset-to="join/">重新登记本次值班</button></p>
  </div>
</div>`;
    return R.modern('值班记录 · 临雾千禧记忆数字馆', '/workorder/', body);
  };

  routes['/mailbox.asp'] = function () {
    var st = R.state(), unread = mailUnread(st);
    var ci = checklistInfo(st);
    var notesMail = ci.notes.length ? '<div class="mail" style="border-left:4px solid #7a2e1d"><b>【系统】校对批注抄送</b> <span class="msmall">— 工单 T-0060 自动记录</span><div style="margin-top:8px">' + ci.notes.map(function (n) { return esc(n); }).join('<br>') + '</div></div>' : '';
    var body = `
<div class="mcard" data-mailbox-page data-mail-unread-box>
  <h1>志愿者站内信</h1>
  <p class="msmall">收件人：夜班校对 ${esc(R.nick())} ｜ <span data-mail-unread>未读 ${unread} 封</span></p>
  <div class="mail" style="border-left:4px solid #7a2e1d">
    <b data-unread-mail>${unread ? '【未读】' : '【已读】'}</b><b>给今晚的夜班校对</b> <span class="msmall">— 罗建国　2026-12-27 23:40</span>
    <p style="margin-top:8px">同学你好：</p>
    <p>我是临雾二中退休的计算机老师罗建国。听说今晚值零点班的是你。那个“千年镜像”我去年被馆里请去看过，里面有我学生何冬的东西，也有我的。我年纪大了，不想再看一遍。</p>
    <p>只提醒你一句：<b>不管你在里面看见谁，别回他。</b>尤其是那个到半夜还亮着的号。他要是跟你说话，你就当没看见，把页面关掉。</p>
    <p>还有，别乱点绿色的“确认”。那不是给校对员点的。</p>
    <p class="msmall">—— 罗建国（QQ：198060，老罗）</p>
  </div>
  <div class="mail">
    <b>【已读】藏品 T-0060 镜像上线通知</b> <span class="msmall">— 数字馆筹备组　2026-12-26 18:00</span>
    <p style="margin-top:8px">藏品 T-0060《临雾电信备份软盘 99.12.31》已完成镜像修复，内测期间对夜班校对开放。镜像时钟取自备份盘引导扇区残留值，请勿截图外传。</p>
  </div>
  ${notesMail}
  <p style="margin-top:12px">${A('/workorder/', '返回夜班校对台')}　｜　${A('/workorder/t-0060.asp', '返回工单 T-0060')}　｜　${A('/progress.asp', '值班记录')}</p>
</div>`;
    return R.modern('志愿者站内信 · 临雾千禧记忆数字馆', '/workorder/', body);
  };

  routes['/workorder/evidence.asp'] = function () {
    var st = R.state(), f = st.flags || {}, done = doneCount(f);
    var defs = [
      { key: 'chk_time', no: '01', name: '时间戳异常', check: 'time', fact: '钟楼维修单 ZL-0060：1999-12-31 23:59:59 之后，授时记录缺少 1 秒；钟控器按整点报时，零点实际只响 11 下。', src: [['钟楼管理所维修单 ZL-0060', '/zl/wx/zl-0060/']] },
      { key: 'chk_name', no: '02', name: '值班名单异常', check: 'name', fact: '临雾 OICQ 夜班值班账户 235960：最后登录时间显示为 1999-12-31 23:59:60，状态为“值班中 · 永久在线”。', src: [['OICQ 公开资料卡', '/qicq/cgi-bin/user_info?uin=235960'], ['零点的工作间', '/home/zhidian/']] },
      { key: 'chk_msg', no: '03', name: '待发留言异常', check: 'msg', fact: '126 寻呼台 11 号坐席记录：201 卡（尾号 0413）于 23:58:04 拨入，寻呼代码 1213；23:59:30 寻呼 1213 与 OICQ 待发留言进入队列。', src: [['寻呼留言收藏馆', '/pager/memory/'], ['寻呼查询 1213', '/pager/query.asp?code=1213']] }
    ];
    var body = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">校对卷宗</span>
  <h1>校对卷宗</h1>
  <p class="msmall">这里只保存已核对通过的客观记录，每条记录注明来源，可回看原页。打开档案只计查阅，不计入卷宗。</p>
  <p>已写入记录：<b>${done} / 3</b></p>
  ${defs.map(function (d) {
    if (f[d.key]) {
      return '<div class="ledger-item"><b>✓ 记录 ' + d.no + '　' + d.name + '</b><p>' + d.fact + '</p><p class="msmall">来源：' + d.src.map(function (s) { return A(s[1], s[0]); }).join('　｜　') + '</p></div>';
    }
    return '<div class="ledger-item pending"><b>待核对</b>　<span>' + d.name + '</span> <a href="' + L('/workorder/check.asp?item=' + d.check) + '">去核对</a></div>';
  }).join('')}
  <div class="mnote">卷宗记录与最终判断分开保存；是否处理镜像内的异常时间戳，仍由您自行判断。</div>
  <p style="margin-top:12px"><a class="mbtn" href="${L('/workorder/timeline.asp')}">整理卷宗时序</a>　<a class="mbtn ghost" href="${L('/workorder/')}">返回夜班校对台</a>　<a class="mbtn ghost" href="${L('/progress.asp')}">值班记录</a></p>
</div>`;
    return R.modern('校对卷宗 · 工单 T-0060', '/workorder/', body);
  };

  routes['/workorder/timeline.asp'] = function () {
    var st = R.state(), f = st.flags || {}, done = doneCount(f);
    if (done < 3) {
      var sealedBody = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">卷宗时序复核</span>
  <h1>卷宗时序复核</h1>
  <div class="mnote">本卷宗尚未开放。</div>
  <p>已具备关键记录：<b>${done} / 3</b>。完成工单 T-0060 的三项核对后，本页才会列出待整理的卷宗摘录。</p>
  ${backLinks()}
</div>`;
      return R.modern('卷宗时序复核 · 工单 T-0060', '/workorder/', sealedBody);
    }
    if (f.review_ok) {
      var okBody = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">卷宗时序复核</span>
  <h1>卷宗时序复核</h1>
  <div class="ok">本卷宗已完成时序复核，复核签收单编号：<b>R-0060-01</b>。</div>
  <p style="margin-top:12px"><a class="mbtn" href="${L('/workorder/receipt.asp?no=R-0060-01')}">查看复核签收单</a>　<a class="mbtn ghost" href="${L('/workorder/t-0060.asp')}">返回工单 T-0060</a>　<a class="mbtn ghost" href="${L('/workorder/')}">返回校对台</a></p>
</div>`;
      return R.modern('卷宗时序复核 · 工单 T-0060', '/workorder/', okBody);
    }
    var cards = {
      a: '23:58:04　201 卡（尾号 0413）拨入 126 人工台，由 11 号坐席受理。',
      b: '201 卡通话 59 秒后挂机，卡内仅余 0.01 元。',
      c: '23:59:30　寻呼 1213 与 OICQ 留言 Q-2000-0001 同时进入待发队列。',
      d: '23:59:59　钟楼授时记录缺了 1 秒，维修单 ZL-0060 记为 23:59:60。',
      e: '00:00:00　钟控器按整点报时，钟楼实际只响 11 下。'
    };
    var seq = ['c', 'a', 'e', 'd', 'b'];
    var body = `
<div class="mcard" style="border-top:4px solid #7a2e1d">
  <span class="tag">工单 T-0060</span><span class="tag">卷宗时序复核</span>
  <h1>卷宗时序复核</h1>
  <p>请把下列 5 条卷宗摘录按事情发生的先后顺序排列（可用“上移 / 下移”，电脑和手机均可操作）。排列结果会保存在当前浏览器，刷新后可继续。</p>
  <p class="msmall">提示：事项的时间差可以由记录中的时间与通话时长核对。</p>
  <div data-sortable data-salt="lw-timeline" data-hash="${HASH.timeline}" data-draft="timeline" data-next="${L('/workorder/receipt.asp?no=R-0060-01')}" data-success-key="review_ok">
    <ol class="sortlist">
      ${seq.map(function (id) { return '<li class="sortcard" data-card="' + id + '"><div class="sorttxt">' + cards[id] + '</div><div class="sortbtns"><button type="button" class="mbtn ghost" data-move="up" aria-label="上移这一条">上移</button> <button type="button" class="mbtn ghost" data-move="down" aria-label="下移这一条">下移</button></div></li>'; }).join('')}
    </ol>
  </div>
  <div class="err" data-sort-msg style="display:none"></div>
  <p style="margin-top:12px"><button type="button" class="mbtn" data-sort-submit>提交时序复核</button>　<a class="mbtn ghost" href="${L('/workorder/evidence.asp')}">返回校对卷宗</a>　<a class="mbtn ghost" href="${L('/workorder/')}">返回校对台</a></p>
  <p class="msmall">提交错误不会清除已核对记录，只会提示顺序与现有档案不符；本复核为可选补充，不影响原始镜像与归档回执。</p>
</div>`;
    return R.modern('卷宗时序复核 · 工单 T-0060', '/workorder/', body);
  };

  routes['/workorder/receipt.asp'] = function () {
    var f = R.state().flags || {};
    var no = (Q.no || '').trim();
    if (!f.review_ok || no !== 'R-0060-01') {
      return R.modern('复核签收单 · 临雾千禧记忆数字馆', '/workorder/',
        '<div class="mcard"><h1>复核签收单</h1><div class="err">暂未找到该复核签收记录。</div><p><a class="mbtn" href="' + L('/workorder/') + '">返回夜班校对台</a></p></div>');
    }
    var body = `
<div class="mcard" style="border-top:4px solid #2d6a4f">
  <span class="tag">工单 T-0060</span><span class="tag">已签收</span>
  <h1>卷宗时序复核签收单</h1>
  <table class="mtable">
    <tr><th style="width:130px">回执编号</th><td><b>R-0060-01</b></td></tr>
    <tr><th>发单单位</th><td>临雾千禧记忆数字馆筹备组</td></tr>
    <tr><th>复核校对员</th><td>${esc(R.nick())}（夜班）</td></tr>
    <tr><th>核对内容</th><td>工单 T-0060 卷宗 5 条摘录时序整理</td></tr>
    <tr><th>状态</th><td class="verify-ok">已签收</td></tr>
  </table>
  <div class="mnote">本签收单仅记录本次卷宗整理结果，不改变原始镜像记录，也不替代镜像内“归档回执”的确认流程。</div>
  <p style="margin-top:12px"><a class="mbtn" href="${L('/workorder/t-0060.asp')}">返回工单 T-0060</a>　<a class="mbtn ghost" href="${L('/workorder/')}">返回校对台</a>　<a class="mbtn ghost" href="${L('/progress.asp')}">值班记录</a></p>
</div>`;
    return R.modern('卷宗时序复核签收单 · 工单 T-0060', '/workorder/', body);
  };
  if (window.__LW_CHUNK_READY__) { var _cb = window.__LW_CHUNK_READY__; _cb(); }
})();
