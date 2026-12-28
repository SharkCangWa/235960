(function () {
  var R = window.LWR, routes = R.routes;
  var L = R.L, esc = R.esc, Q = R.Q, A = R.A;
  function phase() { return R.phase(); }
  function fixed() { return phase() === 'fixed'; }
  function read() { return phase() === 'read'; }
  function readFirst() { return !!(R.wasRead && R.wasRead()); }
  function sysLink(u, t) { return '<a href="' + L(u) + '">' + t + '</a>'; }

  var USERS = {
    '235960': { uin: '235960', nick: '零点', real: '何冬', status: 'online', last: '1999-12-31 23:59:60', home: '/home/zhidian/' },
    '102458': { uin: '102458', nick: '小鱼', real: '许曼', status: 'offline', last: '1999-12-31 23:50:12', home: '/home/xiaoyu/' },
    '330013': { uin: '330013', nick: '夜猫子', real: '陈志强', status: 'offline', last: '2000-01-01 02:10:44', home: '/home/yemaozi/' },
    '126011': { uin: '126011', nick: '晓梅', real: '林晓梅', status: 'offline', last: '2000-01-01 00:40:02', home: '/home/xiaomei/' },
    '198060': { uin: '198060', nick: '老罗', real: '罗建国', status: 'offline', last: '2000-01-01 00:30:11', home: '/home/laoluo/' },
    '520131': { uin: '520131', nick: '许愿', real: '许愿', status: 'offline', last: '2000-01-01 01:20:00', home: '/home/xuyuan/' },
    '404401': { uin: '404401', nick: '老胖', real: '老胖', status: 'offline', last: '2000-01-02 10:00:00', home: '/home/laopang/' },
    '102000': { uin: '102000', nick: '老猫', real: '老猫', status: 'offline', last: '2000-01-01 00:01:00', home: '/home/laomao/' }
  };

  routes['/qicq/conn.asp'] = function () {
    var conn = fixed() ? '已归档（只读锁定）' : (read() ? '已连接（只读，值班结束）' : '已连接（只读）');
    var srv = fixed() ? '2000-01-01 00:00:00（归档完成，写操作锁定）' : (read() ? '2000-01-01 00:01:00（值班结束）' : '1999-12-31 23:59:60（闰秒边界，写操作已锁定）');
    return R.sys('OICQ 数据库连接测试', '<h1>OICQ Database Connection</h1>' +
      '<p class="dim">临雾 OICQ 临雾节点 · 网页版后台连接测试页（请勿公开）</p>' +
      '<table><tr><th>DSN</th><td>linwu_qicq</td></tr><tr><th>驱动</th><td>Microsoft Access Driver (*.mdb)</td></tr>' +
      '<tr><th>数据源</th><td>C:\\data\\linwu.mdb</td></tr><tr><th>连接状态</th><td style="color:#66ff99">' + conn + '</td></tr>' +
      '<tr><th>数据表</th><td>users（用户表） · outbox（待发队列） · pager_queue（寻呼队列） · chat_log（聊天存档）</td></tr>' +
      '<tr><th>服务器时间</th><td style="color:#ffcc66">' + srv + '</td></tr></table>' +
      '<p>' + sysLink('/data/linwu.mdb/', '查看 /data/linwu.mdb/ 目录') + '　' + sysLink('/data/linwu.mdb/user.asp', 'users 表') + '　' + sysLink('/data/linwu.mdb/queue.asp', 'outbox 队列') + '</p>' +
      '<p class="dim">Warning: 该页面不在 robots.txt 屏蔽范围内，任何知道地址的人都可以打开。建议值班结束后删除。</p>');
  };

  routes['/data/linwu.mdb/user.asp'] = function () {
    var rows = Object.keys(USERS).map(function (k) {
      var u = USERS[k], real = u.real, status = u.status, last = u.last;
      if (k === '235960') {
        if (fixed()) { real = '某机务员'; status = 'canceled'; last = readFirst() ? '2000-01-01 00:01:00' : '1999-12-31 23:59:59'; }
        else if (read()) { status = 'offline（值班结束）'; last = '2000-01-01 00:01:00'; }
      }
      return '<tr><td>' + u.uin + '</td><td>' + u.nick + '</td><td>' + real + '</td><td>' + status + '</td><td>' + last + '</td><td>' + u.home + '</td></tr>';
    }).join('');
    var noteFixed = readFirst()
      ? '备注：uin=235960 已于归档中标记为注销（回执 ARC-2026-0060），最后登录保留为 2000-01-01 00:01:00；其余异常记录已归并清理。'
      : '备注：uin=235960 已于归档中标记为注销并归并清理（回执 ARC-2026-0060），所有记录不再显示异常时间戳。';
    if (read()) noteFixed = '备注：uin=235960 的 outbox 已由值班机务员本人确认收件（2000-01-01 00:01:00），状态更新为离线（值班结束）。';
    if (phase() === 'pre') noteFixed = '备注：uin=235960 的 last_login 字段被写保护，SQL 执行 DELETE/UPDATE 均返回 0 行受影响。';
    var note = fixed()
      ? noteFixed
      : (read()
        ? '备注：uin=235960 的 outbox 已由值班机务员本人确认收件（2000-01-01 00:01:00），状态更新为离线（值班结束）。'
        : '备注：uin=235960 的 last_login 字段被写保护，SQL 执行 DELETE/UPDATE 均返回 0 行受影响。');
    return R.sys('linwu.mdb · users 表', '<h1>users 表 · 临雾 OICQ 用户</h1>' +
      '<p class="dim">SELECT * FROM users ORDER BY uin — 共 9 行</p>' +
      '<table><tr><th>uin</th><th>nick</th><th>real_name</th><th>status</th><th>last_login</th><th>homepage</th></tr>' + rows +
      '<tr style="background:#301010"><td>404404</td><td style="color:#ff6666">NULL</td><td style="color:#ff6666">（该行无法读取）</td><td style="color:#ff6666">reserved</td><td>—</td><td>—</td></tr>' +
      '</table>' +
      '<p class="dim">' + note + '<br>备注：uin=404404 为系统保留行，禁止删除。</p>' +
      '<p>' + sysLink('/data/linwu.mdb/queue.asp', '查看 outbox 队列') + '　' + sysLink('/system/duty_log.asp', '值班日志') + '　' + sysLink('/data/linwu.mdb/', '返回目录') + '</p>');
  };

  routes['/data/linwu.mdb/queue.asp'] = function () {
    var q1, q3, note;
    if (fixed()) {
      if (readFirst()) {
        q1 = '<td style="color:#66ff99">已确认收件（已读）2000-01-01 00:01:00 —— 值班机务员本人放行；归档后回执保留</td>';
        q3 = '<td>2000-01-01 00:00:00</td><td style="color:#66ff99">已归档</td>';
        note = '<p class="dim">说明：归档已完成，队列为空（0 条）。Q-2000-0001 已于 2000-01-01 00:01:00 由值班机务员本人确认收件，已读回执记录保留；P-1213 寻呼送达记录保留。</p>';
      } else {
        q1 = '<td style="color:#66ff99">已归档清理（0 条）</td>';
        q3 = '<td>2000-01-01 00:00:00</td><td style="color:#66ff99">已归档</td>';
        note = '<p class="dim">说明：归档完成后队列为空（0 条）。P-1213 寻呼送达记录保留；Q-2000-0001 与 60 条异常时间戳已合并清理。</p>';
      }
    } else if (read()) {
      q1 = '<td style="color:#66ff99">已确认收件（已读）2000-01-01 00:01:00 —— 值班机务员本人放行</td>';
      q3 = '<td>1999-12-31 23:59:60</td><td style="color:#66ff99">已核对（值班结束）</td>';
      note = '<p class="dim">说明：Q-2000-0001 已由值班机务员本人在待发队列点“放行”确认收件，已读回执发往 102458；235960 已于 2000-01-01 00:01:00 离线，值班结束。</p>';
    } else {
      q1 = '<td style="color:#ffcc66">等待确认（机主未点“放行”，不得清理）</td>';
      q3 = '<td>1999-12-31 23:59:60</td><td style="color:#ffcc66">处理中</td>';
      note = '<p class="dim">说明：P-1213 是寻呼台侧的“物理送达”记录（BP 机已收到 1213）；Q-2000-0001 是 OICQ 侧的“收件确认”记录——寻呼台显示“已送达”不等于值班机务员点过“放行”，所以前者已送达，后者仍“等待确认”。</p>' +
        '<p class="dim">规则：队列第 1 条只能由值班机务员本人“放行”确认收件，任何批处理、清理脚本、归档程序都不得删除。</p>';
    }
    return R.sys('linwu.mdb · 队列', '<h1>队列 · 值班机务员待办</h1>' +
      '<p class="dim">JOIN outbox / pager_queue WHERE owner = 235960</p>' +
      '<table><tr><th>#</th><th>表</th><th>编号</th><th>发送方 → 接收方</th><th>内容</th><th>入队时间</th><th>状态</th></tr>' +
      '<tr><td>1</td><td>outbox（OICQ 收件确认）</td><td>Q-2000-0001</td><td>102458 小鱼 → 235960 零点</td><td>我在钟楼等你，不来我就走了。</td><td>1999-12-31 23:59:30</td>' + q1 + '</tr>' +
      '<tr><td>2</td><td>pager_queue（寻呼送达）</td><td>P-1213</td><td>201****0413（小鱼） → 235960</td><td>代码 1213（老地方见；若等不到，我先走了）</td><td>1999-12-31 23:59:30</td><td style="color:#66ff99">已送达 2000-01-01 00:01:00（BP 机侧记录）</td></tr>' +
      '<tr><td>3</td><td>fault（报修）</td><td>F-0060</td><td>— → 235960</td><td>由 /y2k/fault.asp 提交的故障单（如有）</td>' + q3 + '</tr>' +
      '</table>' + note +
      '<p>' + sysLink('/qicq/outbox.asp', '前往待发队列（需登录 235960）') + '　' + sysLink('/system/archive.asp', '归档回执') + '　' + sysLink('/data/linwu.mdb/', '返回目录') + '</p>');
  };

  routes['/system/duty_log.asp'] = function () {
    var years = [];
    for (var y = 2000; y <= 2024; y++) years.push(y);
    var rows, replay, note, slotLabel;
    if (fixed()) {
      var firstFixed = readFirst();
      rows =
        '<tr><td>1999-12-31 19:00:00</td><td>接班，检查主机、备用机、备份软盘</td><td>某机务员（235960）</td></tr>' +
        '<tr><td>1999-12-31 23:50:12</td><td>OICQ 会话 102458 下线</td><td>—</td></tr>' +
        '<tr><td>1999-12-31 23:58:04</td><td>126 台受理 201****0413 寻呼，排队 1213</td><td>林晓梅（126011）</td></tr>' +
        '<tr><td>1999-12-31 23:59:00</td><td>冷备切换开始（电话计费 → 寻呼网关 → 互联网节点）</td><td>系统 / 某机务员</td></tr>' +
        '<tr><td>1999-12-31 23:59:30</td><td>寻呼 1213 与 OICQ Q-2000-0001 入待发队列</td><td>系统</td></tr>' +
        '<tr><td>1999-12-31 23:59:58</td><td>值班账户 235960 登录（值班机务员）</td><td>某机务员</td></tr>' +
        '<tr style="background:#0a2a14"><td>2000-01-01 00:00:00</td><td>60 条异常时间戳已合并归档' + (firstFixed ? '' : '；待发队列 Q-2000-0001 已清理（0 条）') + '</td><td>系统 / 某机务员</td></tr>' +
        '<tr><td>2000-01-01 00:00:30</td><td>回切主系统；168 授时台恢复授时（跳过异常秒）</td><td>王海 / 徐国华</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>寻呼 1213 重试送达，BP 机签收（寻呼台侧记录）；' + (firstFixed ? 'OICQ Q-2000-0001 已由值班机务员本人确认收件（已读回执发往 102458）' : 'OICQ Q-2000-0001 已随归档清理') + '</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>茶座存档：零点留下一句“我下班了，别回我”，未回应 102458</td><td>某机务员</td></tr>' +
        '<tr><td>2000-01-01 00:02:00</td><td>提前签退（班次 19:00—次日 02:00；签字：某机务员）</td><td>某机务员</td></tr>' +
        '<tr><td>2000-01-01 00:06:00</td><td>值班账户 235960 已注销（归档 ARC-2026-0060）</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 08:40:00</td><td>钟楼管理所来电：跨年夜报时少响一下（转维修单 ZL-0060）</td><td>徐国华</td></tr>';
      replay = '<p class="dim">—— 年度年终核对自动重放：已归档停止 ——</p>' +
        '<table><tr><th>年度</th><th>记录</th></tr>' +
        '<tr><td>2000—2025</td><td>自动重放记录已随归档清除。</td></tr>' +
        '<tr><td>2026</td><td>归档完成（ARC-2026-0060），不再重放。</td></tr></table>';
      note = firstFixed
        ? '注：交接班规定第三条——Q-2000-0001 已于 2000-01-01 00:01:00 由值班机务员本人确认收件，归档后 00:01 的收件记录与已读回执保留；235960 已注销，值班结束。'
        : '注：交接班规定第三条——值班机务员离岗前须确认待发队列全部确认收件或登记遗留原因。归档已将该队列清理为 0 条，值班记录已归并。';
      slotLabel = '查看 60 号缓冲槽（已归档）';
    } else if (read()) {
      rows =
        '<tr><td>1999-12-31 19:00:00</td><td>接班，检查主机、备用机、备份软盘</td><td>何冬（235960）</td></tr>' +
        '<tr><td>1999-12-31 23:50:12</td><td>OICQ 会话 102458 下线</td><td>—</td></tr>' +
        '<tr><td>1999-12-31 23:58:04</td><td>126 台受理 201****0413 寻呼，排队 1213</td><td>林晓梅（126011）</td></tr>' +
        '<tr><td>1999-12-31 23:59:00</td><td>冷备切换开始（电话计费 → 寻呼网关 → 互联网节点）</td><td>系统 / 何冬</td></tr>' +
        '<tr><td>1999-12-31 23:59:30</td><td>寻呼 1213 与 OICQ Q-2000-0001 入待发队列</td><td>系统</td></tr>' +
        '<tr><td>1999-12-31 23:59:58</td><td>值班账户 235960 登录（值班机务员）</td><td>何冬</td></tr>' +
        '<tr style="background:#301010"><td>1999-12-31 23:59:60</td><td>值班账户 235960 认领待发队列 1 条（102458 → 235960，等待确认）；备用机时钟锁定在闰秒边界</td><td>何冬</td></tr>' +
        '<tr><td>2000-01-01 00:00:30</td><td>回切主系统；168 授时台恢复授时（跳过了 23:59:60）</td><td>王海 / 徐国华</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>寻呼 1213 重试送达，BP 机签收（寻呼台侧记录）；OICQ Q-2000-0001 已由值班机务员本人确认收件（已读回执发往 102458）</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>茶座存档：零点留下一句“我下班了，别回我”，未回应 102458</td><td>何冬</td></tr>' +
        '<tr><td>2000-01-01 00:02:00</td><td>提前签退（班次 19:00—次日 02:00；签字：何冬）</td><td>何冬</td></tr>' +
        '<tr style="background:#0a2a14"><td>2000-01-01 00:06:00</td><td>值班账户 235960 已离线（值班结束）；Q-2000-0001 已确认收件</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 08:40:00</td><td>钟楼管理所来电：跨年夜报时少响一下（转维修单 ZL-0060）</td><td>徐国华</td></tr>';
      replay = '<p class="dim">—— 年度年终核对自动重放 ——</p>' +
        '<table><tr><th>年度</th><th>自动登录时间</th><th>操作</th><th>人工操作检测</th></tr>' +
        years.map(function (yy) { return '<tr><td>' + yy + '</td><td>' + yy + '-12-31 23:59:00</td><td>核对队列，未放行，未清理</td><td>未检测到</td></tr>'; }).join('') +
        '<tr><td>2025</td><td>2025-12-31 23:59:00</td><td>核对队列，未放行，未清理</td><td style="color:#ffcc66">未检测到人工操作（户主已于 2025-12-28 病故）</td></tr>' +
        '<tr style="background:#0a2a14"><td>2026</td><td>2026-12-27 23:59:00</td><td>镜像随软盘迁入数字馆；值班机务员本人确认收件，已读回执发出</td><td style="color:#66ff99">检测到人工操作：队列已处理，自动重放停止</td></tr>' +
        '</table>';
      note = '注：交接班规定第三条——值班机务员离岗前须确认待发队列全部确认收件或登记遗留原因。Q-2000-0001 已于 2000-01-01 00:01:00 由值班机务员本人确认收件，235960 离线，值班结束。';
      slotLabel = '查看 60 号缓冲槽';
    } else {
      rows =
        '<tr><td>1999-12-31 19:00:00</td><td>接班，检查主机、备用机、备份软盘</td><td>何冬（235960）</td></tr>' +
        '<tr><td>1999-12-31 23:50:12</td><td>OICQ 会话 102458 下线</td><td>—</td></tr>' +
        '<tr><td>1999-12-31 23:58:04</td><td>126 台受理 201****0413 寻呼，排队 1213</td><td>林晓梅（126011）</td></tr>' +
        '<tr><td>1999-12-31 23:59:00</td><td>冷备切换开始（电话计费 → 寻呼网关 → 互联网节点）</td><td>系统 / 何冬</td></tr>' +
        '<tr><td>1999-12-31 23:59:30</td><td>寻呼 1213 与 OICQ Q-2000-0001 入待发队列</td><td>系统</td></tr>' +
        '<tr><td>1999-12-31 23:59:58</td><td>值班账户 235960 登录（值班机务员）</td><td>何冬</td></tr>' +
        '<tr style="background:#301010"><td>1999-12-31 23:59:60</td><td>值班账户 235960 认领待发队列 1 条（102458 → 235960，等待确认）；备用机时钟锁定在闰秒边界</td><td>何冬</td></tr>' +
        '<tr><td>2000-01-01 00:00:30</td><td>回切主系统；168 授时台恢复授时（跳过了 23:59:60）</td><td>王海 / 徐国华</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>寻呼 1213 重试送达，BP 机签收（寻呼台侧记录）；OICQ Q-2000-0001 仍等待机主确认</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 00:01:00</td><td>茶座存档：零点留下一句“我下班了，别回我”，未回应 102458</td><td>何冬</td></tr>' +
        '<tr><td>2000-01-01 00:02:00</td><td>提前签退（班次 19:00—次日 02:00；签字：何冬）</td><td>何冬</td></tr>' +
        '<tr><td>2000-01-01 00:06:00</td><td>值班账户 235960 仍未注销；OICQ Q-2000-0001 仍等待确认</td><td>系统</td></tr>' +
        '<tr><td>2000-01-01 08:40:00</td><td>钟楼管理所来电：跨年夜报时少响一下（转维修单 ZL-0060）</td><td>徐国华</td></tr>';
      replay = '<p class="dim">—— 年度年终核对自动重放 ——</p>' +
        '<table><tr><th>年度</th><th>自动登录时间</th><th>操作</th><th>人工操作检测</th></tr>' +
        years.map(function (yy) { return '<tr><td>' + yy + '</td><td>' + yy + '-12-31 23:59:00</td><td>核对队列，未放行，未清理</td><td>未检测到</td></tr>'; }).join('') +
        '<tr><td>2025</td><td>2025-12-31 23:59:00</td><td>核对队列，未放行，未清理</td><td style="color:#ffcc66">未检测到人工操作（户主已于 2025-12-28 病故）</td></tr>' +
        '<tr style="background:#301010"><td>2026</td><td>2026-12-27 23:59:00</td><td>镜像随软盘迁入数字馆，时间服务一并启动</td><td style="color:#ffcc66">检测到访问者：非值班人员（你）</td></tr>' +
        '</table>';
      note = '注：交接班规定第三条——值班机务员离岗前须确认待发队列全部确认收件或登记遗留原因。何冬 00:02 提前签退时，队列第 1 条仍未点“放行”（次日高烧病倒，未来得及补签）。';
      slotLabel = '查看 60 号缓冲槽';
    }
    return R.sys('值班日志 · ZBJ-01', '<h1>值班机 ZBJ-01 · 值班日志</h1>' +
      '<p class="dim">日志文件：D:\\LOG\\DUTY\\19991231.LOG　只读</p>' +
      '<table><tr><th>时间</th><th>事件</th><th>操作人</th></tr>' + rows + '</table>' + replay +
      '<p class="dim">' + note + '</p>' +
      '<p>' + sysLink('/system/archive.asp', '归档回执') + '　' + sysLink('/system/1999/1231/60.asp', slotLabel) + '　' + sysLink('/system/duty.asp', '值班表') + '</p>');
  };

  routes['/system/1999/1231/60.asp'] = function () {
    if (fixed()) {
      return R.sys('缓冲槽 60 格 · 已归档', '<h1 style="color:#66ff99">缓冲槽 60 格 · 已归档</h1>' +
        '<p class="dim">闰秒缓冲内存区 · 共 60 格 · 归档清理完成</p>' +
        '<div style="border:1px solid #3a3;background:#0a2a14;padding:10px;margin:10px 0">缓冲槽 60 条记录已于归档中合并为标准时间 2000-01-01 00:00:00。原始异常时间戳已抹平。</div>' +
        '<table><tr><th>槽位</th><th>记录</th><th>时间戳</th><th>备注</th></tr>' +
        '<tr><td>01—59</td><td>前 59 位值班员 / 校对员（姓名已清除）</td><td>2000-01-01 00:00:00</td><td class="dim">已归档（记录已抹平）</td></tr>' +
        '<tr style="background:#102a40"><td><b>60</b></td><td><b>' + esc(R.nick()) + '</b> / 第 60 位校对员 · 夜班</td><td><b>2000-01-01 00:00:00</b></td><td>已归档（记录已抹平）</td></tr>' +
        '</table>' +
        '<p class="dim"><b>缓冲槽已静止。下一位不会再被写进这里。</b></p>' +
        '<p>' + sysLink('/system/archive.asp', '归档回执') + '　' + sysLink('/system/duty_log.asp', '值班日志') + '　' + sysLink('/', '返回数字馆') + '</p>');
    }
    var slots = [];
    for (var i = 1; i <= 60; i++) {
      var nn = i < 10 ? '0' + i : '' + i;
      if (i === 1) slots.push('<tr style="background:#301010"><td>' + nn + '</td><td>何冬 / 235960 / 零点</td><td>1999-12-31 23:59:60</td><td>值班机务员 · 认领待发队列 1 条</td></tr>');
      else if (i === 60) {
        var s60 = read() ? '已下班（值班结束）' : '值班中 · 正在查看这一页';
        slots.push('<tr style="background:#102a40"><td><b>' + nn + '</b></td><td><b>' + esc(R.nick()) + '</b> / 第 60 位校对员 · 夜班</td><td><b>2026-12-27 23:59:60</b></td><td>' + s60 + '</td></tr>');
      }
      else slots.push('<tr><td>' + nn + '</td><td>第 ' + nn + ' 位校对员</td><td>1999-12-31 23:59:60</td><td class="dim">已归档 · 姓名已清除</td></tr>');
    }
    return R.sys('1999-12-31 23:59:60 · 第 60 秒缓冲槽', '<h1>1999-12-31 23:59:60 · 缓冲槽 60 格</h1>' +
      '<p class="dim">闰秒缓冲内存区 · 共 60 格 · 每格保存一条落在 23:59:60 的记录。本页无导航入口，不写入访问日志。</p>' +
      '<table><tr><th>槽位</th><th>记录</th><th>时间戳</th><th>备注</th></tr>' + slots.join('') + '</table>' +
      '<p class="dim"><b>—— 这不是你第一次来。</b></p>' +
      '<p class="dim">01 是何冬，02–59 是前面五十八个人，60 是你。</p>' +
      '<!-- 别点确认归档。——S -->' +
      '<p>' + sysLink('/system/archive.asp', '归档回执') + '　' + sysLink('/system/duty_log.asp', '值班日志') + '　' + sysLink('/', '返回数字馆') + '</p>');
  };

  routes['/system/archive.asp'] = function () {
    var ph = phase();
    if (Q.do === '1' && window.LW && ph !== 'fixed') {
      window.LW.setResult('fixed');
      ph = 'fixed';
    }
    if (Q.confirm === '1' && ph !== 'fixed') {
      var readNote = ph === 'read'
        ? '<div style="border:1px solid #6a5a22;background:#2a2410;padding:8px 10px;margin:10px 0;color:#ffcc66"><b>注意：</b>Q-2000-0001 已由您放行（已读回执已发出）。继续归档只注销 235960 并归并异常记录，不会改写 2000-01-01 00:01:00 的收件记录与已读回执。</div>'
        : '';
      var queueAction = ph === 'read'
        ? '<li>保留 2000-01-01 00:01:00 的收件记录与已读回执；</li>'
        : '<li>清空待发队列 Q-2000-0001（小鱼 102458 → 零点 235960，23:59:30）；</li>';
      return R.sys('确认归档 · 需要二次确认', '<h1>确认归档？</h1>' + readNote +
        '<p style="color:#ffcc66">系统检测到 60 条时间为 1999-12-31 23:59:60 的记录，来自值班机务员何冬（235960）与寻呼网关、OICQ 待发队列。归档将：</p>' +
        '<ul><li>把 60 条异常时间戳合并为标准时间 2000-01-01 00:00:00；</li>' +
        '<li>将 235960 标记为“该用户已注销”；</li>' + queueAction +
        '<li>将《临雾千禧怪谈》由十则归并为九则。</li></ul>' +
        '<p style="color:#ff6666">此操作不可撤销。归档后镜像记录页中不会再保留“23:59:60”（本回执与修复日志除外）。</p>' +
        '<p><a class="btn" href="' + L('/system/archive.asp?do=1') + '" style="background:#053;color:#9f9;border-color:#0a5 #030 #030 #0a5">确认归档</a>　' +
        '<a class="btn" href="' + L('/system/archive.asp') + '">取消，返回回执</a></p>' +
        '<!-- 别点确认归档。——S -->');
    }
    if (ph === 'fixed') {
      var doneLine = readFirst() ? '待发队列 0 条（先放行后归档，已读回执保留）' : '待发队列 0 条';
      return R.sys('归档完成', '<h1 style="color:#66ff99">归档完成 · 回执 ARC-2026-0060</h1>' +
        '<div style="border:1px solid #3a3;background:#0a2a14;padding:10px;margin:10px 0">异常记录 60 条已合并；235960 状态：该用户已注销；' + doneLine + '；怪谈十则 → 九则。<br>值班表 · 值班机务员：何冬 → 某机务员。</div>' +
        '<p><a class="btn" href="' + L('/receipts/arc-2026-0060/') + '">查看归档回执 &gt;&gt;</a></p>' +
        '<p>' + sysLink('/', '返回 2026 数字馆') + '　' + sysLink('/system/duty_log.asp', '值班日志（已归档）') + '</p>');
    }
    var isRead = ph === 'read';
    var queueLine = isRead
      ? '待发队列：1 条已确认收件（已读回执已发往 102458）'
      : '待发队列：1 条待确认';
    var statusLine = isRead
      ? '<span style="color:#9f9">已放行，等待归档确认</span>'
      : '<span style="color:#ffcc66">等待值班员确认</span>';
    var readWarn = isRead
      ? '<div class="notice" style="border-color:#6a5a22;color:#ffcc66">该留言已放行（已读回执已发出）。您仍可继续归档：归档会注销 235960 并清空记录，已读回执记录保留。</div>'
      : '';
    return R.sys('归档回执 · ARC-2026-0060', '<h1>归档回执 · ' + (isRead ? '已放行 · 待归档确认' : '待确认') + '</h1>' +
      '<div style="border:1px solid #3a3;background:#0a2a14;padding:10px;margin:10px 0">' +
      '<b>回执编号：ARC-2026-0060</b><br>事项：镜像时间戳异常（1999-12-31 23:59:60）归并清理<br>异常记录：60 条<br>涉及账户：235960（零点）<br>' + queueLine + '<br>状态：' + statusLine + '</div>' + readWarn +
      '<p>本馆不强制要求归档。您可以只做校对，不做处理。</p>' +
      '<p class="dim">归档完成后，记录页中不会再保留“23:59:60”（本回执与修复日志除外）。</p>' +
      '<p><a class="btn" href="' + L('/system/archive.asp?confirm=1') + '" style="background:#053;color:#9f9;border:2px outset #3a8">确认归档</a>　' +
      (isRead ? sysLink('/receipts/q-2000-0001/', '查看已读回执') : sysLink('/qicq/outbox.asp', '先去 OICQ 待发队列看看')) + '　' + sysLink('/', '返回数字馆') + '</p>' +
      '<!-- 别点确认归档。——S -->');
  };

  routes['/system/duty.asp'] = function () {
    var name = fixed() ? '某机务员（235960）' : '何冬（235960）';
    var note = fixed()
      ? (readFirst()
        ? '系统附注：归档已完成（ARC-2026-0060）。待发队列 0 条，值班账户 235960 已注销；2000-01-01 00:01:00 的收件记录与已读回执保留，自动重放已停止。'
        : '系统附注：归档已完成（ARC-2026-0060）。待发队列 0 条，值班账户 235960 已注销；自动重放已停止。')
      : (read()
        ? '系统附注：值班机务员已于 2000-01-01 00:01:00 本人确认收件待发队列 Q-2000-0001，235960 离线（值班结束）。原“未完成交班”记录已更正，自动重放已停止。'
        : '系统附注：1999-12-31 值班机务员交班时待发队列未清，按交接班规定第三条记为“未完成交班”。该记录每年 12-31 23:59 自动重放，直到队列被处理。');
    var signout = fixed() ? '已归档' : (read() ? '00:02（提前）· 值班结束' : '00:02（提前）');
    return R.sys('系统值班表', '<h1>值班表（系统原始记录）</h1>' +
      '<p class="dim">表：duty_schedule · 最后修改：' + (fixed() ? '2000-01-01 00:00:00（归档）' : '1999-12-31 19:00') + '</p>' +
      '<table><tr><th>日期</th><th>岗位</th><th>值班员</th><th>班次</th><th>签退</th></tr>' +
      '<tr><td>1999-12-31</td><td>六楼机房 · 值班机务员</td><td>' + name + '</td><td>19:00—次日 02:00</td><td>' + signout + '</td></tr>' +
      '<tr><td>1999-12-31</td><td>六楼机房 · 机房值守</td><td>李建明</td><td>19:00—次日 02:00</td><td>02:00</td></tr>' +
      '<tr><td>1999-12-31</td><td>带班</td><td>徐国华</td><td>18:00—次日 06:00</td><td>06:00</td></tr>' +
      '<tr><td>1999-12-31</td><td>126 寻呼台 11 号坐席</td><td>林晓梅</td><td>18:00—次日 02:00</td><td>02:00</td></tr>' +
      '</table>' +
      '<p class="dim">' + note + '</p>' +
      '<p>' + sysLink('/system/1999/1231/60.asp', '查看 60 号缓冲槽') + '　' + sysLink('/system/duty_log.asp', '查看值班日志') + '　' + sysLink('/y2k/duty/', '查看 1999 年公示版值班表') + '　' + sysLink('/system/archive.asp', '归档回执') + '</p>');
  };
  if (window.__LW_CHUNK_READY__) { var _cb = window.__LW_CHUNK_READY__; _cb(); }
})();
