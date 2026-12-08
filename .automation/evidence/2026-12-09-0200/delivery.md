# 02:00 交付摘要：历史榜指定页直达

历史总分榜在本轮公开查询中有3,874人、194页。原第1页只有相邻页与首末页入口；现在输入80后点击“跳转”或Enter即可直接查询第80页，并看到当前页及总页数。空、小数、非正及超页输入被原生校验阻止；查询条件草稿不会悄悄改变跳页结果。

编码前场景见scenario.md（真实创建UTC2026-12-08T18:10:38.6743571Z；首次产品编辑前守卫UTC18:11:08.3503879Z）。历史日期/指标/姓名查询、固定链接及四日期导航为既有能力，不重复算NEW。

最终验收见verification.md、core.json、edges.json：28条核心行为 + 7条混合补充行为通过，另2条运行异常诊断通过；9组本轮omit/HTTP200公开GET完整原字段/预期/有序DOM已保存。第80页20行首历史名次1570，末页14行存在并列3836，均保留接口历史名次，不按行号重算。

产品最小改动为history.html +10/-1、assets/history.js +11、README +1，复用唯一查询/提交条件/URL/pager与原生约束，无第二页码状态或缓存。相关精简后必要检查通过；全局旧HANDOFF末尾空行诊断单列，本轮定向working check通过。

研究、改前、桌面入口、390CSS截图与失败记录均在本目录。resources.json记录r1精确身份核对后的context dispose、Browser.close与专属shutdown确认；jobs.json记录9个本轮后台job全部结束，旧初段静态服务favicon exit1及无正常close确认边界保留，不冒充退出0。Temp/profile保留不删除不复用。

保护：原54成员全在，启动53同仅STATE变化；提交前52同，STATE由lead维护，.mnemon索引外部变23736bytes/SHA6986f0fc604e79adcc24449c12279f42f39c932f2f7808857dda00015cb03754，新增tuf-56026588.md（5223bytes/SHA85aaad11fcf247f900b1254ebbde439dab0e32fbffcd29998ec0e75a558d8917），source unknown；仅metadata/hash，不读记忆正文/写/stage/恢复。HANDOFF原157084字节完整快照hash一致，只在交付后末尾追加，整个不stage。

Git交付策略已获授权commit_and_push origin/main。本摘要写入时尚未执行commit/push；拟提交消息为feat: jump directly to historical leaderboard pages。确切白名单、唯一真实args/exit/stdout/stderr及最终完整SHA由本轮Temp/git-receipts.json与最终closing提供，避免自身SHA循环提交。Pages部署未验。STATE不由worker写；cognition SDK unavailable/alignedClaimedfalse。

去重待办按价值：同一ID两日期名次对照（先核缺席与并列语义）；公开完成记录按日期浏览。指定页直达、固定链接、日期导航移出待办；不重复标签/实时榜/详情已交付筛选。
