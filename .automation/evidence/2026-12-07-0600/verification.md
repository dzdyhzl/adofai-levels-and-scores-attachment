# 06:00 最终验收记录

本轮新增详情通关表的“全部通关 / 每位玩家最佳（按当前排序）”模式；编码前的场景、历史差异与验收条件已经写在 [场景约定](scenario.md)。工作者 tuf-20261207-0600，实际启动 provider=xingchi、model=gpt-6.1-sol、reasoning_effort=max，无后续委派。

## 公开依据与规则

- 全新系统 Temp profile + incognito Chrome 实际访问 https://tuforums.com/ ，首页轮播实点进入 /levels/10159 后核对并打开 https://tuforums.com/levels/2059 。关闭 TUFHelperLite 提示 X，鼠标输入 iri1a1c，点击 Hide Reclears 右侧轨道，不点击 Sign in / Connect / OAuth。独立 CDP 主动阻断认证路径，公开 fetch 显式 credentials:omit，不复用现有浏览器资料。
- Hide Reclears 开启且默认得分排序时仅 #3930（玩家54，1×，99.07259%，Score V2 823.538）；关闭后可见 #10995（1.5×，97.26911%，253.981）。重新开启并真实点击速度排序，代表记录变为 #10995，故不能假定固定“官方最佳”。[默认代表](official-best.png)、[全部两种速度](official-all.png)、[速度代表](official-speed-best.png) 是真实截图。
- GET https://api.tuforums.com/v2/database/passes/level/2059 ，credentials:omit，HTTP200，完整数组77条、61个 playerId，本样本隐藏/删除/重复排除0。公开返回包含 id、playerId、player.id/name、accuracy、speed、scoreV2、vidUploadTime 和有效性标记，无 rank、score、isReclear、reclear。仅持久化必要字段，见 [公开实测及字段](research.json)。
- 本工具明确按已启用的准度→速度→时间优先级、各自升降序先排序完整有效集合，再按 playerId 取首条，之后筛选和分页。均不排序或完全同序时按通关ID升序；缺失排序字段置后，缺失通关ID保持响应顺序，缺失玩家ID分别保留；同名不同ID不合并。默认仍为全部，可随时恢复不同速度/准度的全部记录。此规则描述当前视图，不声称官方排名或固定最高分。

## 最终检查与复核步骤

最终 **58/58**，具体实际值见 [检查结果](checks.json)：精简后完整浏览器/公开数据与边界计算套件56项，补充新标签页“最佳模式第2页20行”1项，改动详情脚本语法1项；另 git diff --check 通过。失败的调试尝试未累加到成功计数，未用mock替换公开响应。

1. 本地静态页打开 level.html?id=2059#passesPanel，默认全部77条、20行/页、4页；#54显示1×和1.5×两条。
2. 原生键盘选择最佳模式，#54默认取1×；准度选“不排序”，速度降序，取1.5×；切回全部恢复两条。时间升/降、准度升/降和均不排序ID稳定规则均经过公开样本验证。
3. 部分名称不区分大小写、#ID精确匹配、空结果/隐藏分页、清除恢复61条；逐页收集最佳模式四页共61个不同玩家，与完整公开集合61个ID吻合。模式变更复位第一页，全部末页17条，页码输入Enter可用。
4. “复制当前记录链接”真实写剪贴板，原生Ctrl+V粘贴并核对 records=best、#54、排序和锚点；实际Page.reload、浏览器后退/前进、新标签第2页恢复均通过。非法records回全部，page=999夹取第4页，已有搜索returnTo保留。全局四张关键记录卡片逐项保持一致。
5. 单独计算样例检查数值/日期缺失值置后、完全同序按通关ID升序、同名不同ID分别保留以及无玩家ID两条分别保留；这些仅补充样本未涵盖的边界，不伪称上游真实记录。
6. 390×844原生select、键盘切换、筛选可用，document不横向溢出，通关表自身横滚；[桌面结果](local-best-player.png)、[390px结果](local-mobile-best.png)、[全部记录](local-all.png) 均已目视检查。最终运行异常0。

早期验证工具修正：CDP的Ctrl+A缺少Windows键码导致文本未替换，补键码后重验；后台标签的动画帧等待被节流，截图前激活标签；无痕Clipboard.readText权限被拒，改用真实Ctrl+V验证本次刚写入的链接。上述均未以产品修补或mock掩盖。06:03附近运行时异常根因不可见，06:18恢复同一工作者，恢复前无写入/资源；此后独立完成。

## 冗余检查与格式

- 将原准度、速度两组重复转换合并至既有 passSortValue，并把缺失日期统一为null；删除无排序直接返回的分支，让ID稳定规则由同一个比较器处理。
- 删除新增去重中的 player?.id 兼容回退，只使用公开且与既有ID筛选一致的 playerId；不按姓名去重，未知ID不猜测。
- 模式复用原全量数据、比较器、renderTable、页码重置、事件循环、URL同步/恢复与原生控件样式，无新依赖、请求、缓存、重复状态或通用框架。最终产品 level.html +37/-20；README +3/-2，无CSS改动。最终diff逐段审查，确认无未用代码/重复逻辑/失效分支。
- 精简后恢复原UTF-8 BOM并完整重跑56项；后续补充两项通过。level.html和README保留原CRLF，README无BOM，与Git原格式相同；没有全文件格式噪音。

## 资源与边界

[资源实证](resources.json)：Browser.close真实返回{}，Chrome主PID55752及17个子PID、Python35864全部不存在；launcher job pwsh-57526b2c1ac64951 completed/exit0、server job pwsh-ba7d1226e9ad48cb killed且均已收集。9377/8077均ECONNREFUSED、无监听，无运行job或终端。仅关闭本轮资源，Temp脚本/profile保留，不属于仓库。

URL保存实时视图，不冻结数据；人数/页数随上游公开数据与既有缓存变化。缺失数据不推断官方排名，ScoreV2表格显示/排序仍为下一候选。Cloudflare Pages部署未实际核验，Git推送不等同部署。当前SDK未暴露cognition_scan/update/verify，未调用虚构工具或修改受保护.mnemon。最终实际提交/push回执随后记录在交接与closing。
