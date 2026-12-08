# 自动迭代交接

## 初始化检查（2026-12-07，Asia/Shanghai）

- 项目：TUF 谱面与成绩查询工具。已有谱面检索、详情、排行榜、准度计算及 Cloudflare Pages API 代理。
- Git：main 跟踪 origin/main，初始化时提交为 `725403c`；GitHub 远端为 https://github.com/dzdyhzl/adofai-levels-and-scores-attachment.git 。
- 初始化前仅发现未跟踪的 `.mnemon/`，不得纳入自动化提交。
- 未发现适用的 AGENTS.md，也没有现有的同类定时任务。
- 本机 Chrome 和 Edge 可用；已通过独立 Chrome DevTools Protocol 会话从 TUF 首页点击新手指引并跳转到 /resources。截图时资源列表仍在加载，未据此判断公开 API 或各功能是否完成加载。
- 初始化时的子智能体提供方目录仅返回 deepseek-official、shanghaitech、shanghaitech-responses，尚无 Xing Chi；已查看的两个 ShanghaiTech 路由也不包含 gpt-6.1-sol。不要选择替代模型。
- 已创建并暂停按小时调度 `schedule-b33018b8-58b2-4ce9-b79b-8196bc55976d`；用户已确认验证通过后自动提交并推送 origin/main。
- 用户选择已允许指定模型后再次查询，子智能体工具仍仅返回三个原有提供方。2026-12-07 再次按用户给出的 `xingchi` 直接查询，工具报错：`LLM provider "xingchi" is not allowed for this Session`。当前明确阻碍为此会话的子智能体路由授权范围，不能据此断言全局供应方不存在，也不能把用户确认误写成工具核验成功。
- 后续需在此会话可用的子智能体模型范围中包含实际 Xing Chi 提供方及 gpt-6.1-sol，再验证精确 provider/model。当时任务保持暂停，已授权的 origin/main 自动提交推送规则保留；当前已启用状态见下方全新原生对话核验。

## 全新原生对话模型核验（2026-12-07）

- 当前核验会话为 `session-3a5a33f5-6f87-4d0e-bc40-a1b1c0be2a90`，与原任务目标 `session-157a99f0-85db-490a-b7b4-d8d4341cf8f1` 不同，但其子智能体目录仍包含旧范围。
- 已确认安装版本会将子智能体允许的 provider/model 列表保存为会话策略，不会随全局设置自动替换。
- 创建了一次性原生新对话 `session-feff022d-ac05-4f9a-a698-e0f6c6e0dc29`，它不是历史种子会话，允许列表已包含 `xingchi/gpt-6.1-sol`；该对话已用精确路由创建 `model-route-smoke` 进行实际调用验证。MODEL_PROBE.json 已确认 status=success、routeVerified=true、connectivityVerified=true，指定模型真实返回项目标题。
- 原每小时任务已迁移为 new_once 并恢复 active，独立协调会话标识为 `session-836e7bc6-f1bd-4790-9883-c093d5ec3a06`；保持一个协调会话以便可靠观察上一轮子智能体，同时每轮仍新建工作子智能体。恢复时下一次为 2026-12-07 02:00（Asia/Shanghai），随后每小时整点执行。

## 新增执行要求（2026-12-07）

- 每次实现后、提交前检查冗余代码，要求代码尽量精简。优先复用已有实现，删除确认不再需要的重复逻辑、未使用代码及失效分支；保持功能正确与可读，并在精简后重新验证。每轮交接记录注明检查与精简结果。此要求已同步到迭代约定和原生调度提示。

- 每轮主动评估新功能、现有功能扩展及有实际使用价值的 UI 优化，至少交付一项可验收的新功能或新增交互能力。开始前明确场景、历史差异和验收条件；结束后记录用户可见结果与验收证据，维护已交付能力和去重排序的功能/UI 待办，避免原地转圈。仅探索、文档、代码整理、旧问题修复或纯装饰调整不能单独计为新增功能成果；确有阻碍则如实标记受阻。

## 2026-12-08 02:00 轮次（success，排名 Universal 通过数区间集成交付）

- worker tuf-20261208-0200，02:05启动，固定 provider=xingchi/model=gpt-6.1-sol/reasoning_effort=max/cwd=G:/adofai/code/level and score attachment；独立完成，无委派/goal/调度。每写/资源/stage/commit/push核enabled/self/current/stop/main/真实origin/live；STATE始终由lead维护，本人未写。起点main/HEAD/live为40df6ba3d1eff3568efa369c16268a9fe1f43951，tracking0/0，staged空；17接续hash全匹配后才集成01未交付实现，没有旧worker恢复。
- NEW：练习者可筛Universal累计通过数10–50，再与scope、国家/地区、姓名/#ID和其他六组范围AND，保持原排序/榜内位置/分页及URL/历史/分享/清除。main此前只有Universal排序和totalPasses区间；01未提交，这项能力由02首次集成交付。真实公开字段为universalPassCount；原候选totalPassesUniversal及“全谱系完成度”表述已纠正。它与totalPasses分别筛选，不推独立谱面数、近期活跃或全谱系完成度，文档纠正本身不算NEW。
- 契约：[02场景](evidence/2026-12-08-0200/scenario.md)先于任何02补改，引用[01编码前契约](evidence/2026-12-08-0100/scenario.md)。闭区间、单边可空、双空旧默认、0/有限小数/负阈值、缺失/空/非有限排除、矛盾为空、非法URL回空，scope→范围→唯一排序→position→地区/姓名→50人分页均复用原管线。完整审阅确认实现充分，无须再改产品字节，不为凑代码添加防御。
- 继承验收逐布尔复核：[core](evidence/2026-12-08-0100/core.json)23场景24行为、[UI](evidence/2026-12-08-0100/ui.json)9场景11行为、[构造](evidence/2026-12-08-0100/boundary.json)4场景4行为，共36去重场景/39行为全true，另2运行诊断true、3公开比较true。skipped均空。本轮新浏览器行为/运行诊断/公开GET/构造浏览器场景均0；继承和静态审核不重算本轮39。详见[验收边界](evidence/2026-12-08-0200/verification.md)。
- 继承UI包括两界原生输入、5页全部209独立ID及位置、旧URL50行全部cells、清姓名、分享新文档/真实刷新、400ms历史合并、14边界一次清除、390×844桌面Chrome Tab/Enter/focus、清除700ms后无晚回写。core是受控Page.navigate URL，历史是Page.navigateToHistoryEntry；窄屏不称手机OS。fixture为内存11 literalvalues/缺失边界，finally恢复真实3881行，不冒充上游样本。
- [公开比较](evidence/2026-12-08-0100/public-comparison.json)10–50完整3页209 ID与独立Python Decimal全量快照一致；0–0仅count3193及首100 raw零，不是3193全ID；160–160完整端点集合。快照3881唯一玩家/3193零/0–160整数无缺失/3829人与totalPasses不同；Jipper为160/253，Kekman301为95/144。01新空Chrome profile/独立context的[官网原生记录](evidence/2026-12-08-0100/official-universal.json)确认filters.universalPassCount=[10,50]和min0/max160/step1；主动GET credentials:omit，自动官网默认请求另列，不称全无Cookie。本轮无新网站交互，未读旧profile/Cookie/token/credentials/认证响应，未进入登录/Connect/OAuth/SSO。
- 实际最终检查：[final-review](evidence/2026-12-08-0200/final-review.json)33项通过；1段19081字符非空内联和assets/common.js实际vm.Script编译、43静态ID唯一、七组14控件说明引用、完整产品diff与git diff/staged --check通过。移除8新增行后原bytes SHA ad2903623a4a8cd5c686f2ef1bcbcf900ae9d44e854ae97c476e52219e9bdbae，与01 before.bin全等且规范LF后与main一致；UTF8 BOM与原混合分区保留，158CRLF/477LF→165CRLF/478LF；README无BOM/136CRLF，其余bytes保留。产品ranking +8/-0、README +2/-2，未新增函数/filter/sort/pager/cache/state/listener/依赖/无据兼容分支；无确认死代码可额外删，不删单清姓名等有用能力凑数。
- 实际精简：[core/UI回执](evidence/2026-12-08-0200/compaction.json)254208→65754和60115→52720 bytes，减少195849 bytes；33组rows为原序完整[id,position]，原对象/cells摘要和完整独立预期/计数来源保留。原文件留本轮Temp original-core.json/original-ui.json，hash与接续manifest全等。[持久化/保护审核](evidence/2026-12-08-0200/precommit-audit.json)28项实际通过，读回全部非rows数据/断言/诊断/元数据相等，45保护成员均在且哈希不变，17.mnemon只元数据/hash，未读正文/写/stage。
- 临时驱动失败有限修正：新review首次node --check括号SyntaxError、一次外层Octal escape、证据checker首次坏转义/控制字节均在执行前拦截，修正后node --check和实际审核exit0；另stage调用外层反引号parse失败无nested命令、Temp回执长行read前缀JSON.parse失败未执行commit，改从已核基线构造白名单后成功。失败/重跑不计行为；不向产品加防御。01运行时failed无栈根因unknown，不能冒认review语法错误是运行时根因。
- 本人资源：marker=tuf-20261208-0200-review-6c31，无browser/server/background job/terminal/端口/委派/调度。所有实际pwsh均前台结果已收，部分短驱动登记PID/parent/creation：42988/51608/2026-12-07T18:15:35.7972938Z，50808/40748/2026-12-07T18:18:45.9056627Z；Node51684、10656仅uptime近似，短驱动早期精确creation和完整children不全，明确unknown，不据PID重杀。feature stage3792 parent51680、commit38756 parent37580、push53476 parent6212身份和真实输出见回执。Temp/profile保留；八旧unknown完全未访问/retry，不把本scope空说成全历史退出，Harness52216/未知SearchFilterHost不动。
- 功能提交完整SHA cbca0559f787ed46817fea36ddd13f3eff630a7a，23明确paths定向add，commit exit0、push exit0；真实stderr为40df6ba..cbca055 main -> main，live完整SHA一致、tracking0/0、staged/trackedDirty空。见[完整真实回执](evidence/2026-12-08-0200/feature-push-receipt.json)。本交接/首次回执另作docs提交，最后docs SHA/最终回执放Temp及closing避免自引用循环。push不等于Pages部署。
- 未测：本轮新native/公开GET、系统clipboard readText/粘贴/真实拒绝guard、手机OS picker和Pages部署。SDK无cognition_scan/update_entries/remove_entries/verify，不造接口、不为对齐触碰受保护.mnemon。最终docs后再核保护集合，外部新增/STATE lead变化按真实来源保留，不固定总数或归给本人。

## 2026-12-08 01:00 轮次（stopped；lead结算blocked，未提交能力由02接续）

- worker tuf-20261208-0100已有真实stopped安全closing；不是仅凭inactive判断完成。运行时failed无栈，根因unknown。Universal真实字段研究、8行产品实现和必要39行为/2诊断/3公开比较已存在，但最后Temp review.mjs在执行前SyntaxError且提取regex有空风险，HANDOFF未更新、commit/push未做，故01不能倒记success；02作为fresh worker核17hash后完成交付。
- 原Chrome2820/9557在关闭guard前已不在，causeunknown、子进程全集缺；原server52004/8257经专属shutdown HTTP200/exit0正常退出。02未重启/关闭这些旧资源，未动Harness52216。Temp/profile留存。
- 八unknown handles完全不访问、不retry、不绕scope：pwsh-aaaf971d0344475c、pwsh-7b702a1ef53c480c、pwsh-a1ee8c516a3c4e7b、pwsh-4e9f5d78076b41ad、pwsh-fe100beb727f4fc6、pwsh-f469eb14346a4f44、pwsh-fc6de5fbecbb4285、pwsh-0c16882202e340d2。后两先前exit0输出已收的历史事实保留，当前handle unknown不抹旧回执，也不再查询。

## 2026-12-08 00:00 轮次（success，公开谱面多标签 AND/OR）

- worker tuf-20261208-0000，实际 00:28 启动；provider=xingchi/model=gpt-6.1-sol/reasoning_effort=max/cwd 固定，独立完成，无委派/新goal/调度。00点此前只预检，并无重复运行 worker。起点 main/HEAD/live origin=e8b63fc548f8a3bbea7b24dacdccacf1f73eeb45；写/资源/stage/commit/push 前核 enabled/self/currentRun/stop/main/真实 remote/live，无外部提交。STATE 完全由 lead 维护，本人未写。
- NEW：练习者可同时选择 Rolling 与 Good For Improvement 找交集，或切 OR 找任一标签；与原 BPM/难度/其他搜索条件 AND，复用分页补扫/排序/URL/历史/分享。16点仅单选；23点三项明确归属的未提交代码与场景由本轮审阅并最终集成，文档本身不算 NEW。先写本轮 [scenario](evidence/2026-12-08-0000/scenario.md)，确认继承代码已有23点编码前契约，任何本轮补改前再立契约；实际无需补改产品。
- 默认/URL/失败：未选不限、默认 AND；重复 tagId 去重并按目录序保存，空/非法/不存在精确值丢弃，非法/空 tagOp 回 AND；旧单标签保持原集合，ref/hash 保留。精确 levelId 优先；目录阻断带标签明确停止而不发宽泛 levels，清除/刷新可恢复。清除恢复无标签/AND/隐藏结果并焦点回 ID。
- 本轮最终验收：[core](evidence/2026-12-08-0000/core.json) 12场景/16实际断言（15行为+1运行异常诊断），[390px](evidence/2026-12-08-0000/mobile.json) 3场景/6行为断言，合计15场景/22实际断言，最终全部通过、无未触发 guard。覆盖真实鼠标清除、受控浏览器历史/重复非法空URL、模式与页2、精确ID、公开空交集、BPM180/P1–G20组合、真实目录网络阻断及清除/刷新恢复、Shift多选/Tab/Enter/focus。历史为 Page.navigateToHistoryEntry、URL为 Page.navigate；窄屏是桌面Chrome 390×844（scrollWidth380），不称手机OS实机picker。[验收边界](evidence/2026-12-08-0000/verification.md)。
- 本轮公开交叉：[主动集合](evidence/2026-12-08-0000/public-comparison.json) 3次 GET 显式 credentials:omit，ID3000–4000 AND42/OR132，2集合断言逐ID与继承899条无facet raw独立计算一致；没有调用产品过滤函数。raw来自23点，不伪称本轮新抓。新空profile/独立context的 [官网真实鼠标键盘](evidence/2026-12-08-0000/official-final.json) 保持 Rolling/GFI 两项，ANY1267→ALL362，公开请求 quantifier any/all 同步；官网 P1–U20等范围不同，不直接与本地132/42相等。官网自动请求按浏览器默认，主动omit另列；未读Cookie/token/认证响应，未进入/点击任何登录、Connect、OAuth/SSO入口。
- 继承与未执行：23点10场景13断言/15公开levels GET/无异常，另4公开集合AND42/OR132/单Rolling80/排Tech21，仅列继承。旧单标签页2/等价、Ctrl多选、AND、补页/刷新/真实BackForward、系统clipboard写读和新tab已部分验过，本轮未机械重跑。23点clear遮挡与后续中断项不计继承通过，本轮已补。此次未执行系统clipboard/拒绝手动链接、新tab、Debugger时序、手机OSpicker、Pages部署；不把guard或失败当pass。
- 精简/格式：[最终审阅](evidence/2026-12-08-0000/final-review.json) 复用原 URL controls/default/reset/query/scan/refill/filter/sort/pager/token；替换原单tag/simple分支，DOM selectedOptions唯一状态，无第二过滤/排序/分页/cache或状态副本，无确认死代码可额外删。产品diff index.html +34/-11、README +1/-1，未改继承字节：HTML SHA256 7804d55546e9ee19daed7fc094376cbcd4ac78d5e651ba98a094d3bada49d1b1，BOM/1247CRLF/0LF；README b84f3ceaee3bef2461c133b8d36aa06d30795ab2bdc679edd930c84211525809，无BOM/136CRLF/0LF。1内联脚本编译、50静态ID唯一、diff/staged check通过，无build依赖。
- 临时失败：[attempts](evidence/2026-12-08-0000/attempts.json) 如实记录转义语法、React DOM序列化、搜索文字拼接、隐藏input遮挡、Enter缺text、CDP断连恢复viewport和Temp BOM解析；先查实际作用再有限修正，不给产品加假修复，失败与重跑不计断言。初次关闭后立即检查Chrome尚在收尾，随后非忙轮询复核全部退出，没有重发关闭/误kill。
- [本人资源](evidence/2026-12-08-0000/resources-final.json)：marker=tuf-20261208-0000-d71e；Chrome51488 parent29436 creation1796661057599/9547，server51132 parent40164 creation1796661086690/8247，核marker/父PID/创建毫秒/端口owner及全部children后正常Browser.close、专属shutdown HTTP200。进程树全退、两端口空；server job pwsh-b7caa6e2da17413e exit0已收。无terminal；后续短驱动PID/creation未提前记录、退出后不可恢复，如实未知。六个旧unknown完全未访问/retry，不以本scope结果断言历史全退，未碰Harness52216。Temp/profile留存。
- 功能提交完整SHA 96249b113e069db0bffbc7e79301c99055beba92，17明确paths定向add，commit exit0、push exit0；原回执 e8b63fc..96249b1 main -> main，live完整SHA一致，tracking0/0、staged/trackedDirty空。见 [首次真实回执](evidence/2026-12-08-0000/feature-push-receipt.json)。本交接/首次回执另作docs提交，最后docs SHA和push回执留Temp/closing避免自引用循环；push不等于Pages部署。
- 保护与历史：原45保护成员全部保留且哈希不变，17个.mnemon只核元数据/哈希、未读内容/写/stage。无 cognition_scan/update_entries/remove_entries/verify 工具，不能伪造对齐。21/23原blocked历史保留，23未交付代码安全stopped后才由本轮接续；unknown无栈不编造网站/模型故障。20点ScoreV2总分区间已交付事实合并文末清单，移除过期候选。

## 2026-12-07 20:00 轮次（success，排名 ScoreV2 总分区间）

- 本轮 worker tuf-20261207-2000，occurrence=2026-12-07T12:00:00.000Z；实际provider=xingchi/model=gpt-6.1-sol/reasoning_effort=max/cwd固定，独立完成，无委派/新协调/goal/调度。起点main ab4e5c9397021bcb39f74a5a9725fd0a5e6d0742。STATE全程root独占未写；写/提交/推送前核enabled/self/main/真实origin/deliveryPolicy。
- NEW：排名新增 ScoreV2 总分上下界，可按100000–200000等区间找新版总分玩家，与旧generalScore、通过数、地区/姓名、scope AND；原精度闭区间、0有效、双空兼容旧URL、筛后排序位置及分页。新增minTotalScoreV2/maxTotalScoreV2自动接入既有history/分享/清除。历史ScoreV2显示排序、详情单次区间及19点清除不计NEW。编码前scenario.md已先写；官网真实Total Score选项和公开filters.totalScoreV2请求相互印证。
- 公开研究：新系统Temp空Chrome profile+独立context，native鼠标Filter、键盘Total Score/Enter、鼠标Add Filter、min100000实际生效；max200000两次native尝试都未提交（official-upper-attempt.json success=false），不计成功官网上限交互。字段映射由已生效下限请求及三次主动公开区间GET独立证明。官网显示Jipper2,522,229.35，raw totalScoreV2=2522229.3479617834，generalScore=2802673.7716373205，单位分、不换算、不把展示两位当比较精度。主动公开GET显式credentials:omit：39页3881人，0–2522229.3479617834，8个0、无缺失、3864非整数、1055人与旧总分不同；后续公开区间[100000,200000]/[0,0]/[raw最高值,raw最高值] HTTP200人数64/8/1与独立快照一致。官网自动session/头像请求不声称omit，未检查认证响应或凭据。
- 验收：verification-final.json 顶层pass=true、scenarioCount=22、assertionCount=38；每项results[].assertions[].pass布尔，去重计数不含失败驱动、重跑、截图、语法或另3公共API核对。12组独立公开快照ID/位置及页码预期（不调用产品过滤函数）；native输入、分享新文档、刷新、清除、390px；受控URL非法/负小数/fixture缺失和双空、历史返回单列。本轮native clipboard复制成功（manual=false）；未触发denied，手动全选/焦点未验，也未做系统粘贴。原条件guard未实际执行，最终移至skippedAssertions（1项），不计38条实际断言；新文档分享和刷新验了两控件恢复，未声称分享后整表再次独立比较。URL实时视图不冻结数据，push不代表Pages部署。
- 精简/检查：产品仅ranking.html新增8行，两输入/一说明/一RANGE_FILTERS配置；无新增生产函数、缓存、状态或监听。复用原解析/AND过滤、slimPlayer、排序、history、重置、分页，不为驱动错误加生产防御。代码内联JS编译、40个ID唯一、diff --check通过；README两行更新。编辑工具改行尾后按已知基线SHA 1d9ee5044e3dad8203328f14685a4ec1589824cc3551b90f6ceee51022c14dda精确复原原BOM及151CRLF/476LF，最终158CRLF/477LF，对应7HTML+1JS新增。
- 失败尝试：初始工具参数拒绝无写；PowerShell默认UTF8解析问题改显式-Encoding UTF8；临时驱动语法错误、静态服务Windows路径比较403、关闭脚本singleton JSON .some错误，均有限纠正，最后一项先核已完成Browser.close状态再只停服务，无盲重跑。完整失败/局限见summary.md。
- 资源：marker tuf-20261207-2000-a8e3，Chrome35636 parent40872 creation1796646098126/port9507正常Browser.close；旧服务47644核身份后停，替代14552 parent44040 creation1796646476614/port8207核marker+creation+portowner后停。最后两端口无监听；相关job pwsh-55340d742e32482c exit0已收集。未创建terminal。短驱动缺失PID/creation如实标未知；Temp/profile保留；五历史unknown未访问重试，不用自身空scope断言历史全退。
- feature完整SHA 6ee97c21d3669ff51dd48456aa39ae46ab88ce5f，20个定向paths，commit exit0/push exit0，原回执 ab4e5c9..6ee97c2  main -> main，feature-push-receipt.json保留完整原stdout/stderr按行避免长行读取截断；feature后live同SHA且0/0、staged空，余HANDOFF待docs。初次docs SHA 5e39c8244e46246b7cf7c10e885322ac01151d9b、第二push exit0原回执6ee97c2..5e39c82  main -> main；最终审计发现clipboard-denied条件guard未执行，另做仅证据计数更正第三次定向commitpush，最终docs完整SHA及第三push回执放Temp与closing，避免自引用。root原44成员均保留；本人首个资源前现场45成员含额外.mnemon/documents/active/tuf-6bccf18f.md（来源未知不臆断），45成员哈希均未变，17个.mnemon文件仅哈希未读内容/写/stage。HANDOFF本轮授权维护、STATE仅root可变。无cognition工具，不造接口或为对齐写.mnemon。
- 已交付能力新增本项，保留历史条目。下一候选按价值去重：①多标签AND/OR（先真实操作官网Simple/Advanced并核布尔请求，不推断单ID语义）；②排名按Universal通过数区间（需明确与totalPasses不同）。谱面多标签可见摘要与单项移除由06点首次集成交付，不再列候选。不要再交付已有ScoreV2排序/区间、通过数、清除、scope、单标签或URL恢复。

## 2026-12-07 19:00 轮次（success，排名多条件一次清除）

- worker tuf-20261207-1900，实际provider=xingchi/model=gpt-6.1-sol/reasoning_effort=max/cwd固定，独立完成；未委派、开协调会话、goal或schedule。18点仅预检not_started，未补记产品成果。起点main 41380cbf3ce3d7dcc2ec91c2d5ffb59714f5f324；每次写/commit/push前核enabled/self/main/真实origin/deliveryPolicy，无stop变化，STATE始终lead独占未写。
- NEW交互：[排名页](../ranking.html)新增「清除筛选」，一次清空地区、姓名及全部十个数值边界，清跳页框、回第1页；保留当前scope和排序（包括无排序），焦点回玩家输入，原生button/可见说明/现有live状态。保留scope避免清筛选意外扩大选定集合，保留排序便于继续比较；旧「清除姓名」仍单清姓名。无条件第2页也回首页；首页重复清除不改URL/不增历史。旧URL默认含义不变，无关query和锚点保留。
- [编码前场景](evidence/2026-12-07-1900/scenario.md)先定义复杂public/CN/a/十边界/通过数升序/第2页的用户目标、旧差异与验收。改前真实原生流程清姓名1+地区1+十边界10，共12个控件重置操作；新1次激活得到同样独立50行，少11个控件重置操作，不把每个按键另凑次数。[改前/旧流程](evidence/2026-12-07-1900/before-and-old-flow.json)。
- [官网真实公开操作](evidence/2026-12-07-1900/official-interaction.json)：新系统Temp空Chrome profile+独立context，native姓名Jipper、Filter Total Passes实际0–300、South Korea得到2人，点击reset SVG后姓名/地区/统计chip全清，回3842人，默认Ranked Score不变。备用排序操作超时，根因未完全确认，不推断其reset语义。未操作login/Sign in/OAuth/SSO/Connect/Where am I，未读已有profile、凭据、Cookie/token或认证响应。
- [主动公开GET](evidence/2026-12-07-1900/public-api-summary.json)显式credentials:omit，filters.totalPasses=[0,300]/country=KR、query=Jipper、flagField=isBanned/flagMode=hide返回HTTP200/count2，ID25 Jipper/253和6667 Jun1459/0；官网query可匹配用户名，不等同本地name-only契约。39页全200独立3881人，public排除literal isBanned true为3842；官网自动session/头像与主动omit准确区分。[独立Python Decimal预期](evidence/2026-12-07-1900/independent-expected.json)不调用产品函数，先范围/排序定位后地区/姓名，5视图50个ID+位置去重保存；原始raw留本轮Temp，若重算先复制oracle.py与raw到Temp，避免覆盖仓库精简结果。
- 最终12去重场景/26行为断言全部通过：[UI 11/24](evidence/2026-12-07-1900/ui-final.json)和[async 1/2](evidence/2026-12-07-1900/async-final.json)顶层pass=true（UI每条results.pass=true）。旧URL50行全部cells保持；一次清12控件/page/jump/URL、public/升序保留与独立行序、repeat、Back/Forward、新文档分享/真实刷新、零值空结果Enter、矛盾范围Space、complete无排序第2页、390px Tab/Enter/focus/无页面横溢、400ms防抖未执行前清除后650ms无晚回写/多历史均通过。[桌面](evidence/2026-12-07-1900/local-cleared.png)/[390px](evidence/2026-12-07-1900/local-390.png)。浏览器历史是Page.navigateToHistoryEntry受控浏览器导航，不冒称原生浏览器快捷键。
- 真实clipboard-write denied后manual链接获焦点且全选，未做系统剪贴板粘贴。异步native分享后Debugger暂停真实失败回调于既有URL guard前，受控调用实际注册clear listener，再resume；旧回调未重开旧链接/覆盖新行。暂停时不是原生并发鼠标，不mock Promise/payload。[方法失败与修正](evidence/2026-12-07-1900/method-attempts.json)如实保留导航同URL旧文档、fixed nav遮挡、CDP Enter缺text、暂停DOM click不执行、证据计数误当数组等，均不计通过或捏造产品bug。
- 实现后及precommit[精简审阅](evidence/2026-12-07-1900/final-review.json)：产品仅ranking.html +12/0、README +1/0；复用RANGE_FILTERS/boardDefaults/resetPage和原render/URL/history/share guards、flex-wrap CSS，无新helper/兼容分支/过滤排序副本/cache/状态copy/API/依赖；未新增失效逻辑可删，原单清姓名有独立价值。1个非空inline script及common.js语法、37静态ID唯一、diff/staged check和完整final diff审阅通过。UTF8 BOM及原混合分区保留：149CRLF+466LF→151CRLF+476LF；README135→136CRLF无BOM。工具曾归一化格式，按旧独立SHA精确恢复后重检；提交后产品SHA与审阅一致。
- 功能提交015485c55b633b6217bd15b85c09ef8ccc1d58e2，feat: clear leaderboard filters in one action，18明确paths定向add。commit与实际git push origin main均exit0；原回执41380cb..015485c main -> main；ls-remote完整SHA同功能提交，0/0、staged/trackedDirty空。[功能推送回执](evidence/2026-12-07-1900/feature-push-receipt.json)。本交接+该回执另作docs提交；docs完整SHA与第二push原回执放closing/Temp receipt，避免自引用循环。没有实际核验Pages部署，不等同部署成功。
- [资源与15作业](evidence/2026-12-07-1900/resources-and-jobs.json)：marker=tuf-20261207-1900-b72c，Chrome38604/parent50268/creation1796641568361ms、CDP9497，Python45876/parent29976/creation1796641677418ms、static8197。结束前核PID/parent/创建毫秒/marker/命令/端口owner，Browser.close正常关闭；静态WindowsStop的pwsh-7d90cd945a354de2 exit1为刻意停止。15个本轮job均完成且输出收齐，最终两端口无监听/marker进程无，未开terminal，Temp/profile保留。部分短前台/最终驱动已退出才查OS身份，缺其OS创建时戳，保留bounded退出/job回执，不补造。五个历史unknown完全未查/重试；有限本轮范围不证明历史未识别资源全退，未动SearchFilterHost/未知DSH。
- [保护集合](evidence/2026-12-07-1900/protection.json)：43初始成员全在、未stage；42哈希不变，.mnemon/documents/index.json哈希外部变化及[新路径](evidence/2026-12-07-1900/external-additions.json).mnemon/documents/active/tuf-c8c86642.md来源未知，均未读内容/写/编辑/stage/清理。未add-A/force/reset/clean或删除用户文件。当前SDK无cognition接口，不造接口、不写.mnemon；GitHub已关联不再问建仓。
- 产品无阻碍。实时URL不冻结上游，本地榜内位置非官网rank；清除已交付，后续从文末剩余候选重新公开核实，收到本完整closing前由lead保持占用并维护STATE。

## 2026-12-07 17:00 轮次（success，排名通过数区间）

- worker `tuf-20261207-1700`，实际 provider=xingchi/model=gpt-6.1-sol/reasoning_effort=max/cwd固定，独立完成，无后续委派/goal/schedule。起点 main `d2c9f72f1661336f5207100253c1dcd380ff75d6`；STATE始终lead独占，worker未写，提交/推送前均再核enabled/self、main、真实origin和远端完整SHA，无stop/policy变化。
- **NEW可见价值**：排名新增通过数下限/上限，直接找100–200、至少100或精确累计通过规模的玩家。原来只有八个分数/XAcc上下界，通过数只支持十排序之一；本轮是排除区间外玩家的新能力，不重做排序、scope、地区、姓名或分享。通过数不解释成近期活跃度、独立谱面数。编码前已写 `evidence/2026-12-07-1700/scenario.md`。
- 默认/位置/URL：双空保持旧集合；闭区间、单边无界、0有效，负数/有限小数作阈值不取整；下限大于上限保留且无结果；有边界时排除缺失/null/空/空白/非有限/非数值。两个scope、地区/unknown、姓名/#ID、原八范围AND。scope→全部数值范围→唯一排序→榜内位置→地区/姓名→50人分页；位置不是官网rank。新增 `minTotalPasses/maxTotalPasses` 自动随旧URL/history/分享路径，清姓名保留范围，双空恢复。
- 本轮公开研究：新空Temp Edge profile+独立browser context，官网真实鼠标Filter/combobox/Add Filter、键盘Total Passes Enter和100/200+Tab；页面60结果，请求 `filters.totalPasses=[100,200]`。原生min0/max1544/step1；主动公开GET credentials:omit另取39页3881人（官网默认3842），全部int1–1544、无0/缺失。独立过滤GET完整61/官网60全部ID顺序，与Python Decimal从另一完整数据快照独立算出的集合一致。没有登录/Where am I?/Connect/OAuth/SSO/认证响应或既有profile/Cookie/token复用；官网自动session/头像与主动omit请求有区别。
- 最终 **39去重场景/66行为断言全部通过**：core20/40（含改前CN/public/通过数降序第2页50行ID+全部单元格不变及19个真实数据URL组合）、native UI8/13、constructed boundary9/9、async2/4。scope/地区unknown/姓名ID/原八范围/排序无排序/页码夹取/独立位置/有限小数0与缺失均覆盖。实际permission=denied后手动链接焦点全选；新文档+真实刷新；连续编辑只新增1历史条目，Back200/Forward202核独立集合。390px原生Tab输入、无页面横向溢出、表格内部滚动通过。详见 `evidence/2026-12-07-1700/verification.md` 及该目录四个final JSON；截图/语法/失败重跑不凑数。
- 异步与尝试边界：Fetch暂停真实HTTP200首响应时改最新scope/DE/#69/144–144/page999，完整加载后独立#69/位置1正确。真实denied Promise旧回调在Debugger暂停时受控切到新144范围，恢复后不污染手动链接/状态。前三次旧目标CDP Runtime.evaluate超时均job exit1、已收输出，不算产品失败/通过；改新真实数据target、预先计算点击坐标及同步调用帧求值后通过。受控history/暂停求值明确不同于原生键盘。
- 实现后及precommit精简：仅产品 `ranking.html` +14/-7、README +2/-2；复用RANGE_FILTERS/boardInputs/defaults/事件、唯一过滤排序位置分页、slimPlayer/v2缓存、URL/share guards和rangeRow CSS。删除独立Number字段转换，复用既有readRangeValue，避免空值误作0；未新增helper/compat层/重复sort/cache/状态/API/依赖。精简后39/66，两个inline脚本vm.Script、35静态ID无重复、diff及staged --check和整diff审阅通过。BOM/原混合区域恢复：ranking149CRLF+466LF（原143+465，新HTML6/JS1行），README135CRLF无BOM。
- 功能真实交付：`8230930351454d99cb832774c6dd69068a3d47ea`，`feat: filter player leaderboard by total passes range`；20个明确路径定向git add，commit退出0，`git push origin main`退出0，真实回执 `d2c9f72..8230930  main -> main`；实际 `ls-remote origin refs/heads/main` 完整SHA同功能提交，0/0。完整回执见 `evidence/2026-12-07-1700/feature-push-receipt.json`。随后本交接/资源/回执另作docs提交；最终docsSHA和第二次真实push回执见closing，避免自引用循环提交。Pages部署未核验。
- 资源完整收尾：marker `tuf-20261207-1700-f4a7`，Browser40704/parent48624/creation1796634367850ms，CDP9477；Server51620/parent26808/creation1796634502065ms，8177。先因JSON毫秒/CIM微秒不完全相等的身份保护检查拒绝关闭（无副作用），核同PID/父/创建毫秒/profile/端口后Browser.close协议成功；精确身份Stop-Process静态服务，job `pwsh-e064d77d3ba94da7` completed exit1是刻意Windows停止，输出已收。含关闭前新children54636/14756、21个登记主/子/launch driver和3个记录驱动均已不存在，两端口无监听，terminal为空。三个调试尝试jobs `pwsh-2a01b86d8968468c`/`pwsh-bc697a707aa540a1`/`pwsh-7f7888eab3d04285` completed exit1且输出已收；早期短命失败驱动未留PID，只能声明job完成，已在台账限制说明。Temp脚本/大快照/profile保留。五个旧unknown jobs未查未retry；只证明本轮登记范围，不推断历史未标识进程已退出，未动SearchFilterHost/未知DSH。
- 保护：初始42成员全部仍在、未stage；41原哈希不变，`.mnemon/documents/index.json` 外部变更来源未知，新增 `.mnemon/documents/active/tuf-ff39919d.md` 来源未知，两者未读内容/写/stage；基线已有tuf-url-79e12025.md未读且保护。按集合差异核对，不以总数42机械失败，无add-A/force/reset/clean/用户文件清理；不写保护.mnemon或伪造不存在cognition工具。
- 未解语义：通过数仅公开累计统计，0/缺失边界是构造数据，并非当前样本；实时URL会随数据变化，位置并非官方rank，Pages部署未核验。没有产品阻碍。下一轮优先核实排名多条件一次清除的初始scope/URL/history/原生键盘行为；通过数区间已完成，不再候选重复。

## 2026-12-07 16:00 轮次（success，公开标签选谱）

- 工作者 tuf-20261207-1600，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max，独立完成，无后续委派/goal/schedule；起点 main b2e9ff0eab866648d3d5fffe13000021e51fc459。STATE由lead独占，worker始终未写；无用户stop或policy变更。
- **NEW能力**：谱面搜索新增公开目录分组单标签选择器，67项原名/分组可选。玩家可按Rolling、Tech、Good For Improvement、VFX等玩法/练习特点选谱，与原文字/人员、时长/轨道/BPM/ID/PGU条件AND，并组合原排序、20分页及URL恢复。历史04只分享原条件，本轮新增可筛选的数据维度；不是重做URL或装饰。[改前](evidence/2026-12-07-1600/before.json)无标签入口，[桌面](evidence/2026-12-07-1600/local-rolling-page2.png)/[390px](evidence/2026-12-07-1600/local-mobile.png)可实际选择。
- 编码前[场景契约](evidence/2026-12-07-1600/scenario.md)：默认不选保持原集合/排序及旧链接；tagId只接受目录精确ID串，空/非法/未知回全部并省略；切换回首页保留其它条件，合法标签随分享/刷新/前后退/详情返回；精确ID优先忽略全部条件。目录失败时带tagId明确停止，不能静默扩大结果；清除全部可退出并继续原无标签搜索。只有单标签，未声称完整官网布尔构造器或标签质量保证。
- [官网实际鼠标键盘](evidence/2026-12-07-1600/official-interaction.json)：本轮新系统Temp未登录Edge profile及独立Target context，鼠标Tags→Rolling（8387→874）；补录键盘Filter list输入Rolling/左右键、鼠标取消/重选（874→8387→874）。实际公开请求facetQuery={v:1,combine:and,tags:{mode:simple,op:or,ids:[50]}}，官网保留deletedFilter/PGU等默认，本地默认范围/排序与其不同，不混称874。 [官网截图](evidence/2026-12-07-1600/official-rolling.png)、[公开目录/请求小样本](evidence/2026-12-07-1600/public-api-snapshot.json)。禁止登录/Connect/OAuth/SSO/WhereamI操作全程遵守；无已有profile/Cookie/token/认证响应读取；主动GET credentials:omit，官网自动资源不据此宣称无Cookie。
- [独立预期](evidence/2026-12-07-1600/independent-expected.json)：公开id3000–4000完整899张谱面按embedded tagIds取成员，与另行公开facet50/52/83全部80/84/94个ID逐项相等；默认PGU1–60后75/81/93。组合另以公开artist/BPM/tiles/time列计算，不调用生产过滤函数。保留899成员必要列、三个facet ID集合和Rolling组合80行，其余原始大快照留系统Temp，精简仓库证据。
- 最终 **27/27场景、35/35行为断言**：[核心13场景/17断言](evidence/2026-12-07-1600/core-final.json)、[真实交互10/12](evidence/2026-12-07-1600/ui-final.json)、[故障/时序4/6](evidence/2026-12-07-1600/edge-final.json)。旧URL第2页20个ID逐项不变；三个标签分页、数值/曲师/PGU组合、空结果、反序/页码夹取、四种非法标签、ID优先通过。原生选择/清除、真实浏览器前后退、新文档分享/刷新/详情返回、390px无横溢通过。真实clipboard-write=denied，点击后手动链接获焦点且全选；未冒称本轮另验granted或系统剪贴板粘贴。
- 故障明确：Network阻断真实目录时不发送宽泛levels查询；清除后原无标签查询及失败时精确ID仍可用。Fetch暂停真实旧Rolling HTTP200响应，受控value+change切Tech让新结果完成，再释放旧响应，ID集合不被覆盖/追加。[时序回执](evidence/2026-12-07-1600/race-response.json)。没有Debugger或伪造payload，不把受控切换称为鼠标时序。[方法/试错/边界](evidence/2026-12-07-1600/verification.md)列出研究GET瞬态失败、官方选择器/转义修正、后台rAF截图超时和精简脚本字段修正，均不累计最终场景；截图/syntax/重跑也不计入27。
- [实现后及precommit精简](evidence/2026-12-07-1600/final-review.json)：移除旧lastScanQuery身份及旧分支，改唯一query/sort/tag扫描键；复用urlControls/default/合法选项恢复/清除、原scan/token/补拉/分页、复制/手动选中/详情返回、原fetchJson和公开代理前缀。无新依赖、硬编码目录、第二客户端标签过滤、并行sort/cache/状态副本或无据兼容层。index +50/-8、README +1；最终inline syntax、48唯一静态ID、diff及staged check通过，产品SHA与审阅一致；index UTF8 BOM及1224CRLF/0裸LF、README135CRLF/0裸LF保持。
- 功能提交 **9de161de629e54f22b28e094663007f5b25064ad**，feat: filter level searches by public tag，2产品+18本轮必要证据共20明确路径。真实git push origin main退出0，回执b2e9ff0..9de161d main -> main；git ls-remote退出0返回同一完整SHA，main跟踪0/0，受跟踪/staged干净。[真实交付回执](evidence/2026-12-07-1600/delivery.json)。本交接及该回执再定向docs commit/push；最终docs完整SHA、第二push真实回执/最终远端在完整closing给出，避免自引用循环。
- [资源台账](evidence/2026-12-07-1600/resources.json)/[Browser.close回执](evidence/2026-12-07-1600/browser-close.json)：marker=tuf-20261207-1600-c6e2，CDP9467/静态8167此前空闲。主Edge53456、Python34592、driver57812/33292与初始/后续/早期观察子进程共20PID均退出，marker无进程匹配，两端口无监听。Browser.close退出0；服务器核对精确CommandLine后Stop-Process，[stop回执](evidence/2026-12-07-1600/server-stop.json)，Windows刻意终止exit1不算产品fail。Temp脚本/profile保留，无终端，未操作未知DSH或旧资源。
- [后台账本](evidence/2026-12-07-1600/jobs-final.json)：本轮7个均完成且job_output收齐（3功能驱动exit0、2官网驱动试错exit1、1后台截图试错exit1、1服务刻意停止exit1）；最终官方/截图修正为前台exit0。未产生本轮unknown；五个旧unknown job完全未查询。本轮有限marker/PID核验不声称未识别历史资源或旧scope jobs全部退出。
- 原41项保护文件全部仍未跟踪、未stage，本worker未写：39项hash与本轮基线相同；STATE变化经lead确认是08:32阶段更新，enabled/self未变；.mnemon/documents/index.json观察到外部变化，具体来源未确认，不调查/回滚。没有add-A/force/reset/clean。SDK无cognition_scan/update/verify，未造工具或写.mnemon。
- 未解决产品阻塞：无。单标签边界保留，多标签AND/OR尚未做；目录故障需刷新重试或清除退出。公开标签及集合未来可变，实时URL不冻结数据；Cloudflare Pages部署未核验，push不等于部署。下一轮按文末去重候选选新能力，收到本完整closing前lead保持占用。

## 2026-12-07 15:00 轮次（success，公开范围切换）

- 工作者 tuf-20261207-1500，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max，独立完成，无后续委派/目标/调度。起点 main da5934b312fde7538db08d1107c7664d0543ef62；STATE全部字段由lead维护，本工作者未写。15:14发生lead报告failed before it finished，根因unknown，15:17由同一工作者有限接续；不是新轮或替代写者。
- **NEW能力**：排名新增「完整公开范围（原范围） / 官网默认范围」原生选择器，用户可按官网默认公开集合查看，同时保留原完整范围，并与国家/地区、姓名/#ID、八数值范围、十排序/无排序、50分页及URL分享/刷新/历史组合。切换回首页保留其它条件；完整范围为默认，旧URL不改变含义，scope=public选官网范围，空/非法scope回完整并省略。与13点地区和08点分享能力的差别是可选择玩家集合；两者不重复计新功能。
- 编码前[场景契约](evidence/2026-12-07-1500/scenario.md)：全集→scope→原数值范围/唯一比较器→本页位置→地区AND姓名/ID→分页；地区选项仍来自全集。计数按所选集合，本地同分按ID，不冒称官方rank。UI明确数据口径；保留公开isBanned并版本化唯一5分钟cache键，避免旧cache缺字段。
- 本轮[官方实际鼠标键盘操作](evidence/2026-12-07-1500/official-interaction.json)：全新Temp未登录Edge与独立context，Filter Settings→Country or Region→键盘China→鼠标China，官网1054，实际请求flagField=isBanned/flagMode=hide/filters.country=CN；[默认页](evidence/2026-12-07-1500/official-default.png)、[China](evidence/2026-12-07-1500/official-china.png)。独立公开credentials:omit读取完整3882/隐藏范围3843全部分页，3882个布尔字段中true39/false3843/其它0；按literal true排除后的ID集合及顺序与hide全集逐项相等，China1060/1054。[字段/请求/完整ID快照](evidence/2026-12-07-1500/public-api-snapshot.json)、[摘要](evidence/2026-12-07-1500/public-api-summary.json)。由字段及全量集合核实，不仅凭39人数差推断，不推断封禁原因或永久性。
- 最终 **36/36**：[核心26](evidence/2026-12-07-1500/core-final.json)、[真实交互7](evidence/2026-12-07-1500/interaction-final.json)、[受控真实时序3](evidence/2026-12-07-1500/race-final.json)，errors均空。独立预期使用单独公开hide集合重算，旧无scope CN第2页50行逐项与改前相同；两范围true/false玩家、CN/unknown/姓名/ID、八范围/十排序/无排序、空结果/页码夹取、cache迁移通过。真实granted复制并原生粘贴新文档、刷新、前后退及denied手动全选Ctrl+C/V通过；390px文档380、表容器295/内容820可内部横滚。[最终CN第2页](evidence/2026-12-07-1500/local-public-china-page2.png)、[390px](evidence/2026-12-07-1500/local-390-controls.png)。
- 时序边界明确：两种实际clipboard Promise回调在既有guard前由Debugger暂停，Runtime.evaluate通过真实history.pushState/restoreBoardView切scope再恢复，旧回执均未污染新视图；它是受控暂停，不说暂停时仍鼠标切换，也未mock Promise/结果。加载场景暂停真实首请求、改变最新scope/CN/page2后继续原请求，完整数据和50行符合独立预期。[复核步骤/试错/边界](evidence/2026-12-07-1500/verification.md)记录测试导航/焦点/权限/滚动条及Debugger求值修正，均不累计最终数量，不把截图/重跑/syntax另算用例。
- [冗余与最终审阅](evidence/2026-12-07-1500/final-review.json)：删除getFilteredPlayers内重复getActiveRanges，复用renderPage单次解析结果；复用唯一全集加载、slim数据、原cache/比较器、boardInputs、URL/history、share guard及pager，无新增API/依赖/cache副本/排序副本/无据兼容层或unused/dead分支。最终排名页+19/-10、README+6/-5；精简后全部相关最终验收通过，vm.Script/DOM唯一ID/diff及staged check通过。保留排名UTF8 BOM、HTML/footer CRLF与inline JS LF混合格式；最终143CRLF/465LF，Git autocrlf warning不等于实际重写，产品SHA见审阅。
- 功能提交 **872be522dbbbd4a2f6f3c4823be1fcc0a49942bd**，feat: switch leaderboard between complete and public scopes，2产品+18本轮必要证据共20路径。实际git push origin main退出0，回执`da5934b..872be52 main -> main`；随后git ls-remote退出0返回同一完整SHA，main跟踪0/0、受跟踪/staged干净。[真实交付回执](evidence/2026-12-07-1500/delivery.json)。本交接与该回执再作定向docs提交，最终docs完整SHA/push回执/远端核对放closing，避免自引用循环。
- [资源](evidence/2026-12-07-1500/resources.json)/[Browser.close回执](evidence/2026-12-07-1500/browser-close.json)：主Edge30964及全部登记/后续11子、原Python9548、替代Python45076与精确原启动driver33748均已不存在，9457/8157无监听且ECONNREFUSED，无终端。原Python在中断时已退出，仅恢复唯一服务；结束时核实替代身份后停止，Windows退出1为刻意终止。Temp脚本/profile/中间证据保留，未删用户/旧资源。
- [job账本](evidence/2026-12-07-1500/jobs-final.json)：14个本轮后台job中12个已收集，原服务pwsh-4e9f5d78076b41ad与原交互pwsh-fe100beb727f4fc6在中断后各一次读取为unknown，缺回执不得称全部历史job已收集；后者无存储结果不计验收。恢复可见4个job全部完成且收集；旧13/10三个unknown完全未查询。有限标识检查不证明未识别历史资源全部退出。
- 41原未跟踪文件及.mnemon/初始化元数据原样保留且未暂存；仅定向明确路径，无add-A/force/reset/clean。禁止登录/Sign in/Connect/OAuth/SSO/Where am I?全程遵守，不读取现有profile/Cookie/token或认证响应；官网自动session/头像与主动omit区分。一次PowerShell默认编码读STATE导致预检JSON解析失败，专用UTF8读取核实有效且未改STATE，不称磁盘损坏。SDK无cognition工具，未造接口或写.mnemon。
- 未解决产品阻塞：无。边界：两原job回执缺口和运行中断根因unknown保留；链接指实时数据不冻结，官方字段/人数未来可变，所选集合一致也不保证本地榜内位置等于官方rank；Cloudflare Pages部署未核验，push不等于部署。下一轮从下方去重候选公开核实后再选择新能力。

## 2026-12-07 13:00 轮次（国家/地区筛选已交付，独立交接）

- 原实现/验收工作者 tuf-20261207-1300，独立核查与有限文档收尾 tuf-20261207-1300-handoff；实际启动参数均为 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max。后者先完成严格只读 closing，lead 收集真实 read_only_reconciliation_complete 后才授权只改本总交接和[独立交接事实](evidence/2026-12-07-1300/independent-handoff.md)并定向提交推送；没有新产品轮、替代产品编辑者或后续委派。
- 新能力与价值：完整排名新增国家/地区筛选，用户可查看某地区或未知地区，与姓名/#ID、原八范围、十排序/无排序、分页及URL分享/刷新/历史组合。02–09 已交付能力只作回归；10点保留实现经本轮精简、公开研究和最终验收后交付，10点历史仍为 blocked，不倒记成功。[地区第2页](evidence/2026-12-07-1300/local-country-page2.png)、[390px控件](evidence/2026-12-07-1300/local-390-controls.png)。
- 编码前[场景契约](evidence/2026-12-07-1300/scenario.md)：完整集合先按原范围/排序计算榜内位置，再地区 AND 姓名/#ID，最后每50人分页；地区选项来自全集，不随其它条件缩减。未知归组、变更地区回首页、清姓名保留地区/范围；URL默认省略、合法地区大写、unknown小写，非法/无数据地区回全部，保留原无排序/无关参数/锚点语义。地区是公开资料字段，不推断实际所在地；本地榜内位置不冒充官方rank。
- 本轮[官方真实交互与公开请求](evidence/2026-12-07-1300/official-interaction.json)：独立Temp未登录Chrome，鼠标Filter Settings→Country or Region、键盘China、鼠标China，页面1054；实际filters={"country":"CN"}配flagField=isBanned/flagMode=hide，主动fetch credentials:omit/HTTP200、1054。顶层country=CN被忽略而返回3843的试错已单列。官网默认范围3843，本地无flag全集3882、CN1060、80地区组/unknown863，不能将数量差直接称为同一官方榜。[范围摘要](evidence/2026-12-07-1300/public-api-summary.json)、[独立预期](evidence/2026-12-07-1300/independent-expected.json)。
- 最终 **54/54**：[核心39](evidence/2026-12-07-1300/core-final.json)、[真实交互9](evidence/2026-12-07-1300/interaction-final.json)、[真实时序4](evidence/2026-12-07-1300/race-final.json)、[相邻回归2](evidence/2026-12-07-1300/regression-final.json)。lead已逐项核对pass/passed flags；独立工作者抽查结构与[验收步骤](evidence/2026-12-07-1300/verification.md)，没有重跑或重复计数。真实denied手动全选/Ctrl+C/V、granted复制/新文档、禁缓存刷新、390px原生键盘/表内横滚、历史/连续输入、完整加载/中途失败与旧分享回调隔离均有最终证据；9个构造归一化输入不算54，也不称上游真实数据。
- [精简与最终审阅](evidence/2026-12-07-1300/final-review.json)：删除单次populateCountries包装、每行地区只归一化一次，复用原全量加载/5分钟cache、唯一范围/比较器、boardInputs、姓名、榜内位置、pager及URL/history/share；无新增API/依赖/cache/状态副本。最终[排名页](../ranking.html) **+37/-9**（继承+41/-9）、[README](../README.md) **+5/-4**。精简后验收及syntax/diff审阅通过；恢复原BOM/混合换行后，新文档CN第2页50个ID再次符合独立预期，不累加54。
- 功能提交 **fc07694a3663eade8e2092462d98e7776c015681**，题目feat: filter leaderboard by country or region；两产品、5份必要旧10点证据和19份本轮证据已在该提交。独立核查14:04:57及14:08预检的真实git ls-remote origin refs/heads/main均exit0并返回该完整SHA，main跟踪origin/main为0/0；没有取得原feature push stdout，故不补造其命令回执。本次两文档的最终提交SHA、push退出/真实回执及最终远端复核见完整closing，避免自引用。
- [原资源记录](evidence/2026-12-07-1300/resources.json)及[Browser.close回执](evidence/2026-12-07-1300/browser-close.json)保留13:34真实关闭与13:39退出核查。独立14:04:59查询：主Chrome25368/38752、Python33404、早期41628/11616/15336及登记15后代共21PID均不存在，9437/8137无监听；分段拼接精确轮次marker并排除检查自身后无匹配写者。独立两阶段未启动/关闭浏览器或服务、未连接CDP、未读profile内容/登录资料/Cookie/token，未操作登录/OAuth/SSO，也未新增产品测试。
- [jobs-final记录](evidence/2026-12-07-1300/jobs-final.json)16条均collected=true，其中12条exit0、4条exit1且所存失败output为空；验收说明记录脚本/选择器/滚动/断点问题修正和最终成功，但不能独立还原每条失败堆栈。恢复前的两个unknown job pwsh-aaaf971d0344475c、pwsh-7b702a1ef53c480c，以及旧10点pwsh-a1ee8c516a3c4e7b均原样保留，不重试。空的本scope jobs/terminals和有限marker不能证明原scope全部历史任务已收集或未标识任务全退出。
- 原13点worker于13:24、13:44、14:01三次failed before it finished，始终缺原worker完整closing，最后一次仅文档阶段；根因未知。用户13:28明确手动关闭浏览器，只解释对应profile-c退出/Session with given id not found，不倒推全部worker失败。独立核查/文档closing是另一个工作者的真实结果，不冒称找回原closing。写文时原activeWorker仍为tuf-20261207-1300；STATE/lastRun仅由lead收到完整交接后维护，本工作者未改动或解除占用。
- URL保存实时视图，不冻结上游数据；官网自动session/头像与主动omit请求区分，不宣称所有自动资源无Cookie。Cloudflare Pages部署未核验，push不等于部署成功。SDK无cognition_scan/update/verify，未造接口或写.mnemon；初始化元数据、原41项未跟踪文件和两产品/已有证据均未混入文档提交。

## 2026-12-07 10:00 轮次（blocked，安全交接；以下为当时记录）

13点接续交付见上节；本节保留10点当时的blocked事实与未知项。

- 原工作者 tuf-20261207-1000；独立只读核查与有限安全收尾 tuf-20261207-1000-audit，实际路由均为 xingchi / gpt-6.1-sol / reasoning_effort=max，无新委派/目标/调度。原工作者连续三次 failed before it finished，后两次无 closing，最后安全交接请求也未完成；运行中断根因不可见。压缩故障耗时仅为原工作者报告，未独立确诊为三次失败根因。inactive 单独不代表完成。STATE 由 lead 独占，本安全工作者未编辑或解除占用。
- 排名国家/地区筛选已有实现与证据保留，但**尚未交付，不能记 success**：[场景与契约](evidence/2026-12-07-1000/scenario.md)规定地区与姓名/范围 AND、保留原完整范围排序的榜内位置、组合分页与 URL；原产品改动 ranking.html +41/-9、README +5/-4。本安全阶段不编辑产品，也不重复计算历史成果。
- 现有[核心检查](evidence/2026-12-07-1000/checks.json)数组 14/14 true（80 地区组、144 分页、3882 行 ID/位置对照，另有明确构造边界）；[交互检查](evidence/2026-12-07-1000/interaction-checks.json)为 4/5 true。历史/连续输入、许可复制粘贴新页、390px 原生键盘/表内横滚有通过记录；拒绝剪贴板检查实际 granted、预期 denied，AssertionError，拒绝路径未验成，不直接归为产品缺陷。加载/失败/旧分享异步回执时序、最终精简审阅及最终产品验收仍缺结果，不把阶段结果汇总成最终通过。
- [资源实证](evidence/2026-12-07-1000/resources.json)：只读阶段 11:01:02 确认 Chrome9544/父字段22136、9417归属及精确本轮 Temp profile；八后代47520/56668/54704/23724/43116/49792/27000/7332。获准关闭的执行前 11:05:16，主PID和9417已不存在；没有发送 Browser.close、无关闭回执，未强制终止或启动替代资源。退出时间/原因/执行者未知，不称本安全工作者正常关闭成功。11:06:15 核实主PID及八后代、Python10388均不存在，profile匹配Chrome为空、9417/8117无监听且均ECONNREFUSED，本轮精确标识相关Node/Python/PowerShell/CMD无存活匹配。有限命令匹配不排除未标识旧任务；未读profile内容或删除文件。
- 旧采集job pwsh-a1ee8c516a3c4e7b无法独立收集：audit此前一次job_output返回ToolCallError；lead在本次授权回报自己一次读取的精确错误 unknown job pwsh-a1ee8c516a3c4e7b。本阶段不再重试/绕过，原报告exit0未获独立输出确认，不能宣称19个/全部旧jobs已收集。空的本agent jobs/terminals不证明旧agent无jobs。安全阶段自建后台job=0、终端=0；有界查询均前台exit0。
- 未提交基线仍为 main / a95d3b588fb3dfc9f0c1c8f60d431db640465a97；11:06:41 staged为空，原dirty仅ranking.html/README及本轮未跟踪证据。本阶段只新增resources.json、recovery-handoff.md和定向编辑本总交接；没有产品验证、stage/commit/push或远端/部署核验，没有读取/修改.mnemon、登录资料/Cookie/token或改变STATE。11:10:04最终复核HEAD仍为上述基线、staged为空，受跟踪dirty为本总交接加原两产品文件；ranking.html/README/STATE的SHA-256均与收尾前一致，登记PID/两端口监听/profile Chrome/精确关联写者仍为空，见资源记录finalVerification。
- [恢复交接与后续方向](evidence/2026-12-07-1000/recovery-handoff.md)：地区功能继续列为未交付首要待办。由lead核对本次安全交接及旧job限制后处理STATE；后续新轮核对当前HEAD/分支/STATE、现有diff及用户文件，先审阅精简再接续本功能，完成真实拒绝/加载失败/旧回执时序和最终验收后才按deliveryPolicy决定定向交付。不得仅凭inactive、空job列表或14项阶段数据开始并行写入或记成功。

## 2026-12-07 09:00 轮次（success）

- 工作者 tuf-20261207-0900；实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max。独立完成公开研究、产品实现、实际验收及交付，无后续委派/新调度/无限目标；起点 main **cb6b95006abb2acf259e310228cc29d0ee371985**，origin/main=0/0。STATE由lead独占，未编辑。
- 新能力及价值：详情通关表新增 **ScoreV2 下限/上限闭区间筛选**，可查达到目标或位于分段的记录，与姓名/#ID、all/best、当前排序和分页组合，并随URL复制/刷新/历史恢复。改前仅显示和排序分数，无法直接找分段；02–08已有能力不重复计新成果。[改前](evidence/2026-12-07-0900/local-before.png)、[分段第2页](evidence/2026-12-07-0900/local-range-page2.png)、[最佳代表](evidence/2026-12-07-0900/local-best-range.png)、[390px控件](evidence/2026-12-07-0900/local-mobile-range.png)、[真实拒绝手动链接](evidence/2026-12-07-0900/local-mobile-manual.png)。
- 编码前[场景契约](evidence/2026-12-07-0900/scenario.md)：完整有效集合→唯一当前比较器→all保留全部/best按playerId选首条→姓名与区间AND→20条分页。best检查已选代表是否达标，不从区间内另挑替代。双端包含，可独立空，0/负数/小数有效；有边界时排除缺失/空/非有限，矛盾不交换并提示空结果，双空恢复旧范围。minScoreV2/maxScoreV2按原生HTML十进制数（含指数）规范化，非法/非有限回空，默认省略、0保留；旧链接/默认all/四全局卡语义保留。条件变更回首页，清姓名保留范围；共用连续输入历史与ref/returnTo/其它锚点路径。
- 本轮真实公开研究：全新系统Temp未登录Chrome在 https://tuforums.com/levels/2059 鼠标键盘搜索iri1a1c、切SCR及Hide Reclears。观察到姓名/排序/重过开关，未发现详情分数区间控件，不声称官网已有该功能；SCR升序且隐藏重过仍选高分，保留本地06当前排序取首条规则，不称官方最佳或排位。[官网实际状态](evidence/2026-12-07-0900/official-interactions.json)、[全部](evidence/2026-12-07-0900/official-all.png)、[升序全部](evidence/2026-12-07-0900/official-ascending.png)。
- [本轮公开API快照](evidence/2026-12-07-0900/public-api.json)：2026-12-07T01:04:37.470Z GET /v2/database/passes/level/2059，credentials:omit/HTTP200，77有效/61玩家。#54 的 #3930=823.538/1×、#10995=253.981/1.5×重新采集；样本没有0/缺失。Python Decimal在真实快照上[独立计算](evidence/2026-12-07-0900/independent-expected.json)：≥800有40、250–1500有69、姓名a与该范围34、best/Score降序范围53、823.538相等端点1。#54在250–300仅253.981；best/降序为空，改升序包含，契约实际可见。
- 最终 **78/78项行为/计算检查**：[验收与复核步骤](evidence/2026-12-07-0900/verification.md)、[主交互47](evidence/2026-12-07-0900/checks.json)、[边界11](evidence/2026-12-07-0900/boundary-checks.json)、[时序8](evidence/2026-12-07-0900/race-checks.json)、[相邻回归12](evidence/2026-12-07-0900/regression-checks.json)。四组最终job均exit0；另[最终审阅](evidence/2026-12-07-0900/final-review.json)三个改动脚本语法、diff --check及staged --check通过，不累计失败/重跑/补拍数字。边界中7项是明确构造内存计算（0/null/undefined/空/NaN/±Infinity等），非上游真实通关或mock响应，finally还原真实集合/URL；其它检查使用真实浏览器/数据。
- 关键实效：真实77条及多页分段逐行与独立计算一致；旧前20行与四卡不变。姓名/前导零ID/模式/升降序、空结果、0/负小数/相等/矛盾/非法URL/超页/双空/清姓名保留范围；实际copy→Ctrl+V→新标签逐单元格、禁缓存刷新新timeOrigin、连续姓名/范围一步前后退；真正clipboard-write denied后的聚焦全选和Ctrl+C/V、390px原生Tab/select及内部表格横滚均通过。真实请求暂停期间最新历史恢复；真实成功/拒绝剪贴板回调暂停后切区间再继续均无旧回执/旧手动链接。搜索第2页复制、评级/CDN公开200取消下载、精确2059、排名第2页复制/新文档刷新回归通过，运行异常0。
- 安全及约束修正：未操作Sign in/Where am I?/Connect/OAuth/SSO，不读取复用已有profile/Cookie/token/认证响应。官网自身session不读响应；主动公开API与自动资源/头像请求分开，不宣称所有资源无Cookie。发现旧共享fetch及搜索四处使用include后统一omit并真实回归，最终主动请求/extra-info头名称无Cookie/Authorization；此旧约束修正不计新增功能。
- 冗余检查：复用完整有效集合、passSortValue、唯一sortedPasses/bestPasses、姓名/分页/URL分享/历史；三筛选复用控件字典和原有单个输入历史标志，删除三个只使用一次的排序别名；无额外比较器/代表逻辑、依赖、API、缓存、框架、草稿状态副本或清除全部控件。产品level **+58/-21**、CSS **+10**，公共fetch五处仅include→omit。level/index BOM/CRLF、README无BOM/CRLF、CSS/common.js LF保留；精简后完整检查与最终diff审阅通过。
- 明确修改：[详情](../level.html)、[详情样式](../assets/level.css)、[共享公共请求](../assets/common.js)、[搜索公共请求](../index.html)、[README](../README.md)，以及本轮21份必要证据（13份场景/数据/检查/审阅/验收/资源，8张截图）。只定向stage这26项；本节另行定向提交。STATE/ITERATION/MODEL_PROBE/SCHEDULE_PROMPT/.mnemon保持初始化未跟踪，未编辑/暂存；所有脚本/profile仅系统Temp。
- 真实功能提交 **93969fa1d94ad9cfdf4f7a9d819bf3b1612145dc**，题目feat: filter level passes by ScoreV2 range。首次git push origin main **exit0**，真实回执 **cb6b950..93969fa main -> main**；ls-remote完整SHA一致，HEAD...origin/main=0/0。本节在功能push回执后写入；最终文档完整SHA、第二次push真实回执、最终remote SHA与0/0见closing，以免自引用。
- [资源退出实证](evidence/2026-12-07-0900/resources.json)：Browser.close真实回执{}，Chrome主PID46720及9个登记后代、Python47340均不存在；9407/8107无监听且ECONNREFUSED。静态服务job pwsh-a3ce5b434b6541eb killed；验收job pwsh-2c6e3f5f1e8c4ada、pwsh-6311e891a7924b3e、pwsh-79c4668a3aaf4037、pwsh-1f8452ee848c4203均completed/exit0。交付前17个相关job_output全收集、无运行job/terminal/后续委派；功能push job也已真实收集exit0，后续文档任务完成状态见closing。只关闭自有资源，未清理用户文件。
- 过程与限制：独立日期UTC/本地时区差异、Chrome history.length上限50、官网首次无效切换、Temp转义及评级toggle空列表等待均已纠正后真实复验。补拍曾遇真实byId请求20秒后Failed to fetch；[实际恢复](evidence/2026-12-07-0900/final-native.json)重新加载新文档后三项公共请求200、77条及分段正确，等待实际绘制后目视核验，未加产品重试/兼容分支。无未解决产品阻塞，公开网络仍可能临时失败。URL是实时视图非冻结快照。Cloudflare Pages部署**未实际核验**，push不等于部署；SDK无cognition_scan/update/verify，未调用虚构工具或编辑.mnemon。
- 下一轮：ScoreV2区间已交付并移出待办；优先排名国家/地区筛选，先真实选择公开Country or Region，明确原榜内位置/未知地区/姓名范围AND及URL口径。不要重复姓名定位、all/best、Score显示/排序/区间或已有搜索/详情/排名分享。

## 2026-12-07 08:00 轮次（success）

- 工作者 tuf-20261207-0800，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max；独立完成公开研究、实现和验收，无后续委派/新调度/无限目标。起始 main **432d7f26fe6b1cefb3c56b7cb12b6d2c683b0748**，origin/main=0/0；STATE由lead独占，未写入。
- 新能力及用户价值：排名页**姓名/#ID、全部现有分数/准度范围、排序和页码的URL分享与刷新/前后退恢复**，新增复制当前榜单链接及真实剪贴板拒绝后的聚焦全选手动链接；连续输入合并历史、显式无排序保留上游完整顺序。05全榜姓名查找/03详情URL/04搜索URL不重复计新成果。改前a第2页刷新归空/首页，改后新标签/禁缓存刷新逐行逐单元格恢复同50行与原位置。[改前](evidence/2026-12-07-0800/local-before.png)、[恢复第2页](evidence/2026-12-07-0800/local-restored-page2.png)、[全部范围](evidence/2026-12-07-0800/local-shared-ranges.png)、[390px真实拒绝](evidence/2026-12-07-0800/local-mobile-manual.png)。
- 编码前[场景契约](evidence/2026-12-07-0800/scenario.md)：复用完整榜/缓存/唯一范围比较器与50人分页；范围与排序先计算榜内位置，再姓名筛选。player保留原文，匹配trim/忽略大小写/Unicode/#前导零；sortField十字段、sortOrder默认desc省略/asc/显式空不排序；八范围按控件ID保存，有限数值含0/负数/小数有效，非法/非有限/空回空，矛盾范围保留AND空结果；page正安全整数、非法1/超界末页。保留无关参数/锚点，分享#boardPanel待完整加载显示后定位，实时视图不冻结数据。
- 真实公开动态研究：全新系统Temp未登录Chrome访问 https://tuforums.com/leaderboard ，鼠标键盘搜索Dehznik（3843→1，官方#138/搜索#1）、展开统计范围/排序、Total Score升序、Ranked score rank下限100。[研究和实际请求](evidence/2026-12-07-0800/research.json)、[初始控件](evidence/2026-12-07-0800/official-controls.png)、[公开范围](evidence/2026-12-07-0800/official-range.png)。公开GET /v3/players/leaderboard?sortBy=rankedScore&order=desc&limit=100&offset=0，credentials:omit，HTTP200/count3882；保留原无flag完整范围，与官网isBanned/hide3843不同。Dehznik本地位置141不冒充官方138，搜索序号不作排位。
- 精简后最终 **63/63**：[验收报告/复核步骤](evidence/2026-12-07-0800/verification.md)、[排名51项](evidence/2026-12-07-0800/checks.json)、[加载3项](evidence/2026-12-07-0800/loading-checks.json)、[时序2项](evidence/2026-12-07-0800/stale-share-checks.json)、[回归7项](evidence/2026-12-07-0800/regression-checks.json)。组成50真实排名浏览器+3真实加载/失败请求+2真实剪贴板/CDP回执时序+7相邻回归+1语法；四组最终job均exit0，不累计重跑与烟雾检查。无独立计算或mock上游；边界用真实浏览器与3882人集合。最终文字校准及BOM/换行恢复后语法、真实第2页/390px拒绝复核另记[最终审阅](evidence/2026-12-07-0800/final-review.json)，不重复计数。
- 关键验收：a第2页与改前50个ID/位置相同（首340/位置145），复制真实Ctrl+V读回→新标签逐单元格一致；禁缓存刷新均等待新timeOrigin，十排序刷新同序、八范围/0/空/非法/矛盾/超页/Unicode等通过。清除仅姓名、保留范围排序并聚焦；前后退与连续姓名/范围历史合并；未应用草稿不污染当次分享。真正permission denied后手动全选、Ctrl+C/V一致，390px无页面横溢、原生select与#9185 Enter可用。加载中隐藏分享不写部分榜单/缓存；最新历史恢复且显示后定位，offset100两次真实Failed明确失败。真实clipboard回执暂停后切视图再继续，成功/拒绝均不显示过期提示或手动链接。详情ScoreV2/best/all和搜索第2页刷新回归通过，运行异常0。
- 安全范围：未点击Sign in/Where am I?/Connect/OAuth/SSO，未读取复用已有profile/Cookie/token/凭据或主动调用认证接口。官网自身启动session请求只观察URL，未读取会话响应或登录；最终本地39个主动榜单请求全200且无Cookie/Authorization，筛选/分享新增API0。自动Discord头像CDN产生匿名cookie（99次，仅统计头名称、无值），证据明确与主动榜单请求区分，未宣称所有资源无Cookie。
- 冗余检查与精简：boardInputs直接复用原控件，URL默认来自原option，统一姓名/范围/select事件，删除原scheduleRender与分散监听；原全榜加载/5分钟缓存、唯一范围/比较器、位置、分页、clear-name路径复用。无新增依赖/API/缓存/兼容分支/持久状态副本或通用状态框架，无清除全条件新控件。产品ranking.html **+94/-17**、CSS **+19/-0**、README **+3/-1**；最终逐段diff、diff --check及staged --check通过，排名BOM及标记CRLF/脚本LF、README无BOM/CRLF、CSS LF保留。研究字段/重复图片请求明细也精简。
- 明确变更：[排名页](../ranking.html)、[排名样式](../assets/ranking.css)、[README](../README.md)，加本轮16个必要证据文件（10项场景/研究/检查/审阅/验收/资源，6张截图）。只定向stage19项；本节另行定向提交。STATE/ITERATION/MODEL_PROBE/SCHEDULE_PROMPT/.mnemon保持初始未跟踪，未编辑/暂存；脚本/profile仅系统Temp。
- 真实功能提交 **faaeed1ba86ac6c0de0e4e5ea88cc29c71c932fc**，题目feat: share and restore leaderboard views；git push origin main **exit0**，回执 **432d7f2..faaeed1 main -> main**，git ls-remote完整SHA一致、HEAD...origin/main=0/0。本节在功能push实际发生后写入，最终文档完整SHA/第二次push回执/remote SHA和0/0见closing，避免自引用。
- [资源真实退出](evidence/2026-12-07-0800/resources.json)：Browser.close返回{}，Chrome主PID45768及7个登记子PID、Python40016均不存在，profile匹配进程空，9397/8097无监听且ECONNREFUSED。server job pwsh-59001d3a7a254d16 killed；四组最终job pwsh-2a07684c5dad464b、pwsh-8302584d6e9e40c4、pwsh-6383f417bd4f40ae、pwsh-701c844aef474b5c completed/exit0；全部10个相关job_output已收集，无运行job/terminal/后续委派。只关闭自有资源，未清理用户资料。
- 过程与局限：官网标题等待/后台点击/React选项重编号，Temp脚本转义、同URL锚点导航不换文档、回车字符/搜索字段与卡片选择器、自动图片cookie过宽断言、短单行页滚动夹取、CDP重连权限/设备模拟重置等均已调查纠正后真实复验，不用产品补丁掩盖测试器问题。无未解决产品阻塞。URL为实时视图，人数/行/位置/页数随公开数据及原缓存变化。Cloudflare Pages部署**未实际核验**，push不等于部署；当前SDK无cognition_scan/update/verify，未调用虚构工具或编辑.mnemon。
- 下一步：排名全条件URL分享恢复已交付，移出待办；优先详情ScoreV2范围（先定best/范围先后及AND/URL），其次评估公开地区筛选的实用价值。不要重复姓名定位、all/best、Score显示排序或搜索/详情/排名URL分享。

## 2026-12-07 07:00 轮次（success）

- 工作者 tuf-20261207-0700，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max；独立完成公开研究、实现与功能验收，无后续委派。起始 main **1c89bd429217ac8ab3140d0439b0d85a2310498c**，origin/main=0/0；未新建调度或无限目标，STATE始终由lead独占维护。
- 新能力及改前/改后：详情通关表新增**原精度ScoreV2列及不排序/升序/降序操作**，可比较同一玩家不同速度的实际得分，并组合全部/最佳、姓名/#ID、分页和分享/刷新/历史。改前表内无分数，仅全局最高分卡显示一个两位小数值；改后可直接比较823.538与253.981并按分数选当前视图代表。02–06历史能力复用，不重复计为新成果。[改前](evidence/2026-12-07-0700/local-before.png)、[分数升序](evidence/2026-12-07-0700/local-score-ascending.png)、[最佳降序](evidence/2026-12-07-0700/local-score-best.png)、[390px](evidence/2026-12-07-0700/local-mobile-score.png)。
- 编码前[场景契约](evidence/2026-12-07-0700/scenario.md)：默认Score关闭，启用优先级ScoreV2→准度→速度→时间；完整有效集合排序→原bestPasses按playerId取首条→姓名筛选→20条分页。每级缺失始终后置，同序ID升序。原精度分数、不重算；缺失/空/非有限显示—，数值0显示0。scoreV2=asc|desc，缺省/空/非法回不排序且省略，旧参数/默认行为保留；其余URL路径复用。
- 真实公开动态研究：全新系统Temp独立未登录Chrome到 https://tuforums.com/levels/2059 ，实际鼠标键盘输入iri1a1c、切Hide Reclears及分数/速度；官网默认SCR降序/隐藏重过，全部升序会反转两条，速度代表1.5×、分数代表1×，显示两位小数。[官网状态](evidence/2026-12-07-0700/official-interactions.json)、[全部](evidence/2026-12-07-0700/official-score-all.png)、[升序](evidence/2026-12-07-0700/official-score-ascending.png)。未点击登录/Sign in/Connect/OAuth/SSO，不读复用profile/Cookie/token，阻断认证路径；主动公开fetch均credentials:omit。
- [公开API必要字段](evidence/2026-12-07-0700/research.json)：GET https://api.tuforums.com/v2/database/passes/level/2059 HTTP200，77条有效、61玩家。玩家54的#3930=1×/99.07259354013431%/**823.538**，#10995=1.5×/97.26910828025478%/**253.981**。scoreV2均number，0/2/3位小数；另[旧记录抽样](evidence/2026-12-07-0700/public-score-semantics.json)level1/2/5共361条均公开200，含2021年记录。两组样本均无缺失/0，不能推断全站无缺失，零/空边界另用计算样例。
- 官方与本地规则差异已核实：[公开模块](evidence/2026-12-07-0700/official-sort-source.json)显示官网SCR普通同分依输入稳定、缺失并0；隐藏重过总选较大分数，同分优先较新日期/较大ID。[真实官网升序且隐藏重过](evidence/2026-12-07-0700/official-ascending-best.json)仍为823.54。本地保留06明确约定“按当前排序取首条”，升序选253.981、降序823.538，不称官方最佳/官方排名，不移植缺失并零口径。
- 精简后最终 **47/47**：[验收与复核步骤](evidence/2026-12-07-0700/verification.md)、[逐项结果](evidence/2026-12-07-0700/checks.json)。完整45项（40真实浏览器/公开数据+4独立计算边界+1改动脚本语法）exit0，补2项真实搜索往返exit0，共42浏览器/公开数据、4计算、1语法；不累计重复烟雾检查。实际运行异常0，最终git diff --check及staged --check均通过。
- 验收实效：分数升降各遍历77条4页并逐行逐单元格比较，最佳61玩家4页；#00054升序1.5×/253.981、降序1×/823.538，关闭Score恢复旧速度规则、切all恢复两条。姓名大小写/空白/Unicode两个不同玩家、ID/空结果/清除、Enter分页、模式/排序回首页、非法参数/越界页/ref及returnTo、旧77个ID默认顺序和全局4卡均通过。真实复制Ctrl+V读回→新标签同20行/四排序、禁缓存刷新、前后退逐行恢复；实际拒绝权限后手动链接显示并全选。真实搜索卡片→详情设置Score/best/#54→返回搜索保留原查询/结果，不串入Score。390×844页面宽度390、原生键盘可切分数、表格内部横滚。交互额外API0、观察请求无Cookie/Authorization/认证接口；4项空/0/Infinity/NaN/近似分数/同分ID边界为独立计算，未mock上游或改真实集合。
- 冗余检查与精简：Score仅接入passSortInputs，复用原比较器、best、URL编解码/共享事件/分页/样式；复用toText与passSortValue识别空/0，最高分卡共用该有效数值口径，无独立formatter、平行代表选取逻辑、状态副本、兼容字段/缓存/接口/依赖。数字列样式删除失效硬编码，合并相邻classList.add；研究证据去掉无关探索源码。产品**+16/-7**，README **+4/-4**，level.html保留UTF-8 BOM/CRLF、README保留无BOM/CRLF。精简及BOM恢复后完整验收，逐段diff无确认多余逻辑。
- 明确变更：[详情页](../level.html)、[README](../README.md)，以及本轮18个证据文件：场景/研究/改前/官网状态/官网升序最佳/公开比较器/旧记录抽样/检查/验收/资源共10项，官网4张及本地4张截图共8项。仅定向stage这20个文件；本节另行定向提交。STATE/ITERATION/MODEL_PROBE/SCHEDULE_PROMPT/.mnemon保持初始未跟踪，未编辑/暂存；脚本/profile仅系统Temp。
- 功能提交 **62e1d7b2c46cbc5d2d1bf03b5a36f34199ab319e**，题目feat: compare level passes by ScoreV2；实际git push origin main **exit0**，回执 **1c89bd4..62e1d7b main -> main**，git ls-remote完整SHA一致、HEAD...origin/main=0/0。本节在功能push回执发生后写入，最终文档完整SHA/第二次push回执/远端SHA与0/0见本轮closing，以免自引用。
- [资源实证](evidence/2026-12-07-0700/resources.json)：Browser.close返回{}，Chrome主PID57600及已登记8个子PID、Python40464均不存在，profile匹配进程空；9387/8087均无监听且ECONNREFUSED。server job pwsh-d19fb0175c654f0a killed；最终完整验收pwsh-83697a32cd7b4c5d及回归pwsh-f070ebcb1bb1462d completed/exit0，全部7个相关job_output已收集，无运行job/terminal/后续委派。仅关闭自有资源，无用户资料清理。
- 过程与局限：缓存导致早期新控件等待超时、Unicode预期漏了第二名、原生无痕context不接受权限覆盖及Temp脚本转义问题均已纠正；权限拒绝最终在同一独立profile内CDP新建无痕context实际生效且已dispose，没有未解决产品异常。URL为实时视图，人数/代表/页数随公开数据及既有缓存变化。Cloudflare Pages部署**未实际核验**，不把push当部署；SDK无cognition_scan/update/verify，未调用虚构工具或编辑.mnemon。
- 下一步：本轮ScoreV2显示/排序已交付，移出待办；优先排名全条件URL恢复/分享，其次评估有实际筛选价值的ScoreV2范围条件。不要重复实现既有筛选、详情/搜索URL、排名姓名定位或all/best模式。

## 2026-12-07 06:00 轮次（success）

- 工作者 tuf-20261207-0600，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max；独立完成全部网站研究、实现与验收，无后续委派。起始 main bbcc4531b923d7bbf19987df9d26e3d9695af58a，跟踪 origin/main、0/0。中途运行时异常根因不可见，06:18恢复原工作者；恢复前只有读取，无产品写入/自建资源，未引入并行写者。
- 新能力与用户价值：详情通关表新增“全部通关 / 每位玩家最佳（按当前排序）”切换，比较不同玩家时避免重复通关挤占分页，并能随时切回全部查看同一人的不同速度/准度。已有姓名/#ID、三排序、分页和URL能力复用，不重复计为新功能。模式会进入分享链接、刷新与前进/后退恢复。
- 编码前约定见[场景契约](evidence/2026-12-07-0600/scenario.md)：完整有效集合先排序、按playerId取首条，再筛选/分页；按已启用准度→速度→时间优先级，升序较小/降序较大优先，同序或均不排序按通关ID升序。缺失排序值置后、无玩家ID分别保留、同名不同ID不合并；默认全部，records=best保存模式，非法模式回全部，切模式回首页。不声称官方排名或固定最高分。
- 真实官方操作：全新Temp未登录Chrome打开 https://tuforums.com/ ，首页轮播实点进入 /levels/10159 后核对并打开 https://tuforums.com/levels/2059 ；关闭TUFHelperLite提示X，输入iri1a1c，鼠标切Hide Reclears右侧轨道，默认开启仅#3930(1×)，关闭可见#10995(1.5×)；重新开启并点击速度排序后取#10995。因此“最佳”须随当前排序说明，不能臆造固定官方ScoreV2规则。未点击Sign in/Connect/OAuth，阻断认证路径，未复用profile/凭据。
- 公开API：GET https://api.tuforums.com/v2/database/passes/level/2059 ，credentials:omit，HTTP200完整77条、61个playerId；排除隐藏/删除/重复后仍77。id/playerId/player.id、accuracy/speed/scoreV2/vidUploadTime公开可用，rank/score/isReclear/reclear缺失。玩家54两条分别#3930、1×、99.07259%、823.538与#10995、1.5×、97.26911%、253.981。必要字段见[公开研究](evidence/2026-12-07-0600/research.json)，[默认代表](evidence/2026-12-07-0600/official-best.png)、[全部记录](evidence/2026-12-07-0600/official-all.png)、[速度代表](evidence/2026-12-07-0600/official-speed-best.png)均为实际交互截图。
- 最终 **58/58**：[验收报告及复核步骤](evidence/2026-12-07-0600/verification.md)、[逐项结果](evidence/2026-12-07-0600/checks.json)。精简后完整56项浏览器/公开数据与边界计算通过，再补新标签最佳第2页恢复和改动脚本语法各1项；另git diff --check通过，运行异常0。77→61跨4页唯一，#54全部2条/默认最佳1×/准度禁用速度降序1.5×/恢复全部2条；姓名/ID/空结果/清除、排序方向/无排序/同序/缺失字段/同名不同ID、分页Enter/模式复位、真实剪贴板粘贴、刷新/前后退/新页、非法模式/越界页/原returnTo保留、全局四卡不变均通过。
- 实效与截图：[桌面最佳](evidence/2026-12-07-0600/local-best-player.png)、[390px最佳](evidence/2026-12-07-0600/local-mobile-best.png)、[默认全部](evidence/2026-12-07-0600/local-all.png)。390×844页面无横向溢出，原生select可键盘操作，表格自身可横滚。浏览器结果来自真实公开响应；缺失字段/同名等仅另用计算样例补边界，没有mock替代上游。
- 冗余检查与精简：合并原准度/速度重复数值转换，缺失日期统一null；删除无排序直接返回分支，复用同一比较器稳定ID；删去新增去重中player?.id回退，仅用与既有筛选一致的playerId。复用原renderTable/事件重置/分页/URL/样式，无新增依赖、接口、缓存或状态副本；最终逐段diff无确认多余代码。精简和BOM恢复后完整重跑56项，再补2项通过。level.html保留UTF-8 BOM/CRLF、README无BOM/CRLF，产品+37/-20，README+3/-2，无CSS改动。
- 明确变更：[详情页](../level.html)、[README](../README.md)，以及上述本轮11个必要证据文件（场景、研究、结果、验收、资源与6张截图）。仅定向stage这13个文件，STATE/ITERATION/MODEL_PROBE/SCHEDULE_PROMPT/.mnemon保留初始未跟踪且未编辑/暂存。脚本/profile只在系统Temp。
- 真实功能最终提交 **a29a5e502a589e8eab9c639bbf51a244824d80b2**，题目 feat: toggle best passes per player；git push origin main退出0，回执 **bbcc453..a29a5e5 main -> main**。git ls-remote完整SHA与功能提交一致，HEAD...origin/main=0/0；未强推、reset/clean或全量stage。本节在该回执实际发生后另行定向提交/推送；包含本节的最终文档完整SHA、第二次push回执/远端SHA及0/0记录于本轮closing，以避免自引用SHA。
- 资源真实清理见[资源实证](evidence/2026-12-07-0600/resources.json)：Browser.close返回{}，Chrome主PID55752及17个子PID全部不存在；Python35864已退出。launcher job pwsh-57526b2c1ac64951 completed/exit0，server job pwsh-ba7d1226e9ad48cb killed，均已收集；9377/8077均ECONNREFUSED、无监听，无运行job/终端/后续委派，仅关闭自建资源。
- 调试与边界：CDP的Ctrl+A键码和后台帧节流已在验证脚本纠正；无痕Clipboard.readText被拒后用实际Ctrl+V验证刚写入的当前链接。提交前PowerShell默认编码不能解析UTF-8 STATE，守卫在任何stage前停止，改用read工具正确读取后继续；STATE文件本身有效且未改动。URL保存实时视图，人数/代表/页码随上游与既有缓存变化。Cloudflare Pages部署未实际核验，不把push等同部署；当前SDK无cognition_scan/update/verify，未调用虚构工具或编辑受保护.mnemon。无产品阻塞。
- 后续：最佳/全部模式已交付，移出待办；优先实测旧记录缺失口径后实现ScoreV2显示/排序，其次排名全条件URL分享/恢复。既有搜索/详情URL及姓名定位均不重复计功。

## 2026-12-07 05:00 轮次（success）

- 工作者 tuf-20261207-0500，实际启动参数 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max；独立完成，无后续委派。起始 main 95570416b7f775c449df237efda42db043ef6d2b，跟踪origin/main且0/0。
- 新能力及用户价值：排名页新增覆盖完整榜单的姓名部分匹配 / #玩家ID 精确搜索、匹配数、无结果、清除与搜索结果分页，保留排序/分数范围。此前详情筛选和搜索/详情URL分享已完成，本轮是独立排名入口，避免逐页找自己；不重复算历史成果。
- 编码前契约见[场景约定](evidence/2026-12-07-0500/scenario.md)：全量数据后搜索、trim/不分大小写/Unicode、姓名前先算原位置、同分ID升序、范围AND、清除保留其他条件并回首页/聚焦、空结果/失败明确、键盘和390px实际可用、无额外玩家API。
- 公开实测：全新Temp未登录Chrome从 https://tuforums.com/ 鼠标点击 Leaderboard 到 /leaderboard；输入Dehznik并Enter，默认3843人变1人，卡片同时显示官方#138与搜索序号#1。未点击任何Sign in/Connect/Where am I?/登录/OAuth，阻断认证路径，未复用profile/凭据。主动公开请求credentials:omit。
- API与位置关系：/v3/players/search公开HTTP200，Dehznik total1，无rank/rankedScoreRank；相关性序号不能当名次。现有无flag榜单真实39批全部200，共3882唯一玩家，官网默认isBanned/hide范围3843。因此复用现有完整集合，表头“榜内位置”按当前排序与分数范围先算、姓名后过滤保留；Dehznik本地141而官网默认138，不冒充官方排位。
- 最终验收 **47/47**（43项真实浏览器+4项脚本语法）：默认3882逐ID顺序与改前相同；Dehznik141、#9185末位3882、#00013、韩文/中文、a匹配1565及第32页15人、ScoreV2升降序/16人组合范围/清除保留条件、空结果、Tab/原生Enter/鼠标；39原生无凭据请求无Cookie/Authorization、交互新增API0；真实网络阻断明确失败且隐藏未完成搜索；历史详情两行速度与搜索第2页20卡刷新逐项一致。运行异常0、git diff --check通过。
- 手机实效：既有范围grid曾使390px页面scrollWidth554，minmax(0,1fr)+input min-width:0/width:100%后scrollWidth380≤390，姓名/清除入口在屏内，#9185原生键盘定位通过；表格内部保留横向滚动。截图等动画与绘制完成后目视核验。
- 精简：共享resetPage与400ms防抖，删除两组重复排序事件、单次base别名及无读取者wfPPScore缓存字段；复用全量数据/比较器/分页/控件，无新增依赖、接口、缓存/持久状态副本或抽象。精简后检查通过；保留BOM、README CRLF/CSS LF及排名标记CRLF/脚本LF风格，格式处理后又复查语法和真实141位定位，不重复增加检查计数。产品代码+89/-25行，README另+2。
- 明确变更：[排名页](../ranking.html)、[排名样式](../assets/ranking.css)、[README](../README.md)，以及本轮10个证据文件。[验收报告](evidence/2026-12-07-0500/verification.md)、[47项结果](evidence/2026-12-07-0500/checks.json)、[API必要字段](evidence/2026-12-07-0500/research.json)、[改前全量ID](evidence/2026-12-07-0500/before.json)、[官网截图](evidence/2026-12-07-0500/official-ranking-search.png)、[改前截图](evidence/2026-12-07-0500/local-before.png)、[桌面结果](evidence/2026-12-07-0500/local-ranking-search.png)、[手机结果](evidence/2026-12-07-0500/local-mobile-search.png)、[资源实证](evidence/2026-12-07-0500/resources.json)。
- 真实功能交付：提交 e3d84134f08aa9397bdf4e46009723ff79f3e7da，题目 feat: search players across full leaderboard；git push origin main退出0，回执9557041..e3d8413 main -> main；ls-remote完整SHA一致，HEAD...origin/main=0/0。仅定向stage本轮13个文件；STATE/初始化资料/.mnemon未修改或暂存。本交接在该回执发生后写入并单独提交；最终文档完整SHA、push回执/远端SHA及0/0见本轮closing。
- 资源真实回收：Browser.close后Chrome主PID29864及9个子PID全部不存在；launcher job pwsh-02310bd8a2c34a63 completed/exit0并收集；Python11976对应job pwsh-7d7fa89b99ff41fc killed并收集。9367/8067均ECONNREFUSED且无监听，无运行job/终端/后续委派；独立profile/脚本仅留系统Temp，不属于仓库。
- 边界与下一步：按当前公开名称/#ID，不含历史别名/Discord；沿用5分钟缓存，位置/人数随公开数据变化；排名姓名尚未进入URL，刷新回默认。Cloudflare Pages部署未实际核验，不等同git push。无产品阻塞；当前SDK无cognition_scan/update/verify，未编辑受保护.mnemon。下一轮优先通关“每位玩家最佳/全部”，其次ScoreV2，排名姓名定位已完成不重做。

## 2026-12-07 04:00 轮次（success）

- 工作者 tuf-20261207-0400，实际启动参数 xingchi / gpt-6.1-sol / reasoning_effort=max；起始 main b91f8e367451d7af8b1e9e093d8d43058c62ded4，独立完成，无后续委派。
- 新能力与历史差异：搜索页全部现有组合条件、三排序、特殊难度及页码可分享并在刷新/历史导航后恢复；新增复制结果链接、真实权限拒绝后的手动复制和清除全部条件。从卡片进入详情后，顶部搜索导航/返回搜索保留原查询及页码。此前两轮仅覆盖详情通关区，本轮是独立的搜索入口交付。
- 编码前场景、字段、默认值、非法参数、分页及历史契约见[场景约定](evidence/2026-12-07-0400/scenario.md)。search=1 区分默认查询与未查询页面；默认值省略，显式空排序保留；special 使用稳定组名；连续范围输入合并为一个历史步骤；保留无关参数，复制用 #result。只分享已执行视图，异步草稿不会污染当次查询/结果链接。
- 官方公开操作：独立未登录 Chrome 在 https://tuforums.com/ 点击 Browse Levels，实际输入 artist:Camellia 并 Enter，8,386 Total Results 变为 712，地址仍 /levels；未操作 Sign in/Connect/OAuth。公开 API 范围 artist:Camellia, id:>=3000, id:<=4000，credentials:omit，HTTP 200、total=105；快照为单次上限返回的前 100 条，并非全部105。
- 最终验收 **42/42**：38 项真实浏览器检查 + 4 项脚本语法。禁缓存、等待新文档后刷新并逐卡对比第2页、三排序、特殊难度和末页；真实剪贴板/新标签、前进后退/清除恢复、范围输入历史合并、全部范围及韩文四栏 AND（#3118）、非法参数/无结果/精确ID/全默认查询、详情往返/外部returnTo忽略、原玩家#54速度排序回归、400ms延迟中的草稿隔离、实际拒绝剪贴板/390px无溢出/原生Enter均通过。运行异常0，git diff --check通过。
- 证据：[验收报告](evidence/2026-12-07-0400/verification.md)、[42项检查与必要快照](evidence/2026-12-07-0400/checks.json)、[公开API必要字段](evidence/2026-12-07-0400/public-api-snapshot.json)、[官方搜索](evidence/2026-12-07-0400/official-level-search.png)、[桌面组合结果](evidence/2026-12-07-0400/local-combined-search.png)、[390px手动复制](evidence/2026-12-07-0400/local-mobile-manual-share.png)。截图等待动画和实际绘制后核验，无mock。
- 精简：删除无读取者的卡片dataset.diffId/search/songRaw/dlLink及重复元数据组装；删除refreshInFlight和重复刷新加载/异常/渲染流程，统一doSearch；控件列表/默认option/原补拉/过滤/分页复用。查询缓存失效集中到缓存复用前，异步快照固定本次条件，发布结果校验token，最终只更新夹取页码。手动复制容器改为div，避免原通用label样式覆盖hidden，并补验隐藏/显示/再次隐藏。无新依赖、额外接口、通用状态框架或持久状态副本。产品+198/-95行，保留两HTML UTF-8 BOM与CRLF，精简后最终38项交互及4项语法通过。
- 实际交付：功能提交 e1b72f189804337036b88fb6e537f63194c03a1d，题目 feat: share and restore level searches；git push origin main退出0，回执 b91f8e3..e1b72f1  main -> main；ls-remote完整SHA相同，HEAD...origin/main为0/0。变更index.html、assets/index.css、level.html、README.md及七个本轮证据文件。仅定向stage明确文件；STATE、初始化资料、.mnemon/均未改动或纳入提交。本交接另行提交以记录已发生推送，最终文档SHA和回执见closing。
- 运行恢复说明：中途运行时退出原因不可见，协调者04:41恢复原工作者；检查旧9357/8057均拒绝连接、无进程及活跃job后，才重建全新final-profile进行完整最终复验，没有并行写者。Node子进程空环境看不到已有Git身份，转用pwsh现有配置成功提交，未修改身份配置。
- 资源已回收：Browser.close后job pwsh-8b8f1bfc959f4611 completed/exit0；静态服务pwsh-3b59e64a15444e72 killed并收集；最终验证job pwsh-082beaa86d4f4ccd completed/exit0，脚本转义失败的第一次job亦已收集。9357/8057均ECONNREFUSED、无监听，无匹配本轮profile的Chrome或8057 Python进程；无运行job/终端/子智能体。临时脚本/profile留在系统Temp，不属于仓库。
- 边界：URL保存实时查询，不冻结数据；较深页需沿用现有过滤逻辑增量补拉。搜索与详情状态能力现已完成，下一轮勿重复。Cloudflare Pages部署未核验，不将Git推送等同部署成功；本轮无未解决阻塞。

## 2026-12-07 03:00 轮次（success）

- 工作者 tuf-20261207-0300，启动参数 xingchi / gpt-6.1-sol / reasoning_effort=max；起始 main 为 9b10fdab8b94d67e26fa386c8d7a69e56dfd0e0c，独立完成，未再委派。
- 场景与历史差异：02:00 已交付玩家筛选；本轮让用户把当前玩家、三个排序方向和页码发给他人，或在刷新、前进 / 后退后继续原视图。新增“复制当前记录链接”，剪贴板被拒时显示并选中手动链接，不重复把姓名筛选计为新成果。
- 编码前约定：复制链接须在新页面恢复相同行；刷新及历史导航恢复筛选 / 排序 / 页码；连续输入合并为一个历史步骤；空排序可表达，非法参数回默认，越界页按实际结果夹取；保留无关参数；窄屏、键盘及原功能可用。见[场景与验收条件](evidence/2026-12-07-0300/scenario.md)。
- 公开站实测：全新临时未登录 Chrome 打开 https://tuforums.com/levels/2059 ，实际鼠标聚焦 Search player names 并输入 Dehznik，列表只剩 #60 Dehznik、97.38%、1×，地址未变；未操作登录 / Connect / OAuth，阻断认证路径。公开 https://api.tuforums.com/v2/database/passes/level/2059 使用 credentials: omit，HTTP 200，共 77 条且均通过现有有效性规则。没有复用浏览器资料或凭据。
- 改前 / 改后：基线筛选 a、第 2 页 17 行，刷新重置为空筛选 / 第 1 页 / 20 行；本轮地址自动保存视图，刷新和复制到新页面都保留第 2 页，并逐行比较相同。#54 配准度不排序、速度降序，可分享并恢复 iri1a1c 的 1.5×、1× 两次通关。
- URL 契约：player 保留输入原文，accuracy / speed / time 保存 asc、desc 或空排序，page 为正整数；原默认值省略，显式空排序保留。常规更新保留 ref 等无关参数及原锚点，分享链接用 #passesPanel；等待数据面板显示后定位通关区。每次连续输入只创建一个历史步骤，后续键入 replaceState，排序 / 分页 / 清除单独成步；恢复使用 replaceState，不叠加历史。
- 实际验收 **35/35**：31 项真实浏览器检查 + 4 项脚本语法检查；包括实际剪贴板 / 新页面逐行复现、第二页 / 三排序、刷新、前进后退、输入历史合并、Unicode / 空白 / #ID、无排序 / 无效值 / 超页 / 无结果、真实权限拒绝的手动选中链接、Enter 激活、390×844 无横向溢出。额外 API 请求 0、运行异常 0、全局关键记录卡片不受影响。最终精简后完整验收通过，BOM 恢复后语法复查和最终 diff 检查通过。
- 证据：[验收报告](evidence/2026-12-07-0300/verification.md)、[35 项结果](evidence/2026-12-07-0300/checks.json)、[改前记录](evidence/2026-12-07-0300/before.json)、[公开 API 必要字段](evidence/2026-12-07-0300/public-api-snapshot.json)、[官方操作截图](evidence/2026-12-07-0300/official-player-search.png)、[桌面复制结果](evidence/2026-12-07-0300/local-share-id-sort.png)、[390px 手动复制](evidence/2026-12-07-0300/local-mobile-manual-link.png)。全部来自真实公开数据与浏览器操作，无 mock。
- 精简结果：复用原全量通关数据、比较器、分页器、控件样式和公共请求；删除详情中与公共脚本完全相同的 fetchJson 定义（9 行），排序 / URL 读写 / 事件共享 passSortInputs，默认值直接读取原 option[selected]。统一渲染后同步 URL，无额外缓存、接口、依赖、重试或通用状态框架；确认无重复状态源和失效分支。产品部分 +104/-22 行，保留原 UTF-8 BOM。
- 变更：[详情](../level.html)、[详情样式](../assets/level.css)、[README](../README.md)，以及上述八个证据文件。仅定向暂存明确文件；初始化资料、STATE 和 .mnemon/ 未修改或暂存。
- 真实功能交付：提交 a0ec93fd61b457819e5742427453c61a3a24d6a4，题目 feat: share and restore level pass views；git push origin main 退出 0，回执 9b10fda..a0ec93f  main -> main；git ls-remote --heads origin main 核对同一完整 SHA，main...origin/main 为 0 / 0。本交接另行提交以记录已经发生的推送；文档完整 SHA 和最终回执见本轮 closing。未使用强制推送、reset / clean 或全量 stage。
- 资源回收：Browser.close 后 WebSocket 随退出报错，随后实际核验 9347 与 8047 均无监听、匹配本轮独立 profile 的 Chrome 进程为空，确认浏览器已退出；静态服务 job pwsh-54a82d395cb1491b 已 killed 并收集。所有创建的任务均结束，无运行中后台任务 / 终端 / 子智能体；独立 profile 和脚本仅留在系统 Temp，不属于仓库。
- 边界：URL 保存实时视图，不冻结公开数据；上游记录变化时行和页数可能变化。只覆盖详情通关区，搜索与排行榜尚无 URL 状态。Cloudflare Pages 部署未核验，不把正常 Git 推送写成部署成功。本轮无阻塞问题。

## 2026-12-07 02:00 轮次（success）

- 上一尝试 tuf-20261207-0200 已真实返回 stopped，无文件改动、提交或推送；异常根因未知，不能断言为模型故障。
- 恢复工作者 tuf-20261207-0200-max，实际启动参数 xingchi / gpt-6.1-sol / reasoning_effort=max；起始 main 为 725403c5b958d95da63064a7cc8079e40b5f8a68。未再委派。
- 本轮场景与历史差异：热门谱面的通关记录原来仅支持排序及每页 20 条分页，定位某个玩家需要逐页查找。本轮新增玩家名部分匹配（忽略大小写）、`#玩家ID` 精确筛选、匹配数/无结果提示及一键清除，作用于全部有效记录，可继续排序及分页。
- 编码前验收条件：姓名与 ID 匹配正确；输入筛选从第一页显示，排序继续作用于结果；无结果提示与计数明确；清除恢复全部；键盘及窄屏可操作。以上均已实际验收。
- 公开站依据：全新临时未登录 Chrome 中访问 https://tuforums.com/ ，实际点击周谱面后到 /levels/13437；再打开 https://tuforums.com/levels/2059 ，通过 CDP Input.insertText 在 Search player names 输入 Dehznik，列表只留下该玩家，记录链接为 /passes/3683。未点击任何登录或连接入口。
- 公开 API：https://api.tuforums.com/v2/database/passes/level/2059 ，fetch(credentials: omit) 实测 HTTP 200，77 条，现有有效性规则过滤后仍为 77；Dehznik 为 playerId=13、passId=3683；iri1a1c 为 playerId=54，记录 #3930 与 #10995。
- 真实验收：本地 http://localhost:8037/level.html?id=2059 加载公开数据，20 项浏览器检查全部通过。`a` 匹配 37/77，第 2 页 17 行均匹配；`  dEhZ  ` 匹配一条、97.3842%；`#54` 保留两次通关并可按速度排成 1.5×、1×；Unicode、无结果、Tab/Enter 与鼠标清除、全局记录卡片不变均通过。筛选/排序/清除没有新增 API 请求，0 运行异常；390×844 下页面宽度仍为 390。四个脚本语法检查与最终 diff 检查通过。
- 证据：[验收过程与复核步骤](evidence/2026-12-07-0200/verification.md)、[20 项检查结果](evidence/2026-12-07-0200/checks.json)、[官方搜索截图](evidence/2026-12-07-0200/official-player-filter.png)、[本地 ID 筛选及排序](evidence/2026-12-07-0200/local-player-id-filter.png)、[390px 操作界面](evidence/2026-12-07-0200/local-mobile-player-filter.png)。
- 精简结果：复用全量通关数据、原排序比较器、分页器和输入/按钮/表格样式；排序函数接收已筛选集合，输入与三个排序控件共用页码重置函数，计数统一由表格渲染更新；删除无依据的玩家 ID 兼容分支。无新依赖、API、缓存或认证代码。精简后重跑了完整交互验收。
- 变更：level.html、assets/level.css、README.md，加本轮五个证据文件；产品部分共 51 行新增、11 行删除。仅定向暂存明确文件，未改动或暂存 STATE.json、ITERATION.md、MODEL_PROBE.json、.mnemon/。
- 真实交付：功能提交 `9db69e0d7f1617eb18a5a139e410977d3e3cca13`，提交题目 `feat: filter level passes by player name or ID`；`git push origin main` 退出 0，回执 `725403c..9db69e0  main -> main`，`git ls-remote --heads origin main` 返回同一完整 SHA。本交接单独提交，以记录已经发生的功能推送；文档提交 SHA 与最终回执见本轮 closing。
- 资源：已发送 Browser.close 并确认退出，临时静态服务 job pwsh-db79bbad22854fbe 已终止并收集；8037 与 9337 均连接拒绝。无打开的终端、运行中后台任务或子智能体；临时脚本及独立浏览器 profile 留在系统 Temp，不属于仓库。
- 边界/未解决问题：筛选尚不进入 URL，刷新会重置；按当前公开姓名查找，不含历史别名。验收数量是公开数据快照。Cloudflare Pages 部署结果未核验，不把 Git 推送成功写成部署成功。本轮无阻塞问题。

## 已交付能力清单

- 原有：多字段谱面组合检索和分页、谱面详情与全局关键记录、通关表排序/分页、玩家排名、X-Acc/得分计算及 Pages 公开 API 代理。
- 2026-12-07 02:00：谱面详情的全量通关记录玩家筛选（姓名 / #ID）、匹配计数、无结果提示和清除，可与排序/分页组合；键盘及窄屏通过实际检查。后续不要把相同筛选重复当作新功能。
- 2026-12-07 03:00：详情通关视图的 URL 分享与刷新 / 前进后退恢复（玩家、三排序、页码），连续输入合并历史、复制 / 手动链接及分享锚点；35 项检查通过。详情状态能力已完成，后续勿重复实现。

- 2026-12-07 04:00：搜索全字段/三排序/特殊难度/页码的URL分享与刷新/历史恢复、清除全部、剪贴板失败手动链接及详情返回原查询；42项最终检查通过。搜索与详情状态分享均完成，不重复列为待办。
- 2026-12-07 05:00：排名页完整榜单姓名/#ID定位、保留当前排序/范围原位置、匹配数/无结果/清除和多页、390px范围表单可用；47项检查通过。该能力已交付，不再作为新增待办。

- 2026-12-07 06:00：详情通关表每位玩家最佳/全部切换，完整有效集合按当前排序与玩家ID选代表，模式随URL分享/刷新/历史恢复；58项检查通过。已交付，不再列为候选。

- 2026-12-07 07:00：详情通关表ScoreV2原精度显示和不排序/升序/降序，与原all/best、姓名/#ID、分页和URL分享/恢复组合；47项最终检查通过。分数能力已交付，不再列为候选。

- 2026-12-07 08:00：排名当前姓名/#ID、全部八范围、十字段排序/无排序、页码的URL分享与刷新/前后退恢复，复制/真实拒绝手动链接、连续输入历史合并与异步视图隔离；63项最终检查通过。排名状态分享已完成，不再列为待办。

- 2026-12-07 09:00：详情通关表ScoreV2下限/上限闭区间，与姓名/#ID、all/best当前排序代表、分页和URL分享/刷新/历史组合；78项最终行为/计算检查通过，附真实API独立对照、390px和剪贴板/加载时序。已交付，不再列为候选。

- 2026-12-07 13:00：完整榜单国家/地区及unknown筛选，与姓名/#ID、八范围、十排序/无排序、原榜内位置、50人分页及URL恢复组合；54/54最终检查，功能提交fc07694a3663eade8e2092462d98e7776c015681已在origin/main。10点blocked历史保留，地区功能移出当前未交付待办。

- 2026-12-07 15:00：排名完整公开/官网默认玩家集合切换，scope=public及旧链接完整默认，与地区/姓名/数值范围/排序/位置/分页/URL组合；36/36最终独立场景通过，功能提交872be522dbbbd4a2f6f3c4823be1fcc0a49942bd已在origin/main。公开范围切换移出待办，不重复实现。

- 2026-12-07 16:00：公开谱面标签分组单选及与原搜索全条件/排序/分页/URL组合，27/27去重场景、35/35行为断言通过，功能提交9de161de629e54f22b28e094663007f5b25064ad已在origin/main。单标签选谱入口已交付，不重复实现。

- 2026-12-07 17:00：排名通过数闭区间及与两个scope、地区/姓名、原八范围、十排序/无排序、位置/分页/URL历史分享组合，39去重场景/66行为断言通过，功能提交8230930351454d99cb832774c6dd69068a3d47ea已在origin/main。通过数区间不再作为候选，不解释成近期活跃度。

- 2026-12-07 19:00：排名多条件一次清除地区/姓名/十数值上下界、跳页/回首页，保留scope/排序，鼠标/键盘/URL历史/分享/防抖异步组合；12去重场景/26行为断言通过，功能提交015485c55b633b6217bd15b85c09ef8ccc1d58e2已在origin/main。一次清除交互已交付，移出候选。

- 2026-12-07 20:00：排名 ScoreV2 总分闭区间 minTotalScoreV2/maxTotalScoreV2，原精度/0值/原条件AND及URL/分页组合；22场景38实际断言+1未触发skip，3独立公开范围64/8/1。功能6ee97c21d3669ff51dd48456aa39ae46ab88ce5f、最终计数更正e8b63fc548f8a3bbea7b24dacdccacf1f73eeb45已交付，移出候选。

- 2026-12-08 00:00：公开谱面多标签 AND/OR，与原查询/数值难度/排序分页及重复tagId URL组合，默认AND/旧URL/非法值/目录失败明确停止。功能96249b113e069db0bffbc7e79301c99055beba92已交付；本轮15场景22实际断言，2独立公开集合及1官网真实ANY/ALL前后另列；23点未提交实现由本轮完成集成交付，多标签组合移出候选。

- 2026-12-08 02:00：排名Universal通过数闭区间 minUniversalPassCount/maxUniversalPassCount，与六组旧范围、scope/country/name/#ID及原排序位置/分页/URL/历史/分享/清除组合；继承36场景39行为+2诊断+3公开逐项核实，本轮33最终静态/格式检查及28证据持久化/保护检查通过。功能cbca0559f787ed46817fea36ddd13f3eff630a7a已在origin/main；01未提交NEW由02完成集成交付，移出候选。只按公开universalPassCount累计统计解释，不推独立谱面数/活跃/完成度。

- 2026-12-08 06:00：NEW为谱面多标签目录外完整已选摘要与单项移除，复用 `selectedOptions`、原tag change/query/AND/OR、URL/history/share/clear/pager。06先建立 [scenario](evidence/2026-12-08-0600/scenario.md)，再审查04保留实现并完成集成；04的20主+5补充=25条行为断言、独立完整Rolling 75 IDs/4页及官网一次匿名鼠标移除作为继承证据，06新跑仅6项静态/VM/身份审计，new browser/public GET/fixture browser均为0。继承实测从目录滚轮+Ctrl点击2步降为摘要原生点击1步，少1步且不需修饰键；不把继承行为冒称06新跑。证据：[review](evidence/2026-12-08-0600/review.json)、[inherited checks](evidence/2026-12-08-0600/inherited-checks.json)、[benefit](evidence/2026-12-08-0600/inherited-public-benefit.json)、[ID audit](evidence/2026-12-08-0600/id-audit.json)。clipboard/manual fallback、手机OS picker、06官网keyboard/final count、Pages及guard均未验证，保护文件和STATE未改；04已stopped/blocked，05skip。review.json 的 14 项 actualSha256 已在收尾按实际文件重新生成并校验为字符串；功能/证据/文档提交 20ccfcf93739e42bc03f7c4a918aa9b55ee97ed0 已真实推送 origin/main；推送后 live 同 SHA、tracking 0/0、staged/tracked dirty 均为空；完整 push 回执保存在 C:/Users/18595/AppData/Local/Temp/tuf-20261208-0600-review-4e92/feature-push-receipt.json。

## 2026-12-08 14:00 轮次（唯一有限恢复：标签 NOT）

- worker tuf-20261208-1400，xingchi/gpt-6.1-sol/max，无后续委派。先完成独立 read_only_reconciliation_complete：06点HEAD/live 1979784、交付20ccfcf和回执一致、已知marker/PID无写者；原06 closing缺失/运行时根因unknown/未知资源限制保持。lead据此结算占用及04旧快照；本worker不写STATE。
- 产品前段只做匿名官网鼠标键盘 Advanced include Rolling(50)/exclude Tech(52)，实际公开facet为any+excludeIds[52]；页面460未作本地预期。随后运行时failed无栈，按lead停止并完成stopped closing：旧Chrome/context/10登记进程及9617已全退。lead明确授权同一轮 recoveryAttempt=1 后才接续，不复用旧profile。
- NEW：[编码前场景](evidence/2026-12-08-1400/scenario.md)为Rolling但排除Tech或仅排除标签；旧include AND/OR无法表达NOT，06摘要移除也不算排除。新增独立排除目录/摘要及excludeTagId URL；两组AND，exclude任一命中即排除；同ID冲突自然空集。复用一次目录请求与clone、同一摘要渲染/移除、既有URL/history/share/clear、scan/pager和缓存键，未另建查询管线或兼容抽象。
- [独立公开比较](evidence/2026-12-08-1400/public-comparison.json)：fresh credentials:omit完整ID3000–3200原始189条，独立tag membership/BPM计算与5组fresh facet所有页逐项一致；public counts=19/149/0/13/1，普通难度本地counts=18/118/0/12/1。最初空格分隔query返回0，改为现有逗号语法后才形成验收，不把失败当通过。
- [本地实际验收](evidence/2026-12-08-1400/browser-checks.json)：14主行为+4补充行为通过；5集合全部渲染IDs（仅exclude跨6页），重复/非法URL、刷新、历史、原生键盘变更、鼠标单项移除/清除、390px无横溢出、page2 URL、旧include URL、目录失败停止及清除。全页遍历调用应用goToPage，原生输入另列；不冒称所有翻页是鼠标。另inline JS编译、HTML唯一ID、git diff --check通过。恢复GUI浏览器先退出，换新空headless profile；首次点击列表中部改变起点的驱动断言失败，修正为点击Tech选项再键盘后通过。
- 冗余检查：目录仅请求一次，组节点clone；原摘要函数改为两组共享循环，删除仅include的重复路径，既有URL/clear/查询/分页/失败逻辑通用复用；精简格式后重新编译并补验。产品改动仅index.html和assets/index.css；README同步。未验真实剪贴板/手动fallback、手机OS picker、所有排序排列、Pages部署；cognition SDK缺失，未伪造对齐或改.mnemon。
- 交付：功能/证据提交 `bc6455aac20c0001e66497a1333984c075749ecd` 已真实推送 origin/main，push exit=0、live exit=0同SHA、tracking 0/0、暂存/受跟踪改动空。真实回执在 `C:/Users/18595/AppData/Local/Temp/tuf-20261208-1400-r1-a731/feature-push-receipt.json`。45个非STATE保护成员长度/SHA全未变，STATE由lead更新且本worker从未写/暂存。[最终审阅](evidence/2026-12-08-1400/review.json)记录资源身份：恢复headless Chrome37484/创建1796711774286及3 contexts均确认关闭，server3824/创建1796711609255经身份核实后HTTP200关闭，job pwsh-4a37f4e329264273已收齐completed exit0；两个恢复marker匹配进程0、9617/8317监听0，首个GUI31392也不存在。所有临时profile仅保留、不复用；本段交付文档收尾提交SHA由最终closing报告。

## 2026-12-08 15:00 轮次（completed / delivered，详情通关速度区间）

- worker tuf-20261208-1500，实际15:01启动，固定xingchi/gpt-6.1-sol/max及本cwd；独立完成，无新委派/goal/调度。先完整按200行分段读取STATE，核enabled/self/currentRun及productWorkAuthorized。起点main/HEAD/live为0aed2187f5e9114703bb445c0f7774e1f0f040b9，索引/受跟踪改动空；未重开06安全调查，14点NOT保持已交付。STATE仅lead更新，本worker未写/暂存。
- NEW：[编码前场景](evidence/2026-12-08-1500/scenario.md)是只看原速或指定加速范围通关。新增速度上下限，以播放倍数为单位，1为原速；原功能仅排序，不能排除其他倍速。闭区间、任一边可空、相同两端可精确选速，0/负阈值及有限小数保留，不按显示精度舍入。有边界时排除缺失/空白/非有限速度；双空保留旧集合；矛盾保留输入并明确无匹配。
- 契约：完整有效记录→当前四字段排序→可选每位玩家最佳→玩家 AND ScoreV2 AND 速度→20行分页。best始终先选当前排序代表再检查范围，不另挑区间内通关；清除玩家保留两组数值范围，四张全局关键记录不变。minSpeed/maxSpeed复用URL/连续输入历史合并/分享/刷新/前进后退/页码夹取，不碰返回查询与无关参数。
- 本轮新空Chrome profile及4独立匿名context，官网2059实际鼠标关闭Hide Reclears、点速度排序并键盘检索iri1a1c，观察#3930/1倍和#10995/1.5倍。[官网交互](evidence/2026-12-08-1500/official-interaction.json)及[图](evidence/2026-12-08-1500/official-speed.png)。只研究公开页面，未进入登录/Connect/OAuth/SSO，未读既有profile/Cookie/token/认证响应；自动站点请求是浏览器默认，主动GET另外显式credentials:omit。官网原有排序不被冒称为官网已有范围。
- [主动公开快照](evidence/2026-12-08-1500/public-data.json)：1次GET level2059，HTTP200，77条有效通关，1/1.1/1.2/1.3/1.5五种倍速。独立[Python Decimal预期](evidence/2026-12-08-1500/oracle.py)不调用产品算法；持久化版本实际在Temp/repro复算与原预期完全相等。原速1–1为72条；至少1.1为5条；1.1–1.2为#10546/yue/1.2及#4426/Kekman301/1.1，包含两端；1.1–1.3为3条，1.1000000001–1.3为2条。
- [实际验收](evidence/2026-12-08-1500/browser-checks.json)与[方法/边界](evidence/2026-12-08-1500/verification.md)：19个URL场景24行为断言、13项原生及恢复断言、5个构造边界5行为，总42全true，无skip；全局卡片19次不变复核另列诊断，不加数，运行异常0。原生范围端点/玩家/ScoreV2/清玩家焦点/best与排序/复制动作/新文档/真实刷新/Enter第2页/390px Tab输入均实跑。历史用Page.navigateToHistoryEntry；完整多页DOM按唯一公开签名映射ID并与独立有序集合比较，遍历调用既有goToPage，不称全部为鼠标翻页。
- 改前/后默认77个ID和顺序保持一致，首20行所有单元格与[改前快照](evidence/2026-12-08-1500/before.json)一致；旧ScoreV2/#54两行所有单元格相等，未夸大其余57行全单元格复验。ScoreV2 250–900 AND至少1.1有4条。#54默认准度best为#3930/1倍，范围内无匹配；禁用准度、速度降序best为#10995/1.5倍。构造10条临时内存记录核0/负/高精度与缺失值，5场景后finally恢复真实77条，不冒充公开样例。
- 冗余/格式：[最终审阅](evidence/2026-12-08-1500/review.json)。产品仅level.html +27/-13、README +4/-3；两范围条目替换ScoreV2专用分支，删return-only回调包装；复用原有限值函数、唯一sort/best/filter/render/pager、URL编码、事件及scoreRange CSS。新函数/监听器/请求/缓存/状态副本/依赖均0，无无据兼容层。精简后42行为全实跑；1内联脚本与common.js编译、38静态ID唯一，工作区及staged diff --check通过。level原UTF8 BOM、688CRLF/0裸LF，README无BOM/137CRLF/0裸LF保留。lead最终审阅后另删持久化独立计算器未用math导入；同一Temp/repro方式实际复算19组参数、完整有序ID及计数，与原expected逐组全等。产品字节未变，既有42行为不重跑、不增加计数。
- 真实交付：13明确paths定向add，功能/证据提交9b273867437a76bd97762cd4bccd3a59f1470698；commit及push exit0，真实回执0aed218..9b27386 main -> main，随后live同完整SHA、tracking0/0、staged/trackedDirty均空。[完整回执](evidence/2026-12-08-1500/feature-push-receipt.json)。本交接与真实回执另作docs提交，最后docs SHA/回执仅存本轮Temp和最终closing，避免自引用提交。Git push不代表Pages部署。
- 保护/资源：先前15:23审计为47基线成员保留、46非STATE长度/SHA全相等；最终15:29审计为47基线成员仍保留、45非STATE成员不变+1个.mnemon/documents/index.json长度/SHA变化+1个lead-owned STATE。索引变化来源未确认，worker与lead均声明未写/编辑/暂存，完整保留现字节、不恢复；另1个新增未跟踪记忆成员完整保留。STATE lead预期更新只记录元数据不声称字节不变；18个.mnemon仅metadata/hash，无正文读取/写/stage。Chrome52900/parent35132/创建1796713403946，server34564/parent35020/创建1796713539339，经专属profile/server路径和9627/8327 owner核实后正常Browser.close及marker shutdown HTTP200。4 contexts关闭；起点/结束登记进程联合21 PID全退、marker进程0、两端口监听0。server及core/boundary/UI四jobs均completed exit0且输出已收，无terminal/委派，Temp/profile留存不复用、不清理。旧unknown job未查/retry，Harness/SearchFilterHost未动。
- 失败与边界：临时工具/脚本转义及路径检查在实跑前修正；资源ticks与毫秒初次比较不等导致守卫停止，未执行关闭，按原毫秒/父PID/路径/端口核实后关闭；首次即时退出核查两进程仍排空，未重发，独立做文档后再核21 PID全退。未验系统clipboard内容/粘贴、权限拒绝fallback、所有排序排列、真实手机OS、Pages；390×844只是桌面Chrome CSS视口（scrollWidth380），不称手机实机。SDK缺cognition_scan/update_entries/remove_entries/verify，未伪造对齐或为此改.mnemon。

## 后续功能/UI 待办（按预期用户价值排序，尚待核实）

当前没有已经完成完整官网/语义核实、可直接编码的未交付候选。以下是下一轮重新研究的方向，先查历史、真实匿名交互和公开字段，再立差异场景；不将方向写成已验证需求。

1. 详情通关准度上下界：可评估练习者查看达到指定准度的通关，并与速度/ScoreV2组合；需重新核官网准度字段、单位、边界和代表选择语义，不能把普通accuracy先验等同XAcc。
2. 详情玩家与数值范围一次清除：本轮确认现有按钮仅清玩家并保留范围；可评估复合练习查询返回完整记录的操作收益，先用真实交互比较清除前后步数及URL/history/focus，再选择是否实现。排名一次清除已交付，不重复宣称为排名NEW。

详情速度区间（本轮）、14点NOT、06已选摘要单项移除，以及排名Universal累计通过数/ScoreV2总分区间、多标签AND/OR、排名一次清除、单标签、totalPasses通过数区间、公开范围切换、地区、ScoreV2显示/排序/详情区间、通关最佳/全部、姓名定位及三页URL恢复均已交付，不重复列为NEW。下一轮先由lead收齐真实完整closing并维护STATE，再核enabled/占用/分支/真实远端/保护集合；避免旧scope无界调查。
