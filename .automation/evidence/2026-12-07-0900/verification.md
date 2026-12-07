# 09:00 ScoreV2 区间验收

本轮新增详情通关表的 ScoreV2 下限/上限（闭区间），用于寻找达标记录或给定分段；改前只能显示/排序分数。原生输入与姓名/#ID、all/best、当前排序、分页和 URL 分享/恢复组合。最佳模式先按当前排序选每位玩家代表，再检查代表是否在区间内，不从区间内另选替代。四项全局关键记录始终计算完整有效集合。

## 真实公开依据

- 2026-12-07 09:04（UTC+8）重新 GET [公开通关接口](https://api.tuforums.com/v2/database/passes/level/2059)，credentials:omit，HTTP200，77条有效/61玩家：[必要快照](public-api.json)。玩家54 #3930=823.538/1×，#10995=253.981/1.5×，均本轮采集；该集合没有0/缺失，不能据此推断全站没有。
- 全新系统Temp未登录Chrome在[官网详情](https://tuforums.com/levels/2059)真实鼠标键盘搜iri1a1c，切SCR与Hide Reclears：[实际状态](official-interactions.json)、[默认代表](official-best.png)、[全部](official-all.png)、[升序全部](official-ascending.png)。官网观察到姓名/排序/隐藏重过，未发现详情分数范围输入；本地扩展不声称原站已有。官网隐藏重过在SCR升序仍取较高分，本地保持06约定的当前排序取首条，不称官方最佳/排位。
- 未操作Sign in/Where am I?/Connect/OAuth/SSO，不读取复用已有profile、Cookie/token或认证响应；官网自动session请求不读响应。最初改前本地请求沿用旧include，随后发现并将共享fetch和搜索四处公共fetch统一改omit，最终验收均针对修正版本。主动公共API与官网自动资源/头像请求分开，不声称所有资源无Cookie。

## 最终检查组成（不累计失败与重跑）

- [主交互47/47](checks.json)：真实77条跨4页，Python Decimal独立预期逐行核对姓名、原精度分数、准度、速度、本地日期；[独立预期](independent-expected.json)。默认77，≥800为40，250–1500为69，姓名a且该区间34，best/Score降序区间53，端点823.538恰好1。旧链接前20行和全局四卡与[改前快照](before.json)相同。
- #00054、大小写/空白姓名与区间AND；250–300仅253.981；best/Score降序排除高分代表后为空，改升序包含低分代表；切all可恢复。清姓名保留区间、回首页并聚焦。相等、矛盾不交换、真实集合零上限、负小数、双空恢复、NaN/Infinity/1e309/十六进制/杂字/空白/空URL、指数规范化、超页夹取及ref/returnTo/无关锚点保留。
- 主交互还包括实际复制→Ctrl+V→新标签逐单元格一致、禁缓存刷新等待新performance.timeOrigin；姓名/区间连续输入后退一步到编辑前、前进一步到最终值。390px原生Tab/select、真正clipboard-write denied后的手动聚焦全选、实际Ctrl+C/V和视图变更清旧手动链接。运行异常0。
- [边界11/11](boundary-checks.json)：4项真实原生Enter分页/未完成指数不作0/数值0序列化/还原完整真实集合；7项**明确构造的内存计算**，包含0、-0.5、1.5、null、undefined、空串、NaN、±Infinity、单边/相等/矛盾区间，零显示0。未替换上游响应，不将构造记录当作真实通关，不留构造截图；同步finally恢复真实集合与URL。
- [真实时序8/8](race-checks.json)：暂停真实公共通关请求后执行历史变更/后退，继续原请求，完整77条恢复最新250–300/#54；在真实剪贴板成功/拒绝完成后、URL守卫前用CDP断点暂停，切换实际区间再继续，均不显示旧回执/旧手动链接。无mock响应或替代剪贴板Promise。
- [相邻回归12/12](regression-checks.json)：搜索Camellia+ID3000–4000第2页20卡真实复制新标签逐字段恢复；原生评级展开与CDN元数据响应200并取消下载；精确2059查询；排名姓名a第2页50人真实复制、新标签逐单元格及禁缓存新文档刷新；主动API请求合并request/extra-info头名称检查无Cookie/Authorization，运行异常0。
- 共78项行为/计算检查成功，四组最终job均exit0。另[最终审阅](final-review.json)三个改动脚本语法通过、diff --check通过。level/index保留BOM/CRLF，README无BOM/CRLF，两个CSS/JS资产LF。

## 实效、精简与复核

[改前](local-before.png)、[区间第2页](local-range-page2.png)、[最佳升序代表](local-best-range.png)、[390px实际拒绝](local-mobile-manual.png)、[390px区间控件](local-mobile-range.png)。[最后补拍复核](final-native.json)记录一次真实上游谱面请求20秒后Failed to fetch，现有失败提示正常；同一自有会话重新加载新文档后三项公共请求均200，完整77条及250–300/#54恢复253.981、390px页面宽380，无新增产品补丁。此额外恢复不重复计入78项。 本轮编码前已写[场景契约](scenario.md)。可复核入口：`level.html?id=2059&player=%2354&minScoreV2=250&maxScoreV2=300#passesPanel`，选best、Score降序应空，改升序应为253.981；清姓名保持区间，清两边恢复旧集合。

复用完整有效集合、passSortValue、唯一sortedPasses/bestPasses、姓名、分页及分享/历史路径。三项筛选共用控件字典与原有单个输入历史标志，删除三个只用一次的排序别名；没有新增比较器、代表选取、依赖、API、缓存、框架、草稿副本或清除全部控件。URL异步剪贴板仅加当前视图校验。产品level +58/-21、CSS +10；公共请求五处include→omit是授权约束修正，不计作新增功能。

过程中的官网初次切换点击未生效、独立日期UTC/本地时区差异、Chrome history.length上限50、Temp脚本转义和评级toggle异步空列表等待均已定位并真实重跑；只统计上述最终成功任务，不累计烟雾/重跑。

URL保存实时视图，不冻结公开数据；人数/行/代表会随上游变化。Cloudflare Pages部署未实际核验，git push不代表部署完成。SDK无cognition_scan/update/verify，未调用虚构工具或编辑.mnemon。资源退出见[实际进程/端口/任务记录](resources.json)。
