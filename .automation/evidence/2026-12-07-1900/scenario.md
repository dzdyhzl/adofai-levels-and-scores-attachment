# 19点轮次编码前场景：一次清除排名筛选

身份 tuf-20261207-1900，occurrence=2026-12-07T11:00:00.000Z；基线 main 41380cbf3ce3d7dcc2ec91c2d5ffb59714f5f324。编码前创建，产品尚未编辑。

用户在官网默认范围、通过数升序下叠加地区 CN、姓名 a、五种数值的十个上下界，并翻到第2页；想重新浏览当前范围完整玩家。旧界面只有“清除姓名”，其余地区与十个范围必须逐项清空。新交互让12个独立控件的清除合为1次按钮激活，不重复计已有范围筛选、排序、scope或URL分享为NEW。改前完整50行及控件保存在本轮Temp before.json；将用旧原生流程验证各项仍需单独清除。

明确契约：新增“清除筛选”按钮，清空地区、姓名与RANGE_FILTERS的全部十个数值控件，回第1页并清空待填跳页框。保留榜单范围与排序字段/方向（含无排序）；这是当前口径的未筛选首页。可见说明明确“清除地区、姓名和所有数值范围，回到第1页；保留榜单范围与排序”。不使用含糊的“重置全部”。原“清除姓名”仍只清姓名。

默认与旧URL：完整公开范围、排位分数降序等原默认均不变；没有新增URL参数，也不改变旧链接解释。清除后删除地区/player/十范围/page参数，保留scope/sort、自定义无关参数与锚点。一次激活只产生1个历史步骤，Back/Forward恢复清除前后控件、页码与实际结果。无条件时按钮仍可用，用于回首页；已在未筛选首页重复按不改URL、不新增历史。每次激活后焦点回玩家输入，用既有live status说明完成，支持鼠标及原生Tab+Enter/Space。

研究依据：本轮全新系统Temp空Chrome profile和独立Target context访问 https://tuforums.com/leaderboard。实际键鼠输入Jipper、打开Filter Settings、选择Total Passes、填写范围并选South Korea；实际清除/排序结果另存official-interaction.json。官网自动资源可能包含自动session，不能称这些请求credentials:omit；独立公共GET均显式omit。独立GET39页3881玩家，默认公开范围3842，字段isBanned、country、name、rankedScore、totalPasses等仅公开资料。无登录、Where am I、Connect、OAuth/SSO操作；不读认证响应或已有profile/Cookie/token。

验收：

1. 与改前复杂URL的50行完整单元格一致；单独旧清姓名仍保留其余11控件。
2. 原生鼠标一次清除12非空控件、页码和跳页框，保留public/totalPasses/asc；新50行ID及榜内位置与独立公共快照的Python Decimal预期相等。比较实际旧12控件清除与新1次激活。
3. 真实浏览器历史Back/Forward、新文档分享及刷新，控件、页码、结果与独立预期对应；保留无关参数及锚点。
4. 完整范围默认排序、两范围无排序、矛盾/0边界空结果、无筛选页2及无条件重复清除；覆盖相关独特行为，不机械重跑历史十排序。
5. 桌面及390px用真实Tab/Enter/Space到达激活，焦点回玩家输入、完成消息可访问，无页面横向溢出。
6. 清除立即取消尚未执行的400ms输入debounce；清除后旧分享回调不得恢复旧手动链接。原生键鼠与受控URL/Debugger/CDP时序明确区分；真实clipboard permission按实际记录，不宣称未做的系统粘贴。

实现约束：复用boardDefaults、RANGE_FILTERS、resetPage和唯一render/URL/history/share流程；不增加第二过滤/排序/缓存/状态副本、依赖或无据兼容。保持BOM与原混合CRLF/LF。实现后及precommit各审冗余，精简后运行相关检查。完整加载前boardPanel隐藏，因此不伪称用户可在隐藏面板原生清除；异步验证集中于新增操作真实可触发的debounce/share风险。URL是实时视图，不冻结上游；push成功不等于Pages部署已核验。
