# 21点 NEW 验收与精简

- 最终行为断言30项通过：core.json 18、edges.json 8、visibility.json 4。后4项是CSS精简后的直接补验；不把API count、行数、截图或静态检查算成断言。core五组完整DOM序列20/20/20/1/0，与public-comparison.json五次独立公开GET逐条同；公共请求本轮跑、HTTP200、显式credentials:omit。
- 原生日期按键把2026-12-07改为2026-12-06；真实查询、下一页、指标选择、姓名与Enter；Jipper排位分名次1、总分名次2。编辑未提交的指标后翻页仍取已提交指标。异步验收暂停真实HTTP200的旧排位分响应，放行新总分响应后再释放旧响应，标题/行/状态完全相同，无响应假数据。
- 姓名无匹配、空日期/越界日期/非法日历日期（后3者受控DOM赋值后真实提交）、请求被控失败后原生重试、bounds读取失败后的原生重试均覆盖。旧实时入口scope=public、KR、#25、通过数下限100得到Jipper；旧一次清除保留scope并清筛选，新历史入口及返回实时榜单均原生点击。
- 390×844是桌面Chrome CSS视口；最终width=390、scrollWidth=390，Tab/Enter查询可用，截图已更新。未验证手机OS/系统剪贴板/Pages实际部署。

## 研究与证据分类

- official.json为本轮新空profile/独立context官网观察：鼠标首页→Leaderboard→See the past，Jipper姓名输入使3841当前默认范围转为历史默认日期2026-12-07的1条匹配。历史未搜索时3874，不等于当前官网默认3841。时间轴06点击未改日期，明确失败不计。官网自动请求用浏览器默认行为，不能称全部omit；主动GET才称omit。未点击登录/Sign in/Connect/OAuth/SSO，未读凭据。
- public-probe.json为本轮bounds、日期06首20和Jipper另一指标的必要原始字段。历史排名依据两个explicit historical字段；不拿普通rank/current分数作历史值。
- initial-review.json、precommit-audit.json为静态和保护观察；resources.json为自有资源起终观察；attempts.json为驱动失败及纠正。旧19点证据只是继承背景，不计本轮研究或测试。

## 最小实现与冗余复核

- 新history.html + assets/history.js + assets/history.css，旧ranking.html只增加导航一行，README只增加使用/语义段落。复用common.js现有API_BASE/fetchJson(omit)/renderPageNumbers；复用ranking.css的表单/面板/表格样式。已有代理允许/v3/players/，不改代理。
- 页面只保存已提交条件和请求序号两类必要状态；不另建缓存/URL/第二实时流程。指标描述同时绑定字段与标题；新请求清行，成功/失败/忙状态均检查序号。没有复制实时排名/详情完整集合→排序→best→条件→分页逻辑。
- 视觉发现共享#pager display:flex覆盖hidden，精确增加historyPage的[hidden]显示规则；四项补验使用computed style，避免只检查hidden属性。
- VM语法通过、15个ID唯一、JSON全部格式化且每行<2000字符、完整产品diff和无死导入/失效分支/重复状态已审。旧ranking原BOM[239,187,191]和原全部字节仅插入导航，README原BOM/CRLF保留；新文件不继承其他产品改动。

## 保护与资源边界

- 起点main=3d11c2d2037cd4a144c1b28471b2ab582ae5275d。HANDOFF原139494字节/SHA1165828b0233b85338def87195477c6ee06e6e905159a2cabb7fce27b43c01d8已Temp快照，precommit前仍完全相同；本轮只在末尾追加且不stage。
- baseline52项：初次非STATE全部同；预提交时50项同，STATE由lead维护变化，.mnemon/documents/index.json外部变化为length21076/SHA3e8b4c828152ec04ef969f86fbe8c3492e0824c2587079f9b945d93ea0097427，并新增.mnemon/documents/active/tuf-api-4fda18f8.md length8166/SHA4bcb2bfda29d97d03a17140cfdde71a12c53ff1291a34c00ab436283351c2d85，source unknown。不读记忆正文、不写/恢复/stage；52原成员无丢失。
- Chrome31672创建2026-12-08T13:11:17.9324920Z、server42952创建2026-12-08T13:20:18.6967120Z，marker=tuf-20261208-2100-c48a；自有7contexts全部dispose、剩余0，Browser.close已ack，静态server自有关闭路径HTTP200后job exit0。末态已知PID0、marker0、9618/8318监听0、pending0；全部4个promoted jobs已收退出。本轮0terminal/0委派/0goal/schedule。Temp/profile留存不删除不复用。
- 短前台驱动/git有工具退出回执，未逐一取OS创建时间；没有触碰用户浏览器/Harness/SearchFilterHost/旧unknown job。
- cognition_*不在SDK，无法执行scan/update/verify，未为对齐而写保护.mnemon。已有origin不询问建仓。
