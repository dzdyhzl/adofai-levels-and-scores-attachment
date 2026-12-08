# 02:00 验收与边界

本轮完成一项NEW：历史榜指定页直达。请按scenario.md复核编码前场景；before.json与local-before.png为改前，不算改后验收。

## 实际通过分组

- core.json：29条检查 = 28条行为 + 1条运行异常诊断。9组本轮独立公开GET均显式credentials:omit、HTTP200；完整有序DOM/预期分别为20、20、14、14、14、20、20、1、0行。raw必要字段id/name/historicalRankedScoreRank/historicalGeneralScoreRank逐条保存，不导入生产过滤/排序/日期函数。
- 核心真实操作：鼠标按钮从第1页直达80；完整Enter直达194末页；同页Enter实际新增一次请求但history长度不变。空/0/-1/2.5/195均实际填入并点击原生submit，校验无效、无新请求、URL和全部20行不变。草稿metric/name保留，结果与固定链接仍归已提交generalScore/空姓名。
- 真reload以performance.timeOrigin确认新文档；固定链接为真实鼠标target=_blank，新target独立完整14行。reload使用CDP Page.reload；初始基线URL为受控Page.navigate，不把所有准备动作称原生。
- 实际查询姓名a使页数194→79（1568人）；前一天保提交条件并回1（1562人/79页）；Jipper单页、无匹配空页隐藏pager，max均更新为1。原有日期导航只回归这一条相关路径，不重跑全部旧矩阵。
- edges.json：8条检查 = 7条混合补充行为 + 1条运行异常诊断。两个浏览器历史恢复是Page.navigateToHistoryEntry，完整20/14及输入80/194相同，明确为受控browser history；日期草稿是受控DOM置2026-12-04后原生跳页，不能称日期原生输入验收。
- 页数收缩是受控响应：两个真实HTTP200响应分别offset1780/20，原count3874；用CDP改为count21，第一结果空、第二保留真实raw第一行。原始字段和fixture分别保存；现有夹取把URL/固定链接/输入/提示同步至page2/max2，完整1行相等。不称上游自然发生的count变化。
- 网络失败为Fetch.failRequest Failed，清行/隐藏pager/错误提示；实际重新查询恢复真实第1页。390×844是桌面Edge的CSS视口，原生Tab聚焦jumpBtn、Enter直达80，完整20行与本轮raw同序，scrollWidth380≤390；不是手机OS测试。

共35条行为和2条运行诊断；静态审核、截图、公开研究、失败尝试均不并入35。最终core/edges无运行异常。lead已独立按原字段重算9组公开GET、20个核心实际快照及7个补充快照，原始有序序列相等。

## 精简与检查

产品仅history.html +10/-1、assets/history.js +11、README +1；复用唯一loadHistoryPage/submittedHistory/historyRequest、原URL/夹取及renderPageNumbers与jumpRow样式。原生form required/min/max/step承担输入约束，没有新页码状态、缓存、请求管线、依赖或兼容层。相关代码无确认失效或未用分支需要额外删除；未用的旧Temp close脚本不属于产品。

final-review.json静态14项通过：两个JS编译、静态ID唯一、表单/label/约束与单一查询入口、8份当时JSON正常分行检查。本轮定向working diff --check及node --check通过；全局working diff --check报告受保护旧HANDOFF第447行末尾空行，未改旧段。提交前再定向检查暂存白名单。

## 失败与未验

attempts.json及jobs.json分列真实失败和退出；core-attempt文件不能当最终通过。原始大研究/诊断字节保留Temp，必要字段精简前后hash见final-review；不通过生产guard修驱动。

未验证：系统剪贴板payload/菜单实际复制、手机OS/系统日期picker、Cloudflare Pages部署；未重跑无关标签/实时榜/详情全矩阵和全部旧历史竞态。推送不代表部署。

本轮仅新空profile和独立匿名context；不点击Sign in/login/Connect/OAuth/SSO，不读旧profile/Cookie/token/认证响应。官网自动limit30请求为browser default；主动GET才显式omit。research.json保留混合network观察的来源局限，不能把它们都说成omit。

STATE始终只读。cognition_scan/update_entries/remove_entries/verify未在SDK提供：available=false/alignedClaimed=false，不为此读写保护.mnemon。
