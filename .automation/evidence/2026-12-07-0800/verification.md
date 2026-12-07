# 08:00 排名视图分享与恢复验收

本轮新增排名页完整视图URL分享与恢复；05姓名搜索、03详情URL和04搜索URL不重复计为新增。改前姓名a、第2页刷新丢失；改后复制/新页面/真实刷新均恢复同50行、榜内原位置和全部条件。

## 最终结果

最终 **63/63**：`checks.json` 51项（50真实浏览器/公开数据 + 1改动脚本语法），`loading-checks.json` 3项真实加载/网络失败，`stale-share-checks.json` 2项真实剪贴板时序，`regression-checks.json` 7项相邻功能回归。四组最终运行均exit0；不累计重复烟雾检查/重跑。无独立计算或mock数据；URL边界也在真实浏览器控件和真实3882人集合上验证。最后仅调整无排序提示文字，恢复原BOM/换行后复核脚本语法、真实第2页恢复、390px真实denied/全选并更新最终截图，计数不重复增加。

- 排名组最终job `pwsh-2a07684c5dad464b`：51/51，exit0。新CDP context，39批公开榜单请求全HTTP200，3882唯一玩家。
- 加载组最终job `pwsh-8302584d6e9e40c4`：3/3，exit0。Fetch真实暂停/失败请求，不伪造响应。加载中allPlayers=null、分享不可见、缓存空；往返后按最新TotalScoreV2升序/a/page2恢复并显示后定位；offset100连续两次真实Failed，显示加载失败且无部分榜单或缓存。
- 时序组job `pwsh-6383f417bd4f40ae`：2/2，exit0。真实navigator.clipboard granted/denied；CDP Debugger暂停await回执，期间恢复#00013，再继续；两条旧回执均不显示过期成功/手动链接。未替换clipboard、未mock。
- 回归最终job `pwsh-701c844aef474b5c`：7/7，exit0。详情#54 ScoreV2升序best=253.981/1.5×，降序best=823.538/1×，all两条；禁缓存新timeOrigin同URL同代表。搜索artistName=Camellia第2页20卡及禁缓存逐卡恢复。异常0。

## 真实浏览器使用效果

- 无flag完整榜3882、官方isBanned/hide3843范围不同。保留原“范围/排序→计算榜内位置→姓名”路径；Dehznik本地141、官网138，不把相关性#1或本地位置称官方排位。a第2页50行逐ID/位置对比改前一致，首行340 Laletix_位置145；复制到真正新标签后逐单元格相同。
- 默认省略、显式sortOrder=空保留原完整输入顺序、10字段升序禁缓存刷新（每次新timeOrigin）逐行一致。八个范围全部存取，0与空不同，百分数按原比例；多个范围AND、矛盾上下界保留并空结果。非有限/非法/空白范围清空，非法select默认；页码0/负/小数/NaN/Infinity/非安全整数回1，超界夹末页、无结果回1。Unicode、大小写、空白、#00013、负值/小数/指数数值均通过。
- 原“清除姓名”保留八个范围/排序、回首页并聚焦。前后退逐行恢复，连续同一姓名或范围输入只创建一次push/之后replace；前后退取消待执行防抖。ref与其他锚点保留，分享改用#boardPanel；完整加载显示后定位。
- 真正clipboard granted点击写入后Ctrl+V读回准确链接；真实permission denied后只读链接显示、聚焦、全选，Ctrl+C后Ctrl+V一致。400ms尚未应用草稿不污染当次分享快照，之后URL正确更新。
- 390×844下页面scrollWidth=390，复制按钮与手动链接在屏内，表格内部横滚；原生select键盘升序、#9185原生Enter都可操作。最终截图再次确认denied与全选。

## 公开研究与安全范围

全新系统Temp独立未登录Chrome访问 https://tuforums.com/leaderboard ，真实鼠标/键盘输入Dehznik、展开统计范围与排序、Total Score升序、Ranked score rank下限100。真实请求、必要字段见research.json；官网截图official-controls.png/official-range.png。主动公开GET https://api.tuforums.com/v3/players/leaderboard?sortBy=rankedScore&order=desc&limit=100&offset=0 使用credentials:omit，HTTP200/count3882。

未点击Sign in/Where am I?/Connect/OAuth/SSO，未读取或复用已有profile、Cookie/token/凭据，未主动调用认证接口。官网自身启动会发/v2/auth/session，此为站点自动请求，工作者未读取该响应或触发登录。最终本地39个主动榜单请求均无Cookie/Authorization，筛选/分享交互新增榜单请求0。浏览器自动Discord头像CDN建立了匿名cookie（99次仅头名称），不能把“所有资源无Cookie”写成事实；未查询、保存或输出其值，必要汇总已单列。

## 精简与最终审查

复用原RANGE_FILTERS控件、全榜加载/5分钟缓存、唯一比较器/范围算法、50人分页/位置规则。URL和事件共用boardInputs与原option默认值；删除原scheduleRender及分散的排序/姓名/范围监听，复用resetPage。无新API、依赖、缓存、兼容字段、持久状态副本或通用状态框架；不新增无必要清除全条件。新样式只处理分享行与手动链接宽度。

产品代码ranking.html +94/-17、assets/ranking.css +19/-0，README +3/-1。最终逐段diff审阅通过，git diff --check通过；排名UTF-8 BOM与原标记CRLF/脚本LF、README无BOM/CRLF、CSS无BOM/LF保留。最终字节指纹/复核见final-review.json；提交前仍核对staged --check。研究证据删去无关API字段和重复CDN请求明细。

## 已纠正的测试器问题与局限

早期官网等待把标题Leaderboard误当正文、未激活页面点击及React选项重新编号导致等待失败；均读取实际状态后纠正，最终TotalScoreV2/asc与范围100有实证。临时脚本换行转义、同URL锚点导航不产生新文档、回车事件缺少原生字符、搜索artistName参数/卡片节点错误、所有资源无cookie的过宽断言均已调查并修正后真实重跑。短单行页滚动受页面高度夹取，加载锚点最终改用真实多行页验证。最后截图复核发现权限与设备模拟随CDP连接重置，已在同一连接重新设置并等待真实denied回执/聚焦/全选，不把先前成功复制或桌面宽度截图当拒绝手机证据。无未解决产品失败。

URL保存实时视图，公开数据与5分钟原缓存会影响人数、顺序、位置和页数；不冻结记录。Cloudflare Pages部署未实际核验，push不等于部署成功。当前SDK无cognition_scan/update/verify，未调用虚构工具、未编辑.mnemon。

## 手工复核

1. HTTP服务器打开ranking.html，姓名a，任选四范围和排序后跳2，复制；新标签粘贴链接，逐行核对条件/原位置，禁缓存刷新后复核。
2. 清除姓名，后退/前进；同一输入连续输入几次，单次后退应回输入前；保留ref和任意原锚点。
3. 打开?player=%2300013&sortOrder=&minPpScore=0、非法值/矛盾范围/超页链接，核对原始顺序/零/空/夹取和规范化。
4. 浏览器拒绝站点clipboard-write再复制，应显示聚焦全选链接；Ctrl+C/V可复制。390px下完成相同操作。
5. 详情#54分数升降/best/all及搜索artistName=Camellia第2页刷新复核；不要将本轮增量重复算历史能力。

资源进程、端口、job真实退出见resources.json；全部脚本/profile只留系统Temp，未纳入仓库。
