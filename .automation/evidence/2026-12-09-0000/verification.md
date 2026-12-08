# 本轮功能与验证

新增历史查询固定链接。查询提交和翻页写URL；初次打开、刷新、前后退用同一恢复路径。
默认日期首次按bounds.maxDate选定后明确写入，不随后续新日期漂移。
固定入口采用原生链接 target=_blank，可用浏览器复制链接地址，未添加clipboard实现。

## 本轮实际验证，按来源分列

- core.json：18项原生行为检查通过，Runtime异常诊断为空；不另把行数/API count计为检查。
- 真实日期键盘07→06、选择总分、输入Jipper/Enter、原生翻页与查询。
- 真Page.reload前后以performance.timeOrigin确认新文档，再采集完整DOM。
- 原生固定入口鼠标打开新文档，完整查询/表单/行序列一致。
- Windows系统rawKeyDown/isSystemKey且Page.bringToFront后，真实Alt+Left/Right恢复页1/2。
- 前后退不新增history；相同条件重查不增历史；新提交清page回1。
- 草稿姓名UNSUBMITTED/指标rankedScore不改变链接；翻页仍请求已提交generalScore/空姓名。
- 三次独立公开GET均credentials:omit/HTTP200，完整必要字段逐条对照DOM。
- 2026-12-06/generalScore/Jipper：1行，历史名次2、玩家25。
- 2026-12-06/generalScore/全部：第1/2页各20行完整同序；count3874。
- 独立预期只根据原始id/name/两个historical字段作字符串映射，不导入任何生产函数。
- GET准确URL、必要原字段、每个步骤完整DOM序列与URL/表单/入口存在core.json。

- edges.json URL打开边界：7项通过，属受控Page.navigate打开链接；不是原生表单交互计数。
- 非法metric/page、query去首尾空白；page99在单结果集合夹为1，URL与入口同步规范。
- 无匹配集合page5夹为1且query保留；显式空/非法日历日/早于min/晚于max不发列表请求。
- edges.json受控网络失败：4项通过；bounds一次Failed→原生retry恢复原固定查询。
- 列表一次Failed保留尝试URL/入口，原生retry成功且history长度不变。
- edges.json受控响应时序：2项通过；暂停真实HTTP200页2响应，真实Back恢复页1后再释放。
- 释放后完整DOM/标题/状态/URL/入口不变；未伪造payload。
- 不把边界/失败/响应时序叠加为原生18项的通过总数；Runtime诊断与静态检查另列。

## 公开研究和前后效果

research.json是本轮新空profile/独立匿名context官网首页→Leaderboard→See the past→键盘Jipper。
官网URL仍/leaderboard，07日期一结果；主动bounds/generalScore GET与自动默认请求按阶段分列。
自动请求不声称omit；没有点击登录/Sign in/Connect/OAuth/SSO、读取旧profile/Cookie/token/认证响应。
21点研究只作背景，此次未把继承数据算新跑。
before.json/local-before.png是本轮改动前真实总分/Jipper→刷新丢失条件的证据。
local-fixed-query.png是改动后06日期/总分/Jipper固定查询结果。
local-restored-page2.png是实际页2刷新后结果。
local-390-fixed-query.png与viewport.json是完成态390×844桌面Chrome CSS视口，scrollWidth390。
core中另有原生Tab/Enter固定链接入口通过；CSS视口不称手机OS实机。

## 精简、格式与静态检查

final-review.json：静态/格式/保护检查通过，独立列示，不计原生行为。
复用common.js fetchJson(omit)/renderPageNumbers与原metric/request token/校验/错误路径。
原表单提交体改为submitHistory，供提交与恢复共享；删除旧bounds最新日期赋值/requestSubmit分支。
一个URL序列化路径同步入口，一个恢复路径用于bounds完成和popstate；无第二页码状态/缓存/clipboard。
无确认未用分支可另删，不为了数量删除有用重试。完整生产diff已审。
assets/history.js +40/-7、history.html +1/-0、README +2/-1。
原三文件均无BOM、CRLF，改后仍无BOM且无裸LF；其余内容不重排。
VM编译history/common、16个静态ID唯一、git diff --check通过。
core/edges/before/research及诊断/资源脚本Node语法和导入使用检查通过。
移除诊断history-key-probe未用key导入与CDP未用tmp导出；驱动失败只修Temp脚本。
attempts.json列研究序列化、初始DOM等待、日期分段、快捷键前台、shell/PTC语法及截图时序问题。

## 保护和资源

STATE全程只读，每段≤200行、核完整且无>2000长行再JSON.parse；所有产品写之前复核授权/main/live。
HANDOFF原145081bytes/SHA61b6c3d171d9e5c5ca44b3da751e64e7773c70dbea1884a03156b2e6bea13c56完整Temp快照。
final-review中52个非STATE受保护成员metadata/hash一致；.mnemon仅hash不读正文/写/stage/恢复。
资源marker tuf-20261209-0000；Chrome34968 parent26992、server26992 parent32320。
创建UTC分别2026-12-08T16:05:11.4256360Z、16:05:11.3262050Z，9629/8329 owner已核。
resources-before-close.json保存精确root与后代身份；resource-close.json中contextsBeforeClose=[]。
Browser.close已ack、专属server shutdown HTTP200，server job exit0。
resources-final.json确认原已知PID全无、marker资源0、两端口监听0；Temp/profile保留不复用不删除。
短前台进程未逐个提前抓OS创建时间，只保留工具退出回执；不碰旧unknown job/Harness/SearchFilterHost。
无terminal/委派/goal/schedule变化；已有origin不问建仓。
cognition_scan/update_entries/remove_entries/verify不在SDK，available=false、alignedClaimed=false，不写保护.mnemon。

系统剪贴板payload/fallback、浏览器菜单实际复制、手机OS和Pages部署未验证。
push只表示Git交付；最终SHA与实际commit/push/live参数/exit/stdout/stderr放本轮Temp回执和closing。
