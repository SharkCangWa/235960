(function () {
  var R = window.LWR, routes = R.routes;
  var L = R.L, esc = R.esc, Q = R.Q, qs = R.qs, A = R.A, pbody = R.pbody, isArchived = R.isArchived, isRead = R.isRead, everRead = R.wasRead;
  function p235() {
    if (isArchived()) {
      if (everRead && everRead()) return { tag: '该用户已注销', desc: '最后登录：2000-01-01 00:01:00（已注销）。该账户已先放行后归档，已读回执记录保留。' };
      return { tag: '该用户已注销', desc: '最后登录：1999-12-31 23:59:59（离线）。该账户已随归档归并清理。' };
    }
    if (isRead()) return { tag: '离线（值班结束）', desc: '最后登录：2000-01-01 00:01:00。值班已结束，资料不再更新。' };
    return { tag: '值班中 · 永久在线', desc: '最后登录：1999-12-31 23:59:60。该用户的资料自该时刻起未再更新。' };
  }
  function soCat(u) {
    if (u.indexOf('/home/') === 0) return '个人主页';
    if (u.indexOf('/qicq') === 0) return 'OICQ';
    if (u.indexOf('/pager') === 0) return '寻呼';
    if (u.indexOf('/www/news') === 0 || u.indexOf('/daily') === 0) return '新闻';
    if (u.indexOf('/zl') === 0) return '钟楼';
    if (u.indexOf('/school') === 0) return '校园';
    if (u.indexOf('/netbar') === 0 || u.indexOf('/www/netbar') === 0) return '网吧';
    if (u.indexOf('/chat') === 0) return '茶座';
    if (u.indexOf('/fm') === 0) return '广播';
    if (u.indexOf('/hotel') === 0) return '旅馆';
    if (u.indexOf('/www/service') === 0) return '电信业务';
    if (u.indexOf('/www/bbs') === 0) return '论坛';
    if (u.indexOf('/y2k') === 0 || u.indexOf('/www/tech') === 0) return '千年虫';
    if (u.indexOf('/2000') === 0) return '跨年晚会';
    return '网页';
  }
  function soRelated(qv) {
    if (/^\d+$/.test(qv)) return ['临雾 OICQ', '个人主页', '资料卡', '寻呼查询'];
    if (qv.indexOf('何冬') !== -1 || qv.indexOf('零点') !== -1) return ['临雾 OICQ', '个人主页', '临雾电信局', '126 寻呼台'];
    if (qv.indexOf('许曼') !== -1 || qv.indexOf('小鱼') !== -1) return ['个人主页', '钟楼 初雪', '百货大楼 钟表柜台', '高二(4)班'];
    if (qv.indexOf('罗建国') !== -1 || qv.indexOf('老罗') !== -1) return ['临雾二中', '微机室', '电脑兴趣班', '校园网'];
    if (qv.indexOf('201') !== -1 || qv.indexOf('0413') !== -1) return ['201 卡余额', '126 人工台', '寻呼代码表', '寻呼查询'];
    if (qv.indexOf('寻呼') !== -1 || qv.indexOf('BP') !== -1) return ['126 人工台', '127 自动台', '寻呼代码表', '千禧留言馆'];
    if (qv.indexOf('网吧') !== -1 || qv.indexOf('新世纪') !== -1) return ['新世纪网吧', '网吧价目', '机器配置', 'CS 联赛'];
    if (qv.indexOf('二中') !== -1 || qv.indexOf('校园网') !== -1) return ['临雾二中', '微机室', '高二(4)班', 'AUTOEXEC.BAT'];
    return ['千年虫', 'OICQ', '钟楼', '灵异茶座', '跨年晚会'];
  }
  function soHl(text, qv) {
    var s = String(text || '');
    if (!qv) return esc(s);
    var parts = s.split(qv);
    return parts.map(esc).join('<b class="hl">' + esc(qv) + '</b>');
  }
  function soResult(query) {
    var qv = query.trim();
    var res = [], note = '';
    if (!qv) return { res: [], note: '请输入搜索关键词后再试。' };
    if (qv === '临雾千禧记忆数字馆') {
      note = '没有找到相关网页。您可以少输几个字，或核对名称、数字与编号后再试。';
    } else if (/^404404$/.test(qv)) {
      note = '您搜索的号码不存在，或为系统保留号。<br><span style="color:#800000">请不要重复搜索此号码。</span>';
    } else if (/^\d+$/.test(qv)) {
      res.push({ u: '/qicq/cgi-bin/user_info?uin=' + qv, t: 'OICQ 临雾节点 · QQ ' + qv + ' 的资料卡', s: '查看该用户的 OICQ 资料卡、最后登录时间与个人主页（临雾节点公开资料）。' });
      if (qv === '235960') {
        var p = p235();
        res.push({ u: '/home/zhidian/', t: '零点的工作间', s: isArchived() ? '零点的工作间（主人已注销 OICQ）· 相册（3 张）· 留言' : '何冬的个人主页 · “机器不会骗人，人会。” 我的相册（3 张）· 给我留言' });
        res.push({ u: '/school/autoexec/', t: '临雾二中校园网 · 微机室开机流程（AUTOEXEC.BAT）', s: '……CALL C:\\NET\\DIAL.BAT 169 235960 …… 请在网页快照中查看。' });
        res.push({ u: '/qicq/cgi-bin/user_info?uin=235960', t: 'QQ 235960（零点）· 状态：' + p.tag, s: p.desc });
      } else if (qv === '102458') {
        res.push({ u: '/home/xiaoyu/', t: '小鱼的糖果盒', s: '许曼的个人主页 · 百货大楼钟表柜台 · 喜欢下雪天' });
      } else if (qv === '330013') {
        res.push({ u: '/home/yemaozi/', t: '夜猫子的窝', s: '新世纪网吧网管阿强 · 13 号机勿动' });
      } else if (qv === '126011') {
        res.push({ u: '/home/xiaomei/', t: '晓梅的小屋', s: '126 台 11 号坐席 林晓梅' });
      } else if (qv === '198060') {
        res.push({ u: '/home/laoluo/', t: '老罗的微机室', s: '临雾二中计算机教师 罗建国' });
      } else if (qv === '520131') {
        res.push({ u: '/home/xuyuan/', t: '许愿的音乐盒', s: '临雾音乐广播 DJ 许愿' });
      } else if (qv === '102000') {
        res.push({ u: '/home/laomao/', t: '老猫的茶座', s: '灵异茶座版主 · 十则就是十则' });
      } else if (qv === '404401') {
        res.push({ u: '/home/laopang/', t: '老胖的录像厅', s: '红叶录像厅掌柜 · 通宵 3 元' });
      }
    } else if (qv.indexOf('何冬') !== -1) {
      var pn = p235();
      res.push({ u: '/home/zhidian/', t: '零点的工作间', s: isArchived() ? '零点的工作间（主人已注销 OICQ，主页停更）' : '何冬的个人主页 · 临雾市电信局机务员 · QQ 235960' });
      res.push({ u: '/www/news/19991231/', t: '备电亮起来的一夜：我市千年虫应急切换准备就绪', s: '值班机务员何冬在六楼机房为备份软盘贴标签……' });
      res.push({ u: '/school/teacher/luo/', t: '罗建国老师的主页', s: '1988 年到红旗小学教数学时，何冬是我班上的学生……' });
      res.push({ u: '/pager/memory/', t: '126 寻呼台 · 千禧留言收藏馆', s: '2000-01-01 00:01:00 中文机 235960 · 代码 1213' });
      res.push({ u: '/qicq/cgi-bin/user_info?uin=235960', t: 'QQ 235960（零点）的资料卡', s: pn.tag + ' · ' + pn.desc });
    } else if (qv.indexOf('许曼') !== -1 || qv.indexOf('小鱼') !== -1) {
      res.push({ u: '/home/xiaoyu/', t: '小鱼的糖果盒', s: '许曼的个人主页 · 临雾二中高二(4)班 · 百货大楼钟表柜台' });
      res.push({ u: '/home/xiaoyu/diary/', t: '小鱼的日记', s: '1999.12.13 初雪 · 钟楼 · 等人的时候风很大' });
      res.push({ u: '/school/class/984/', t: '临雾二中 · 高二(4)班主页', s: '班主任、课程表、班级留言本与元旦联欢会合影' });
      res.push({ u: '/daily/19991231/', t: '临雾日报 1999-12-31 头版', s: '钟表柜台营业员许曼表示，今晚柜台将营业至零点以后……' });
      res.push({ u: '/qicq/cgi-bin/user_info?uin=102458', t: 'QQ 102458（小鱼）的资料卡', s: '离线 · 最后登录 1999-12-31 23:50:12' });
    } else if (qv.indexOf('罗建国') !== -1 || qv.indexOf('老罗') !== -1) {
      res.push({ u: '/school/teacher/luo/', t: '罗建国老师的主页', s: '临雾二中微机室负责人 · 原红旗小学电脑兴趣班辅导员' });
      res.push({ u: '/home/laoluo/', t: '老罗的微机室', s: '罗建国的个人主页 · 计算机要从娃娃抓起' });
      res.push({ u: '/www/news/19991228/', t: '临雾二中校园网建成开通，微机室向学生开放', s: '校园网负责教师罗建国介绍，学校网站服务器托管在市电信局机房……' });
      res.push({ u: '/qicq/cgi-bin/user_info?uin=198060', t: 'QQ 198060（老罗）的资料卡', s: '离线 · 最后登录 2000-01-01 00:30:11' });
    } else if (qv.indexOf('201') !== -1 || qv.indexOf('0413') !== -1) {
      res.push({ u: '/www/service/info/', t: '201 电话磁卡余额查询', s: '临雾电信预付费电话磁卡 · 输入卡号后四位查询余额与最近通话' });
      res.push({ u: '/www/service/card.asp?no=0413', t: '201 卡余额查询结果 · 尾号 0413', s: '余额、最近通话记录与 126 寻呼台代扣明细' });
      res.push({ u: '/pager/query.asp?code=1213', t: '寻呼留言查询结果 · 代码 1213', s: '主叫号码：201 磁卡电话 卡号 201****0413' });
      res.push({ u: '/pager/query.asp?code=0413', t: '寻呼留言查询结果 · 代码 0413', s: '本记录不是留言代码，而是 201 卡尾号。' });
      res.push({ u: '/www/service/', t: '临雾电信网上营业厅', s: '话费查询 · 201 卡余额 · 寻呼查询' });
    } else if (qv.indexOf('寻呼') !== -1 || qv.indexOf('126') !== -1 || qv.indexOf('127') !== -1) {
      res.push({ u: '/pager/', t: '临雾寻呼 126/127——临雾人的传呼台', s: '寻呼留言查询 · 代码表 · 千禧留言收藏馆' });
      res.push({ u: '/pager/code/', t: '寻呼数字代码对照表', s: '1213 老地方见；若等不到，我先走了' });
      res.push({ u: '/pager/memory/', t: '126 寻呼台 · 千禧留言收藏馆', s: '2000 年跨年夜寻呼留言存档' });
      res.push({ u: '/pager/query.asp?code=1213', t: '寻呼留言查询结果 · 代码 1213', s: '235960（中文 BP 机）· 机主：何冬 · 23:59:30 进入重试队列' });
    } else if (qv.indexOf('网吧') !== -1 || qv.indexOf('新世纪') !== -1 || qv.indexOf('13号机') !== -1) {
      res.push({ u: '/netbar/', t: '新世纪网吧 · 欢迎光临', s: '解放路 48 号 · 12 台电脑 · 今晚通宵 10 元' });
      res.push({ u: '/netbar/env/', t: '新世纪网吧 · 机器配置与机位图', s: '13 号机：电信局远程测试机，每晚 23:00—00:10 会被远程连接' });
      res.push({ u: '/netbar/price/', t: '新世纪网吧价目表', s: '上机 3 元/小时 · 包夜 10 元 · 申请 OICQ 号免费' });
      res.push({ u: '/www/netbar/', t: '临雾网吧大全', s: '新世纪网吧、飞宇网吧、红星电脑屋、蓝调网吧' });
    } else if (qv.indexOf('二中') !== -1 || qv.indexOf('校园网') !== -1) {
      res.push({ u: '/school/', t: '临雾二中校园网——欢迎您', s: '校园新闻 · 班级主页 · 微机室开放时间' });
      res.push({ u: '/school/about/', t: '临雾市第二中学 · 学校简介', s: '创建于 1956 年 · 微机室负责人 罗建国' });
      res.push({ u: '/school/teacher/luo/', t: '罗建国老师的主页', s: '计算机（微机室负责人）· QQ 198060' });
      res.push({ u: '/school/autoexec/', t: '临雾二中校园网 · 微机室开机流程', s: 'AUTOEXEC.BAT 与拨号脚本 C:\\NET\\DIAL.BAT' });
      res.push({ u: '/www/news/19991228/', t: '临雾二中校园网建成开通，微机室向学生开放', s: '1999-12-28 · 临雾信息港教育频道' });
    } else if (qv.indexOf('归栖') !== -1 || qv.indexOf('旅馆') !== -1) {
      res.push({ u: '/hotel/', t: '归栖旅馆欢迎您', s: '青石巷 9 号 · 单人间 38 元 · 本店客房介绍' });
      res.push({ u: '/hotel/room/', t: '归栖旅馆 · 客房介绍', s: '101…403、405 储藏室。' });
    } else if (qv.indexOf('灵异') !== -1 || qv.indexOf('茶座') !== -1 || qv.indexOf('怪谈') !== -1) {
      res.push({ u: '/chat/notice/', t: '灵异茶座 · 版务公告【置顶】临雾千禧怪谈' + (isArchived() ? '九则' : '十则'), s: (isArchived() ? '九则' : '十则') + '已经够多了。不要再问第 11 则。' });
      res.push({ u: '/chat/index.asp', t: '灵异茶座 · 聊天室入口', s: '房间一 · 都市怪谈 · 今晚通宵开放' });
      res.push({ u: '/chat/archive/19991231_2350/', t: '灵异茶座 · 跨年夜存档（23:50—23:59）', s: '23:59:60 [零点]：这边还有一条队列没跑完，等我一下。' });
    } else if (qv.indexOf('零点') !== -1) {
      var pz = p235();
      res.push({ u: '/home/zhidian/', t: '零点的工作间', s: isArchived() ? '零点的工作间（主人已注销 OICQ，主页停更）' : '何冬 · 临雾市电信局机务员 · QQ 235960' });
      res.push({ u: '/qicq/cgi-bin/user_info?uin=235960', t: 'QQ 235960（零点）的资料卡', s: pz.tag + ' · ' + pz.desc });
      res.push({ u: '/pager/memory/', t: '126 寻呼台 · 千禧留言收藏馆', s: '2000-01-01 00:01:00 中文机 235960 · 代码 1213 · 寻呼台侧已送达（签收记录异常）' });
      res.push({ u: '/school/class/984/tongxuelu/', t: '高二(4)班同学录 · 第 60 页', s: '“前程似锦，后会有期。——零点”' });
    } else if (qv.indexOf('千年虫') !== -1 || qv.indexOf('Y2K') !== -1 || qv.indexOf('y2k') !== -1) {
      res.push({ u: '/y2k/', t: '计算机 2000 年问题应急专题', s: '临雾市电信局 · 今晚 23:59 全市电信系统进行千年虫应急切换' });
      res.push({ u: '/www/news/19991231/', t: '备电亮起来的一夜：我市千年虫应急切换准备就绪', s: '临雾日报 1999-12-31 · 值班机务员何冬……' });
      res.push({ u: '/www/tech/', t: '科技频道 · 千年虫专题', s: '注意！4 月 26 日 CIH 病毒曾小规模发作……' });
    } else if (/OICQ|qq/i.test(qv)) {
      res.push({ u: '/qicq/', t: '临雾 OICQ 临雾节点网页版', s: '不用装客户端也能聊 · 临雾电信内部测试页' });
      res.push({ u: '/qicq/download/', t: 'OICQ 99b Build 1210 下载', s: '需 4 张 3.5 英寸软盘' });
      res.push({ u: '/qicq/faq/', t: 'OICQ 常见问题', s: '什么是系统保留号 404404？' });
    } else if (qv.indexOf('钟楼') !== -1) {
      res.push({ u: '/zl/', t: '临雾钟楼管理所', s: '建于 1912 年 · 跨年夜零点将敲响千禧钟声' });
      res.push({ u: '/zl/wx/zl-0060/', t: '维修单 ZL-0060', s: '缺 1999-12-31 23:59:60 一秒。' });
      res.push({ u: '/daily/20000102/', t: '临雾日报 2000-01-02：钟楼管理所：少响系授时切换跳秒，已修复', s: '钟没问题，以后也不会少敲。' });
    } else if (qv === '还珠格格' || qv.indexOf('还珠') !== -1) {
      res.push({ u: '/www/ent/', t: '娱乐频道：《还珠格格》第二部热播', s: '“小燕子”再掀收视热潮' });
    } else if (qv === '千禧宝宝' || qv.indexOf('世纪宝宝') !== -1) {
      res.push({ u: '/www/life/', t: '生活频道 · “世纪宝宝”倒计时', s: '市妇幼保健院……' });
      res.push({ u: '/daily/20000101/', t: '临雾日报 2000-01-01：市妇幼保健院迎来 7 名“世纪宝宝”', s: '其中 3 名婴儿登记编号均为 0060。' });
    } else if (qv.indexOf('跨年晚会') !== -1 || qv.indexOf('晚会') !== -1) {
      res.push({ u: '/2000/', t: '迎接2000 · 临雾跨年晚会', s: '1999-12-31 22:30 文化宫广场' });
      res.push({ u: '/2000/show/review/', t: '晚会回顾：我们一起跨进了 2000 年', s: '有市民称总共听到了 13 下……' });
    } else if (qv.indexOf('千禧记忆') !== -1) {
      note = '没有找到相关网页。您可以少输几个字，或核对名称、数字与编号后再试。';
    } else {
      note = '没有找到相关网页。您可以少输几个字，或核对名称、数字与编号后再试。';
    }
    return { res: res, note: note };
  }

  routes['/so/search.asp'] = function () {
    var qv = (Q.q || '').trim();
    var cat = (Q.cat || '').trim();
    var r = soResult(qv);
    var shown = (cat && cat !== '全部') ? r.res.filter(function (x) { return soCat(x.u) === cat; }) : r.res;
    var cats = ['全部', '个人主页', 'OICQ', '寻呼', '新闻', '校园', '网吧', '电信业务', '钟楼', '茶座'];
    var tabs = qv ? '<div class="so-tabs">分类：' + cats.map(function (c) {
      var on = (c === '全部' && !cat) || c === cat;
      return '<a class="' + (on ? 'on' : '') + '" href="' + L('/so/search.asp?q=' + encodeURIComponent(qv) + (c === '全部' ? '' : '&cat=' + encodeURIComponent(c))) + '">' + c + '</a>';
    }).join(' ｜ ') + '</div>' : '';
    var rel = qv ? soRelated(qv) : [];
    var body = pbody(
      '<div class="mid" style="padding:12px 0 6px"><a href="' + L('/so/') + '" style="font-size:26px;font-weight:bold;color:#006699;letter-spacing:5px;text-decoration:none;font-family:\'黑体\',SimHei">临 雾 搜</a> <span class="small">www.linwu-so.net.cn · 临雾人自己的搜索引擎</span></div>' +
      '<form method="get" action="' + L('/so/search.asp') + '" class="mid" style="margin-bottom:8px"><input type="text" name="q" size="40" value="' + esc(qv) + '"> <button class="btn btn-primary" type="submit">临雾搜索</button></form>' +
      tabs +
      (qv ? '<div class="path" style="border:1px solid #ddd">搜索 “<b>' + esc(qv) + '</b>”' + (cat && cat !== '全部' ? ' · 分类：<b>' + esc(cat) + '</b>' : '') + '，共找到 <b>' + shown.length + '</b> 个页面。用时 0.0060 秒。</div>' : '') +
      (r.note ? '<div class="notice">' + r.note + '</div>' : '') +
      (qv && shown.length === 0 && r.res.length > 0 && cat && cat !== '全部' ? '<div class="notice">该分类下没有结果，<a href="' + L('/so/search.asp?q=' + encodeURIComponent(qv)) + '">查看全部结果</a>。</div>' : '') +
      shown.map(function (x, i) {
        return '<div style="padding:8px 4px;border-bottom:1px dotted #bbb"><div style="font-size:13px"><b>' + (i + 1) + '. ' + A(x.u, soHl(x.t, qv)) + '</b> <span class="so-cat">[' + soCat(x.u) + ']</span> <span class="small">[' + A('/so/snapshot.asp?q=' + encodeURIComponent(qv) + '&n=' + (r.res.indexOf(x) + 1), '网页快照') + ']</span></div><div class="small" style="margin-left:16px">' + soHl(x.s, qv) + '</div><div class="small" style="margin-left:16px;color:#008000">' + esc(R.BASE + x.u.replace(/^\//, '')) + '</div></div>';
      }).join('') +
      (rel.length ? '<div class="so-rel"><b>相关搜索：</b>' + rel.map(function (k) { return A('/so/search.asp?q=' + encodeURIComponent(k), esc(k)); }).join(' ｜ ') + '</div>' : '') +
      '<p class="small" style="margin-top:12px">' + A('/so/', '返回临雾搜首页') + ' ｜ ' + A('/so/help/', '搜索帮助') + (qv ? ' ｜ ' + A('/www/', '临雾信息港') : '') + ' ｜ 本索引最后更新：1999-12-31 23:40</p>'
    );
    return R.era('临雾搜：' + (qv || '搜索'), R.hdr('so'), body, R.FOOT.so);
  };

  routes['/so/snapshot.asp'] = function () {
    var qv = (Q.q || '').trim();
    var n = parseInt(Q.n || '1', 10) - 1;
    var r = soResult(qv);
    var x = r.res[n];
    if (!x) {
      return R.era('临雾搜 · 快照不存在', R.hdr('so'), pbody('<h1 class="eh">临雾搜网页快照</h1><div class="err">找不到该页面的快照。索引可能已过期。</div><p>' + A('/so/', '返回临雾搜首页') + '</p>'), R.FOOT.so);
    }
    var body = pbody(
      '<div class="mid" style="padding:10px 0 4px"><a href="' + L('/so/') + '" style="font-size:22px;font-weight:bold;color:#006699;letter-spacing:4px;text-decoration:none;font-family:\'黑体\',SimHei">临 雾 搜 · 网 页 快 照</a></div>' +
      '<div class="path" style="border:1px solid #ddd">快照来源：搜索 “<b>' + esc(qv) + '</b>” 第 ' + (n + 1) + ' 条　｜　快照时间：1999-12-31 23:40:00</div>' +
      '<div style="padding:10px 6px"><div style="font-size:16px"><b>' + soHl(x.t, qv) + '</b></div>' +
      '<div class="small" style="color:#008000;margin:3px 0 10px">' + esc(R.BASE + x.u.replace(/^\//, '')) + '</div>' +
      '<div class="notice" style="margin:0 0 10px">' + soHl(x.s, qv) + '</div>' +
      '<p>本页为临雾搜自动抓取的文字快照，仅供在索引失效或原页面无法访问时参考。快照不包含图片、脚本与浮动广告，内容以抓取当时为准。</p>' +
      '<p class="small">快照生成时间：1999-12-31 23:40:00　｜　索引节点：LWS-01（临雾电信信息中心）</p>' +
      '<p>' + A('/so/search.asp?q=' + encodeURIComponent(qv), '返回搜索结果') + ' ｜ ' + A(x.u, '查看原页面') + ' ｜ ' + A('/so/', '临雾搜首页') + '</p></div>'
    );
    return R.era('临雾搜网页快照 - ' + x.t, R.hdr('so'), body, R.FOOT.so);
  };

  routes['/so/error.asp'] = function () {
    var body = pbody('<h1 class="eh">临雾搜 · 查询出错</h1><div class="err">您的查询未能完成：关键词包含暂不支持的字符，或搜索服务正在维护。<br>错误代码：LWS-0000</div>' +
      (Q.q ? '<p>出错关键词：<b>' + esc(Q.q) + '</b></p>' : '') +
      '<p>您可以 ' + A('/so/', '返回临雾搜首页') + ' 重新搜索，或试试更短的关键词。</p>');
    return R.era('临雾搜 · 查询出错', R.hdr('so'), body, R.FOOT.so);
  };
  if (window.__LW_CHUNK_READY__) { var _cb = window.__LW_CHUNK_READY__; _cb(); }
})();
