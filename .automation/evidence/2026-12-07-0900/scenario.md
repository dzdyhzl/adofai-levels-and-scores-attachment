# 09:00 场景与实现前契约（2026-12-07）

- 工作者：tuf-20261207-0900；实际路由 xingchi / gpt-6.1-sol / reasoning_effort=max。起点 main cb6b95006abb2acf259e310228cc29d0ee371985；仅指定初始化资料与 .mnemon 未跟踪，未改动。
- 使用场景：查询 BIKE 的达标记录，例如 ScoreV2 ≥800 或 250–300，再与玩家姓名/#54、全部/当前排序最佳组合，分享给他人或刷新复现。此前只有原精度显示/排序，不能直接找分段；02–08姓名、URL、best和排序不重复计为新增。
- 公开依据：全新系统Temp Chrome profile，https://tuforums.com/levels/2059 实际鼠标点输入并键入 iri1a1c、Enter、切 Hide Reclears 与 SCR。官网观察到姓名查询、四排序及重过开关，未发现详情分数区间输入；此区间是本地实用扩展，不称原站已有。官网 Hide Reclears 固定偏向较高分，与本地已约定的按当前排序取首条不同。未进行Sign in/Connect/Where am I?/OAuth/SSO或其他登录，不读会话响应及已有profile。
- 本轮主动 GET https://api.tuforums.com/v2/database/passes/level/2059 使用 credentials:omit，HTTP200，77条；#54 的 #3930 ScoreV2=823.538/speed=1，#10995=253.981/speed=1.5，本轮重新采集于 public-api.json，非复抄历史。完整有效性仍为 !isHidden && !isDeleted && !isDuplicate。

## 唯一数据流与精确行为

1. 完整有效记录 → 唯一当前比较器排序（ScoreV2→accuracy→speed→time 的已启用字段，缺失后置、同序ID升序）→ all直接保留 / best每位playerId取首条 → 姓名与ScoreV2区间AND → 20条分页。**best筛选的是已选代表是否达标**；不会为让玩家留在结果里重新从区间内挑替代通关。例：#54 best + Score降序 + max300 得0；同条件Score升序得253.981；all + max300得253.981。控件提示明确这一点。
2. 下限/上限均包含端点，独立可空；数值0有效，允许负数及小数。不擅自交换矛盾上下界；min>max保留输入、显示明确空结果。任一边生效时缺失/空/NaN/Infinity的记录不匹配；双空恢复旧视图（仍保留其他条件）。四个全局卡片始终在完整有效集合上计算，不随本地条件变动。
3. 原生number输入step=any，无min限制；空/非法/非有限URL值回空；URL采用HTML十进制数字语法（可负号、小数、指数；拒绝十六进制/Infinity/NaN/杂字）；有效值规范化为String(Number(value))。交互中的原生未完成数字不被作为0；不添加持久草稿副本。
4. URL新参数 minScoreV2 / maxScoreV2，双空默认省略；0保留。其余player/records/四排序/page复用现有编解码、分享/手动链接/历史路径；保留ref、合法returnTo及无关参数/当前锚点，复制当前视图仍使用#passesPanel。实时视图不是冻结快照。旧无区间链接、默认all和四卡保持旧语义。
5. 姓名和任一区间输入变动回首页；一次连续聚焦输入合并为一个历史步骤，blur结束该步；清除姓名仅清姓名、保留区间/模式/排序并聚焦姓名。不添加清除全部条件状态。模式/排序仍回首页。
6. 区间控件复用现有样式/数值解释/比较器/代表/集合/分页，不新增依赖、接口、缓存或状态框架；与相关代码一并检查冗余。复制回执若视图已变化，不显示旧提示/旧手动链接；异步加载恢复最新URL。

## 验收条件

- 本轮真实完整77条与独立计算逐页核对区间内/外、800以上、250–300、相等端点823.538、250–1500多页；有效记录和61玩家重新计数，#54不同模式/排序与姓名AND、空结果/清除分别核对。
- 原生输入0、负数/小数、空、矛盾、非法URL、超页/旧链接默认；缺失/0/NaN/Infinity另用构造计算样例，明确不冒充上游真实记录、不mock上游。
- 实际复制→Ctrl+V读回→新标签逐行逐单元格，禁缓存刷新等待新performance.timeOrigin；前后退与连续输入合并；真正剪贴板权限拒绝后手动聚焦全选；390px无页面横溢、原生键盘可操作。
- 实际异步加载与旧剪贴板回执时序相关检查；适当搜索/排名分享相邻回归；语法、最终diff和定向stage检查通过后再提交。
- 功能/证据commit push真实完成后写HANDOFF再单独commit push；记录完整SHA、两次exit/回执、ls-remote与0/0，关闭并核对本轮所有自有job/PID/端口。Cloudflare Pages未实测不称部署成功。
