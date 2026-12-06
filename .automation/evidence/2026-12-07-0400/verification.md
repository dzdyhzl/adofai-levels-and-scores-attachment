# 2026-12-07 04:00 搜索结果分享验收

- 路由：xingchi / gpt-6.1-sol / reasoning_effort=max，独立工作，未再委派。基线 main b91f8e367451d7af8b1e9e093d8d43058c62ded4。
- 新能力：谱面搜索全部现有组合条件、三排序、特殊难度与页码进入 URL；复制结果、新标签恢复、刷新、历史导航、清除、详情返回均可操作。与前两轮详情通关筛选/分享属于不同入口。
- 最终验收 **42/42**：38 项真实 Chrome CDP 交互 + 4 项脚本语法，见 [检查结果](checks.json)。最终浏览器使用全新未登录 final-profile，禁用 HTTP 缓存，导航/刷新等待 performance.timeOrigin 改变后再比较。无 mock、未登录、未读取或复用旧 profile/凭据/令牌。运行异常 0。

## 公开依据与数据

此前在全新未登录会话访问 https://tuforums.com/ ，鼠标点击 Browse Levels，搜索框输入 artist:Camellia 并按 Enter：8,386 Total Results 变成 712，URL 保持 /levels。未触碰 Sign in / Connect / OAuth；认证路径由浏览器请求拦截规则阻断。见 [官方实际搜索](official-level-search.png) 和编码前 [场景约定](scenario.md)。

公开 API https://api.tuforums.com/v2/database/levels ，组合 query=artist:Camellia, id:>=3000, id:<=4000，浏览器 credentials:omit 实测 HTTP 200、total=105。[必要字段快照](public-api-snapshot.json) 保存返回的前 100 条（上游单次上限 100，并非全部 105）；实际分页验收补拉至扫描 105 条。官方默认筛选与本工具口径不同，不能把 712 与此范围的 105 混称同一结果总数。

## 可操作复核

1. 用 HTTP 静态服务打开 index.html?artistName=Camellia&minId=3000&maxId=4000&search=1&page=2&ref=0400#result。第 2 页 20 卡，首项 #3593 Hello (BPM) 2024。复制到新标签，刷新并逐卡对比；第 1 页跳转、后退、前进、清除再后退均恢复原条件和对应卡片。
2. 把 ID 排序设为“不排序”、时长降序、轨道数升序，翻至第 2 页刷新；连续编辑 minId 3200、3300 只增加一次历史，后退回原排序/第 2 页。
3. exact + 歌名 First Town Of This Journey + 曲师 Camellia + 采音师 Appeal + 特效师 연석이2；时长 0:0:1–0:20:0、轨道数 1–20000、BPM 0.5–1000.5、ID 3000–4000、难度 P1–U20，再保存特殊组 Unranked/P0、三排序，命中公开 #3118，完整刷新一致。见 [桌面结果](local-combined-search.png)。
4. 范围 ID 3156–3182 默认不显示 #3156，实际勾选对应特殊难度后出现；刷新卡片和选中组保持一致。非法排序/匹配模式/NaN/Infinity/负数/非法难度回默认；page=2.5 回 1、page=999 夹取实际末页且刷新不变；无结果仍可分享；精确 ID 2059 优先于其他条件且移除分页。
5. 从范围结果第 2 页点击卡片，详情的顶部导航和“返回搜索”保留完整条件/页码；实际返回逐卡一致。外部 returnTo=https://example.com/ 被忽略。原详情 id=2059&player=%2354&accuracy=&speed=desc 仍显示 iri1a1c 的 1.5×、1× 两行。
6. 查询期间施加 400ms 网络延迟并输入未提交草稿，已执行结果及分享 URL 不受影响。真实拒绝 clipboard-write 权限后显示并选中整段手动链接；390×844 的 scrollWidth=innerWidth=390。授权后用完整原生 Enter 事件激活分享，手动容器真实隐藏。见 [390px 手动链接](local-mobile-manual-share.png)。

## 精简与检查

- 复用已有控件、默认 option、过滤器、补拉和分页路径；没有新增依赖、API、通用状态框架或持久状态副本。
- 删除无读取者的卡片 dataset.diffId/search/songRaw/dlLink 和重复元数据组装；删除 refreshInFlight 门闩及重复的刷新加载/异常/渲染流程，统一调用 doSearch。范围和排序事件共用原控件列表。
- 把查询缓存失效集中到 doSearch 的缓存复用前；移除 fetchLevelsChunk 中太晚的重复判断。异步查询固定当次查询/排序/筛选快照，渲染后只同步实际夹取页码，避免草稿污染链接和过期请求覆盖。
- 实际截图审查发现通用 label 样式会覆盖 hidden，手动字段改为带 label 的普通 div 容器，补验默认隐藏/拒绝显示/成功隐藏。等待面板动画和真实绘制后重拍，未用空白截图冒充结果。
- 最终 38 项交互在上述精简和容器修正后通过；随后保留原 UTF-8 BOM（两 HTML）和 CRLF，4 项语法与 git diff --check 通过。产品代码 +198/-95 行（index、level、index.css）；README 另增 2 行。

## 交付边界

URL 保存实时查询，不冻结公开数据；上游变化时结果/页数可能变化。现有客户端过滤需增量补拉，较深页会请求更多公开数据。原有原生 HTML/CSS/JS 无构建依赖结构保留。运行时中途异常退出原因不可见；确认旧端口/进程已消失后才重建最终验证会话，没有并行工作者。Cloudflare Pages 部署未核验；Git 提交和推送事实记录在 HANDOFF 与 closing。
