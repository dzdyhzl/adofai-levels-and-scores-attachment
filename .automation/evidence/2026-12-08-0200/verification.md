# 02轮 Universal 通过数集成验收边界

本轮NEW为排名 Universal 通过数上下界 minUniversalPassCount / maxUniversalPassCount。真实公开字段 universalPassCount 是累计统计，与 totalPasses 独立；不是独立谱面数、近期活跃或全谱系完成度。main起点40df6ba3d1eff3568efa369c16268a9fe1f43951已有Universal排序及totalPasses范围，仍无这项筛选；01实现未提交，本轮审阅并完整集成。文档、检查和精简证据不另计新增。

## 交付实现与格式

[本轮编码前契约](scenario.md)引用[01编码前契约](../2026-12-08-0100/scenario.md)。两产品继承hash匹配[基线](baseline.json)，本轮无须补改产品字节。ranking.html只新增6行控件HTML、1行字段说明、1条既有RANGE_FILTERS配置，README仅2条契约行；无新增函数、filter/sort/pager/cache/state/listener/兼容分支或依赖。原字段已由slimPlayer保留，七组AND、boardInputs/defaults、URL/history/share、400ms输入合并、十四边界清除和CSS均走原管线。未确认需要删除的旧死代码，保留有用的单清姓名与一次清除，不为凑数删除。

[最终检查](final-review.json)为本轮实际执行的33项静态/格式/证据审核检查，不计成33条新浏览器行为。2个script标签中1段内联，非空长度19081字符，实际vm.Script编译内联和assets/common.js均通过；43静态ID唯一，七组14控件和说明引用有效。移除8新增行后的原bytes SHA256 ad2903623a4a8cd5c686f2ef1bcbcf900ae9d44e854ae97c476e52219e9bdbae，与01 Temp ranking-before.bin全等；该副本规范LF后与main原blob一致。排名页UTF8 BOM保留，原158 CRLF/477 LF变为165 CRLF/478 LF，原区域逐字节相等，没有字面反斜杠r反斜杠n替代真实换行。README无BOM、136 CRLF保持，其余bytes原样。git diff --check通过；产品diff为ranking +8/-0、README +2/-2。staged检查与真实提交推送回执将在交付记录中另列。

## 继承验收与本轮实际执行

| 类别 | 继承01已实际执行并由02逐布尔复核 | 本轮新执行 |
| --- | --- | --- |
| core受控Page.navigate URL、真实公开数据 | 23场景 / 24行为断言全部true | 0次浏览器行为 |
| UI鼠标键盘与显式受控历史 | 9场景 / 11行为断言全部true | 0次浏览器行为 |
| 内存构造边界 | 4场景 / 4行为断言全部true | 0次新构造浏览器场景 |
| Runtime.exceptionThrown诊断 | core和UI各1，合计2，全true | 0次新浏览器运行诊断 |
| 公开集合比较 | 3条全部true | 0次新公开GET |
| 静态/格式/证据审核 | 不混入行为数 | final-review 33项；精简持久化/来源/保护审核28项 |

合计继承36去重场景/39行为断言（其中32真实数据场景/35行为，4构造场景/4行为），另2诊断、3公开比较。继承skipped数组均空；产品字节不变且无新疑点，本轮按授权不机械重跑这39条，不把静态true、截图、诊断或重复核对加成新增行为。产品NEW的交付以本轮真实集成commit/push为准。

core覆盖双空旧URL50行全部cells、单边、0–0、160–160、负/小数、矛盾、无排序、scope/country/name/#ID、totalPasses/ScoreV2/Xacc交集和URL规范化等。UI覆盖原生两界、完整5页全部209 ID及位置、清姓名、分享新文档和真实刷新、连续400ms历史合并、十四边界一次清除、390×844桌面Chrome Tab/Enter/focus、清除700ms后无晚回写。历史使用Page.navigateToHistoryEntry，core URL使用Page.navigate，不伪称原生浏览器快捷键。窄屏为桌面Chrome，不是手机OS实机。

[构造边界](../2026-12-08-0100/boundary.json)11 literal values为0/null/undefined/空串/空白/bad/NaN/Infinity/-Infinity/0.25/-0.25，4个手写ID期望，finally还原真实3881行及空边界；不冒充上游缺失样本。[独立预期](../2026-12-08-0100/independent-expected.json)保留25个完整case及209完整ID-position，来自独立Python Decimal而非产品filter。改前50行cells与公开原始必要列继续保留。

## 公开依据与比较限制

[公开快照](../2026-12-08-0100/public-snapshot.json)为01主动credentials:omit抓取39页3881唯一玩家的必要11列，universalPassCount全整数/无缺失/0–160，3193个0，3829人与totalPasses不同；Jipper为160/253，Kekman301为95/144（Universal/totalPasses）。不能把Kekman301姓名和95连写为一个数。

[公开比较](../2026-12-08-0100/public-comparison.json)10–50完整3页209 ID与独立快照逐ID一致；0–0仅count3193及首100 raw均0，没有3193全ID比较；160–160最高端点完整集合一致。[官网原生记录](../2026-12-08-0100/official-universal.json)为01系统Temp新空Chrome profile/独立context，以Filter→Universal Passes→Add Filter→10/50/Tab操作，真实请求filters.universalPassCount=[10,50]，原生min0/max160/step1。主动GET显式omit；官网自动默认请求另列，不称全部无Cookie。本轮没有新网站交互，不读或复用任何旧profile/Cookie/token/credentials/认证响应；页面静态Sign in/Where am I文字不是点击授权。

## 证据精简与来源保留

[精简回执](compaction.json)：core 254208→65754 bytes，ui 60115→52720 bytes，合计减少195849 bytes；rows改为原序完整[id, position]二元组，每组保留原对象/cells摘要。原文件分别在C:/Users/18595/AppData/Local/Temp/tuf-20261208-0200-review-6c31/original-core.json及original-ui.json，原hash与17项接续manifest相等。[持久化审核](precommit-audit.json)对读回内容重新构造预期，逐项核33组rows/所有非rows数据/原断言/诊断/元数据一致，完整独立预期和计数来源不改。精简的是重复actual展示，未伪改任何断言，不算产品NEW。

## 失败、资源和未测

Temp检查器先过node --check再执行。新final-review首次node --check报SyntaxError: Unexpected token ')'，修正括号后node --check及实际执行exit0；另一次外层调用文本出现Octal escape，在nested工具启动前失败。证据检查器首次node --check报SyntaxError: Invalid regular expression: missing /，控制字节使read认作binary；重写本轮自建未成功执行的Temp检查器后node --check及实际审核exit0。均未改产品，不把失败计通过。01原review.mjs的SyntaxError与01运行时failed无栈unknown根因分开，不能冒认根因。

本轮没有browser/server/background job/terminal/子委派/goal/调度，未重启01资源。已登记短驱动示例：pwsh42988 parent51608 creation2026-12-07T18:15:35.7972938Z，Node51684 parent42988 creation仅uptime近似；pwsh50808 parent40748 creation2026-12-07T18:18:45.9056627Z，Node10656 parent50808同为近似。前台已返回，不据PID重杀。更早短驱动确切creation/完整children不全，明确unknown。Temp/profile留存；八旧unknown jobs不查询、不retry、不绕scope；本人empty不等于历史全退，Harness52216及未知SearchFilterHost不动。

未测本轮新浏览器/native或公开请求、系统剪贴板readText/粘贴及真实拒绝guard、手机OS picker、Pages部署。push成功只证明Git交付。cognition_scan/update_entries/remove_entries/verify不在SDK，不造接口，也不为对齐读写受保护.mnemon正文；其内容仍只做元数据/hash比较，未知外部新增保留。
