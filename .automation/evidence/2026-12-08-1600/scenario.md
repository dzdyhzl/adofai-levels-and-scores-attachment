# 2026-12-08 16:00 编码前场景：详情准度百分数区间

worker：tuf-20261208-1600；固定 xingchi / gpt-6.1-sol / max；独立完成。记录于2026-12-08本轮编码前（Asia/Shanghai）。

练习者查看 BIKE 的通关，想只看达到99%或97%–99%的记录，并组合原速/加速、ScoreV2和玩家条件。现有准度仅可排序，无法排除区间外记录；15点速度范围、旧ScoreV2范围和best模式均为既有能力，不算本轮NEW。

全新系统Temp空profile与独立匿名context访问 https://tuforums.com/levels/2059 ，真实鼠标关闭Hide Reclears、点ACC，键盘检索iri1a1c。官网显示99.07%和97.27%；主动公开GET https://api.tuforums.com/v2/database/passes/level/2059 显式credentials:omit，HTTP200共77条，#3930 accuracy=0.9907259354013431、#10995=0.9726910828025478。页面称Accuracy，并未提供准度范围；不冒称官网已有范围，也不将所有accuracy先验重命名XAcc。自动页面请求使用浏览器默认，未读任何会话/认证响应，未操作登录/Connect/OAuth/SSO或复用旧profile。

验收契约：

- 新增minAccuracy/maxAccuracy百分数输入；99表示99%，比较接口accuracy乘100后的原始数值，不按官网两位或本地四位显示取整。闭区间、单边可空、双空兼容旧集合；0、负阈值及有限小数可表达，不加未经证明的0–100硬限制。
- 有边界时排除缺失/null/空/非有限准度；矛盾区间保留输入并明确无匹配。非法/非有限URL回空，有效规范化，0保留。
- 完整有效记录→当前四字段排序→可选每位玩家best代表→玩家AND ScoreV2 AND速度AND准度→20条分页。best不改为区间内最佳；清玩家保留全部范围；四张全局卡保持全量。
- 复用既有控件字典、有限数值函数、唯一范围循环、URL/history/share及样式。变更回首页；真实输入、精确端点、上下单边、多条件、best代表、空结果、非法URL、刷新/新文档/历史、窄屏键盘操作均需验证。
- 独立Python Decimal从本轮公开必要字段计算完整有序ID与人数，不调用产品函数；受控缺失/0/负/高精度样例与公开数据分列。布尔pass按实际执行计数，不把静态/guard/继承或失败重跑当新行为。
- 实现后及提交前删确认冗余，保持BOM/CRLF；相关检查通过后定向提交推送origin/main。STATE lead独占、.mnemon只核元数据/hash，保护基线不混入提交。Pages部署未核不称成功。
