# 2026-12-08 01:00 编码前场景契约

worker tuf-20261208-0100；provider=xingchi / model=gpt-6.1-sol / reasoning_effort=max，独立完成。起点 main 40df6ba3d1eff3568efa369c16268a9fe1f43951，STATE只读。

## 场景与历史差异

练习者想寻找公开 Universal Passes 累计统计在 10–50 之间的玩家，再按地区、姓名或旧通过数条件缩小，并分享相同实时视图。旧榜单已有 Universal 排序，17点已有 totalPasses 区间，均不能排除 Universal 统计落在区间外的玩家。本轮新增的是筛选玩家集合的维度，不把既有排序、scope、URL、清除或分页计为NEW。

## 公开依据（先于产品编码取得）

- 新系统Temp空Chrome profile-new + Target.createBrowserContext，https://tuforums.com/leaderboard 原生鼠标 Filter → 原生键盘 Universal / Enter → 鼠标 Add Filter → 原生键盘 Min10 / Max50 / Tab，chip实际为10–50；自动公开请求 filters.universalPassCount=[10,50]，官网默认 isBanned/hide。自动请求按浏览器默认，不声称全站请求无Cookie；不读认证响应、Cookie/token、已有profile，不点击登录/Connect/Where am I。
- 官网原生 number min0/max160/step1，名称 Universal Passes；实际字段 universalPassCount（不是候选猜测名 totalPassesUniversal）。另主动GET显式 credentials:omit，39页3881唯一玩家；0–160全部整数，3193个0、当前未见缺失。3829人与totalPasses不同：Jipper为160对253，Kekman301为95对144。公开10–50请求count209；须继续取完分页并独立核集合，不把首100条当209全部。
- 证据 official-universal.json、public-snapshot.json、official-universal-range.png；原始完整响应留本轮Temp/public-raw.json。字段只按官网公开累计计数使用；不推断独立谱面数、近期活跃度、全谱系完成度或具体去重规则。0/缺失防线需另以构造边界验证，当前样本无缺失不代表以后没有。

## 产品契约

1. 新增 minUniversalPassCount/maxUniversalPassCount，上下界闭区间、单边可空、双空保持旧默认/旧URL结果；直接比较公开原值，不乘百分比、不取整。0有效；有限小数和负阈值沿用原范围规则。
2. 有边界时排除缺失/null/空白/非数值/非有限字段；下限大于上限保留输入且无匹配；非法/空/非有限URL参数恢复空，有效数字规范化并保留0。
3. 顺序不变：scope → 所有数值范围AND → 唯一sort → 榜内position → country/name/#ID → 50人pager。位置不是官方rank；旧 totalPasses 与新统计分别AND，不把地区或姓名提前以改变位置。
4. 控件切换回第1页；新增两个ID自动进入原 boardInputs/defaults/history/分享/清除，保留无关query与hash。清姓名保留范围，清除筛选清全部十四边界并保留scope/排序，回首页、清jump、焦点回姓名；重复清除不新增历史。
5. 原复制流程成功或拒绝按实际记录；手动focus/select不称系统剪贴板粘贴。分享新文档、刷新、历史回退/前进均需恢复新控件及实际独立行序。连续输入沿用原400ms合并。
6. 复用现有RANGE_FILTERS、slimPlayer已保留的字段、5分钟cache、唯一filter/sort/pager、CSS与事件，不新增缓存/兼容层/状态copy/重复管线。保持HTML UTF8 BOM、HTML CRLF/JS裸LF分区及README CRLF。

## 验收

- 改前保存既有public/CN/a/totalPasses排序第2页50行（如结果不足按实选），改后相同旧URL逐cell不变；新10–50对独立公开快照Python Decimal过滤的ID/位置，完整多页及单边、0–0、相等端点、矛盾、小数、无排序、页码夹取。
- 组合两个scope、旧通过数/ScoreV2/平均XAcc范围、地区unknown/CN、姓名/#ID，验证位置先后；主动公开10–50和0–0等GET与独立快照集合对照。
- 真实鼠标键盘输入/清姓名/分页/一次清除、URL分享新文档/刷新、受控Page历史、连续输入历史；390×844桌面Chrome原生Tab/输入/Enter/焦点与文档无横溢，不称手机OSpicker。
- 构造缺失、0、小数、空白、NaN/Infinity边界单列，不与上游数据混称；行为断言去重、诊断另列，未触发guard记skip，未运行不算pass，不累计失败重跑/截图/syntax。
- 实现后与提交前冗余审查、必要脚本语法/静态ID唯一/格式/final diff/staged --check，按授权定向commit/push并保存真实完整回执；Pages未实测不称部署成功。
