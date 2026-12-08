# 00点编码前场景：历史查询固定链接与浏览器恢复

worker: tuf-20261209-0000；实际 xingchi / gpt-6.1-sol / max；本人完成，不委派。
起点 main/live: b23a8d2f8b913b493a4c9d98b5eeb9dfe92a17f0。

## 公开依据和已有差异

- 新空Chrome profile/独立匿名context，首页鼠标点击 Leaderboard → See the past。
- 键盘输入Jipper，官网2026-12-07快照1条，地址仍 https://tuforums.com/leaderboard。
- 主动 GET /v3/players/leaderboard-history/bounds，credentials:omit/HTTP200。
- minDate=2019-11-01、maxDate=2026-12-07。
- 主动 GET 日期07、metric=generalScore、query=Jipper、offset=0、limit=20，omit/HTTP200。
- id=25/name=Jipper/historicalRankedScoreRank=1/historicalGeneralScoreRank=2。
- research.json保存准确URL，官网默认请求与主动omit分列；不推断官网都omit。
- 21点已有日期/两指标/姓名query/20人服务端分页/失败重试/迟到请求隔离，不重算NEW。
- 旧历史页无URL/share/恢复；before.json本轮真实generalScore/Jipper查询后刷新丢失条件。

## 用户场景和新增能力

玩家按2026-12-06总分名次查找Jipper，收藏/分享查询，或翻到第2页后刷新/后退继续浏览。
新增已提交日期、指标、姓名、页码固定URL，刷新/新文档/前后退恢复和原生固定链接入口。

- date=YYYY-MM-DD始终写入；缺省首次读取bounds.maxDate后固定，不随以后最新日期漂移。
- metric=generalScore，否则默认rankedScore并省略；query为trim后公开姓名。
- page正安全整数，1省略，非法回1，超页回末页；保留其他参数/hash。
- 编辑须提交；草稿不进入链接，翻页沿用已提交条件；新提交回第1页。
- 原生“打开固定查询链接”可新标签打开或浏览器复制链接地址；不增加剪贴板实现或缓存。
- 无效/空/越界显式日期明确提示，不发历史列表请求，不偷偷切到最新日期。
- 请求失败保留查询URL；相同条件重查不增加重复历史。
- 日期仅接口快照，不冒称UTC日终；只用两个historical名次字段与当前公开名称。

## 验收

1. 新页重做before原生查询刷新，确认条件和完整DOM序列恢复。
2. 日期06、总分、Jipper真实查询，独立public GET完整必要原字段逐条对照DOM。
3. 原生翻页/刷新/新文档/Alt+Left/Right恢复20行完整序列、表单和URL。
4. 未提交姓名/指标后翻页仍用已提交条件；入口鼠标/键盘打开同查询。
5. 非法metric/page、超页、空结果、无效显式date、bounds失败重试直接验证。
6. 真实HTTP迟到响应在前后退后不能覆盖新视图；受控DOM/响应时序/失败分列。
7. 390 CSS视口键盘可用且无页面横向溢出，不称手机OS。
8. 冗余/BOM/行尾/VM语法/最终diff审阅，精简后必要验证、定向commit/push。

STATE只读；HANDOFF原145081bytes已Temp完整快照，仅末尾追加且不stage。
53旧未跟踪成员和.mnemon只metadata/hash保护，不读记忆正文或写接口。
系统剪贴板payload/fallback、手机OS和Pages部署未跑即明确未验。
