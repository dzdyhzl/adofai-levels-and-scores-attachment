# 历史榜当前查询页 CSV 下载

新增能力1项：结果区“下载当前页 CSV”，保存当前成功展示的最多20行，不增加API请求、不拉全榜。继承的升降序草稿已审阅整合；CSV为本轮独立新增成果，既有历史查询、分页、跳页、日期导航和固定链接不重复计数。

文件含快照日期、已提交指标/顺序/姓名查询/页码、历史名次、当前公开名称和ID，不含hydrated当前分数，不称历史姓名。未提交编辑不改变文件；加载、空、失败、无效日期禁用。UTF-8 BOM、CRLF、双引号转义保留Unicode及并列名次，公式样本文本前置单引号，界面已说明。

验收按来源分列：

- browser-verification.json：46 checks全通过，7次真实下载，5组独立公开HTTP200 GET与CSV/DOM整页逐行相等（排位分第1/2页、总分降序、姓名、前一天）。键盘下载、草稿归属、跳页、切换、空/非法/失败恢复覆盖，运行时异常0。
- backforward-verification.json：6 focused checks、另4次真实下载；受控浏览器history entry前后退恢复完整DOM和CSV字节，不称原生快捷键。
- race-verification.json：6 focused checks；bounds等待/失败禁用与重试；真实公开HTTP200旧响应在response stage暂停，新真实空结果完成后释放，Network.loadingFinished证明旧响应已完成，仍未恢复旧DOM/CSV。主验收request-stage延迟只是辅助，此补验提供确定回执。
- fixture-csv-boundaries.csv仅受控8条特殊字符/公式/0/并列/null边界，不冒充公开数据。共11次实际下载，其中10次来自公开结果。
- after-desktop-stable.png、after-mobile-stable.png为最终稳定截图，1240/390 CSS视口scrollWidth1230/380，无新增横溢，不称手机OS。较早两张after图仅诊断。
- scenario.md编码前写入；research.json、official-interaction.json、official-history.png记录全新匿名官网See the past真实交互及公开GET；before.png无下载入口。官网自动认证尝试在请求发送前阻止，未登录、不调用认证接口、不复用旧profile；首页部分数据受窄白名单阻止，不解释为官网天然空态。

精简：三个产品/README路径合计+49/-8（含继承草稿）。复用clearHistoryResults统一失效、historyRequest迟到检查、submittedHistory和唯一loadHistoryPage；表格与CSV共用values。只增必要成功页文件状态、转义函数与下载监听器，无新依赖、请求管线或兼容分支；正则去掉重复FEFF显式类。精简后node --check、产品定向diff --check通过。

资源：resources.json/resources-before-close.json/resources-close.json记本人3后台job。首次runtime解析失败exit1且无子资源；首补验Page.goBack不支持后明确停止任务killed，最终改history entry后exit0。主服务marker shutdown200且server-close后强制收束本人树，主任务exit1，无Browser.close ack，不伪称正常退出。11登记PID和61849/61850监听全退，全部输出已收，pending0。Temp/profile保留，不复用。测试驱动修正未引入生产分支。

保护：STATE只读且lead独占；HANDOFF原85行未提交历史完整保留，只追加本轮且不stage。473成员审计见protection-review.json，26保护路径不读内容。仅stage三产品路径与本目录明确证据，不stage STATE/COORDINATOR/HANDOFF/旧证据/.mnemon。lead最终diff与原生任务归属复核放行后才能commit/push；真实SHA/回执后记HANDOFF和Temp，避免tracked摘要自引用。

未验Pages部署、手机OS和每一种表格应用；不跑无关矩阵。cognition工具不可用，未声称对齐、不触碰保护内容。

候选按价值去重：1.两日期历史名次变化，先核缺席/并列语义；2.公开完成记录日期浏览，另轮匿名研究后决定。当前页CSV与整合顺序移出候选，全榜下载不扩大本轮。
