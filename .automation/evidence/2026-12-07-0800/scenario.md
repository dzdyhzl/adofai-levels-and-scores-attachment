# 08:00 编码前场景与验收契约

- 工作者 tuf-20261207-0800；实际路由 xingchi / gpt-6.1-sol / max；无后续委派。起始 main 432d7f26fe6b1cefb3c56b7cb12b6d2c683b0748；仅保护列表未跟踪，无产品改动。
- 场景：用户按姓名或 #ID、分数/准度范围、排序、第 N 页比较玩家，复制链接发给别人，或刷新、前后退后继续。改前姓名 a 第2页刷新后丢失，见 before.json/local-before.png。05轮只交付全榜姓名筛选；03/04只交付详情/搜索URL；本轮独立新增排名全视图分享恢复。
- 依据：全新系统Temp Chrome，官网 https://tuforums.com/leaderboard 真实鼠标键盘搜索Dehznik（3843→1，官方#138/搜索#1），展开排序与统计范围，实际Total Score升序请求sortBy=totalScoreV2&order=asc；Ranked score rank新增并填Min100。公开无flag榜单HTTP200/count3882。主动fetch credentials:omit；无登录、凭据读取或认证调用；官网自身启动session请求只记录URL不读取响应。

## 契约

1. 复用本页原全榜加载/5分钟sessionStorage缓存、比较器、四组范围、姓名匹配、每页50及分页；无新API、依赖或平行筛选。完整无flag榜口径不变，先范围与排序计算榜内位置，再姓名过滤；不得称官方排位。链接记录实时视图，不冻结数据或位置。
2. URL参数：player保留原输入（匹配时trim/忽略大小写，Unicode保留；#数字精确ID含前导零）；sortField沿用现有10字段，sortOrder=asc|desc|空，空明确不排序并保留原全榜返回顺序。默认rankedScore/desc省略，非法字段/方向回默认；当前已有方向选项补“无排序”。
3. 所有8个范围参数以控件ID保存：min/max RankedScore、GeneralScore、PpScore、AverageXacc。空/空白/非有限/非法数字恢复为空并在规范URL省略；有限数字（含0、小数、负值）保留数值；平均XAcc沿用百分数除100。上下界矛盾合法保留且AND结果为空，不交换/放宽。多个范围AND，不另建范围算法。
4. page为正安全整数；缺省、0、负数、小数、NaN、Infinity等回1，超实际页数夹取末页，无结果回1。恢复后规范化仅本页参数，保留ref等无关参数及原锚点；复制链接用#boardPanel，异步全榜加载并显示后定位。
5. 复制当前榜单链接应从已完成视图的URL获取；400ms输入草稿未应用前不改当次分享快照。加载中/失败隐藏榜单与分享，完整加载后按最新URL条件恢复，不写入不完整榜单成功状态。连续同一输入以首条push、后续replace合并历史；blur/清除/排序/翻页为独立步骤；popstate取消待执行防抖，restore用replace。
6. 保留“清除姓名”仅清姓名、保留范围和排序并回首页/聚焦；不新增不必要的清除全条件控件。分享成功实际Ctrl+V确认；真实clipboard权限denied后显示只读手动链接、聚焦并全选，Ctrl+C可复制。异步剪贴板结束时若视图已改变不显示过期成功/手动链接。
7. 验收分开记录：真实公开交互/API、真实本地浏览器（新标签逐行、禁缓存刷新并确认新timeOrigin、前后退、输入历史/加载中URL变化、复制/拒绝、原生键盘/390px），以及独立边界计算；不mock上游集合。相关回归详情ScoreV2/all-best和搜索URL。
8. 完成后冗余审查、保留BOM/混合原换行、不全文件格式化，精简后复验和逐段diff。核对enabled/deliveryPolicy及main/origin再定向commit/push；STATE/受保护资料不改。HANDOFF另提交；真实回执和资源退出交接，Cloudflare Pages部署未核验不得声称上线。
