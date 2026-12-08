# 2026-12-08 21点正式交付：历史玩家名次

状态：completed / delivered。worker tuf-20261208-2100，实际 xingchi / gpt-6.1-sol / reasoning_effort=max，独立执行。功能于北京时间21:33:51完成真实origin/main推送，末次live21:33:53核同；本文件与真实回执作为后续closing证据单独定向提交。最终closing SHA仅Temp/最终交接保存，避免把自身SHA循环写入tracked摘要。

## NEW与使用价值

从玩家排名顶部“历史名次”进入history.html，选接口日期、排位分/总分名次、公开姓名query后点击查询或Enter；每页20位，按历史名次升序，分页沿用已提交条件。当前实时排名原先无日期复盘，19点历史候选未交付，本轮首次将该能力完整接通并验收。

只展示historicalRankedScoreRank/historicalGeneralScoreRank、ID和当前公开名称；不把当前分数、rank、准度、通过数宣称历史值，不承诺历史名称或UTC日终重建；范围为历史接口完整公开集合。API日期可用2019-11-01至2026-12-07，默认最新日期。历史页无新增URL/share/cache范围。

## 场景、真实研究与验收

编码前scenario.md已写用户场景/差异/语义/验收。官网新空profile/独立context真实鼠标首页→Leaderboard→See the past，输入Jipper得到历史默认日期07的1条；日期06时间轴尝试未改变日期，未计成功。本轮直接bounds/history GET显式credentials:omit、HTTP200，必要原始字段/准确URL见public-probe.json与public-comparison.json。网页自动请求只称浏览器默认；无登录/认证操作、凭据读取或旧profile复用。

最终30个行为断言通过：core18、edges8、CSS精简补验4。保存完整DOM两页20+20排位分ID/名次、另一指标20条、Jipper1条、无匹配0条，均与五次独立GET逐条比较；不靠生产函数算预期，不把count/results长度当断言数。Jipper于06日期排位分名次1/总分名次2。原生日期、姓名、指标、查询、Enter、下一页；参数未提交翻页归属、真实旧HTTP200响应延迟释放、非法/空/越界日期、无匹配、查询失败恢复、bounds失败重试、旧scope/地区/#ID/范围/清除与新入口往返均验。

390×844桌面Chrome视口最终scrollWidth=390，Tab/Enter可用，最终两张本地截图已更新。驱动Ctrl+A缺虚拟键码导致姓名拼接、官网等待条件误判等失败详attempts.json；已纠正驱动并重新验，不加产品防御分支。未验手机OS/系统clipboard/Pages实际部署；push成功不代表部署完成。

## 精简与实际交付

新增history.html59行、history.js114行、history.css25行；旧ranking只加导航1行，README只加说明6行。复用common的API/fetchJson(omit)/pager和现有ranking样式；没有复制实时筛选/详情管线、增加缓存/代理/重复状态。只有已提交条件与请求序号，响应标题/字段锁定请求参数，旧响应不能错配。精确修正新页面pager hidden被共享CSS覆盖；相关4项补验通过。VM语法、15唯一ID、JSON短行、完整diff与冗余审查通过，旧BOM/原行尾保留。

实际功能提交655271e8fd56b81a1c6e0bf51f82b914f8a66e50，message为feat: query historical player ranks by date；commit exit0/stdout有20files changed，stderr空。push origin main exit0/stdout空，stderr真实为3d11c2d..655271e main -> main；live ls-remote exit0为同完整SHA，tracking0/0。完整逐条时间/args/exit/stdout/stderr见delivery-receipts.json；仅20个精确产品/README/2100证据路径，无STATE/HANDOFF/19点/.mnemon。此后的closing证据提交不重复推送同SHA制造回执。

## 保护与资源closing

HANDOFF原139494字节/SHA1165828b0233b85338def87195477c6ee06e6e905159a2cabb7fce27b43c01d8已Temp快照；closing时仅追加21点正式节、不stage/commit整个文件，原前缀最终再核。52原保护成员均仍在：初次非STATE全部同；预提交50项长度/哈希同，STATE由lead写变化，.mnemon index外部变为21076/SHA3e8b4c828152ec04ef969f86fbe8c3492e0824c2587079f9b945d93ea0097427，新增tuf-api-4fda18f8.md8166/SHA4bcb2bfda29d97d03a17140cfdde71a12c53ff1291a34c00ab436283351c2d85，source unknown，仅读metadata/hash不读正文/写/stage/恢复。cognition_* SDK缺失，未伪称对齐。

专属marker=tuf-20261208-2100-c48a，Chrome31672/parent17812/UTC13:11:17.9324920创建；server42952/parent13228/UTC13:20:18.6967120创建。7contexts全部正常dispose→0，Browser.close ack，server专属shutdownHTTP200和job exit0。21:31:24末态已知PID0、marker进程0、9618/8318监听0、pending0。所有本人job均已或在最终closing收取，无terminal/委派/新goal/schedule；Temp/profile留存。短前台命令有工具退出回执，未逐一捕获OS创建时间；用户浏览器/Harness/SearchFilterHost/旧unknown资源未动。

## 去重候选与下一步

1. 优先候选：两日期的名次变化比较。价值是复盘玩家上升/下降；必须先以两日期explicit历史字段核实缺席/并列语义，再决定最小范围，不把已有日期查询重新算NEW。
2. 次选：历史榜单URL固定查询与刷新恢复，区别现有三实时页面URL，但应先确认用户价值及日期bounds语义；本轮未实施。
3. 待研究：公开玩家完成记录按日期查询，须先真实匿名验证可用接口/交互；不推断当前统计有历史快照。

不再选择已有详情范围/四排序/清除、实时姓名/地区/数值/清除、标签AND/OR/NOT/摘要移除、三页URL，以及本轮已交付历史日期/指标/姓名/分页作为独立NEW。下一worker从完整closing门禁和远端SHA重新核，不复用本轮浏览器/profile。
