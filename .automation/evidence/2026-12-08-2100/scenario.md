# 21点 NEW：历史玩家名次查询

- worker：tuf-20261208-2100；固定 xingchi / gpt-6.1-sol / max；独立完成。
- 场景：玩家想按接口日期复盘某玩家当时的排位分名次或总分名次，并翻页查看该日期榜单。当前实时排名页不能选择历史日期，19点候选未交付。
- 本轮依据：全新空 profile / 独立匿名 context，以真实鼠标从官网首页进入 Leaderboard，再点击 See the past；历史模式默认日期2026-12-07，真实姓名输入Jipper得到1条。尝试点击2026-12-06时间轴没有改变选中日期，明确不计日期切换成功。新公开 bounds / history GET 均显式 credentials:omit、HTTP200。

## 精确语义与范围

- 独立 history.html，从 ranking.html 导航进入，复用 common.js 的 API_BASE、fetchJson、renderPageNumbers 和共享样式；不改实时排名筛选/URL/cache，也不改详情管线。
- 日期默认为 bounds.maxDate，仅接受真实日历日期及接口 min/max 范围；用户点击查询或按Enter后生效。指标为 rankedScore / generalScore，固定 order=asc，即历史名次数值从小到大；服务端每页20人，姓名按公开接口 query 语义，不宣称与现有本地name-only/#ID匹配完全相同。
- 只显示 historicalRankedScoreRank 或 historicalGeneralScoreRank、公开玩家ID和当前公开名称。绝不把 rank、rankedScoreRank、当前分数/准度/通过数作为历史统计。名称不保证为当时名称；范围为历史接口返回的完整公开集合，不冒称官网默认hide范围。
- 页面称“接口日期快照”，不宣称UTC日终或重建时刻。结果标题固定关联发出的日期/指标/姓名，不边改控件边用新值解释旧响应。编辑控件后需重新查询，翻页仍使用已提交条件。新查询清空旧结果，最新请求序号隔离过时成功/失败响应。
- 失败明确提示，保留查询输入可重试；空结果说明无匹配；bounds失败提供重试入口。历史页面本轮不实现URL状态/分享/缓存。

## 独立验收

1. 原生输入日期2026-12-06并查询；保存准确公开GET URL/status/omit和20条完整DOM ID/历史名次，与另行主动GET返回逐条比较，不调用产品函数计算预期。
2. 原生下一页保存全部20条ID/名次；另一指标及Jipper查询核历史字段，特别2026-12-06 Jipper两历史名次1/2。
3. 空姓名不限、无匹配姓名、空/越界/非法日期、请求失败后重试、已提交条件与编辑控件分离、受控延迟响应的最新结果归属。
4. 390px桌面Chrome CSS视口原生键盘操作可用，无页面横溢；历史入口和返回实时榜单，原scope/姓名/范围/清除的必要回归。
5. 实现后及precommit审完整diff/冗余、JS编译与唯一ID，保留既有BOM/原行尾。只定向stage本轮产品/README/2100证据，保护52成员及HANDOFF原139494字节前缀。

## 交付边界

官网自动请求为浏览器默认，主动GET才称omit；禁止登录/Sign in/Connect/OAuth/SSO及认证接口。历史字段不等于分数重建。截图/静态检查/失败尝试不计行为断言，count不当通过数。390px不是手机OS，push不等于Pages部署。
