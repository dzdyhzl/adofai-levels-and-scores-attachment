# 2026-12-07 03:00 分享与恢复验收

本轮新增详情通关记录的可分享 URL 视图：当前玩家筛选、准度 / 速度 / 日期三个排序方向及页码自动进入地址；复制链接在新页面恢复相同行；刷新、前进与后退恢复视图。连续输入按一次编辑合并历史步骤，复制被拒时提供选中的手动链接。02:00 的玩家筛选已存在，本轮交付的是分享与恢复能力。

## 公开依据与改前对照

- 独立全新临时 Chrome profile，CDP 9347，未登录、未复用历史资料，未操作登录、Connect、Submit 等入口；阻断 auth/login/signin/oauth 路径。
- 实际打开 https://tuforums.com/levels/2059 ，在 Search player names 使用鼠标及 CDP Input.insertText 输入 Dehznik，榜单只保留 #60 Dehznik，97.38%、1×，URL 仍为原地址。[官方操作截图](official-player-search.png)。
- 公开 https://api.tuforums.com/v2/database/passes/level/2059 使用 credentials: omit，HTTP 200，77 条且全部通过原有效性规则。Dehznik playerId=13 / passId=3683；iri1a1c playerId=54，两次记录为 #3930（1×）和 #10995（1.5×）。[必要字段快照](public-api-snapshot.json)。
- 在基线 9b10fdab8b94d67e26fa386c8d7a69e56dfd0e0c 上，本地筛选 a 并到第 2 页时为 17 行，地址未改变；刷新重置为空筛选、第 1 页、20 行，且没有分享按钮。[改前实测记录](before.json)。编码前约定见 [scenario.md](scenario.md)。

## 实际验收结果

本地 http://localhost:8047/level.html?id=2059 ，直接加载真实公开数据，没有 mock。禁用浏览器缓存后对最终精简代码执行完整验收；31 项浏览器交互和 4 个脚本语法检查全部通过，共 **35/35**，详见 [checks.json](checks.json)。

- 地址与历史：连续输入 abc 只增加一个历史步骤；后退恢复空筛选，前进恢复 abc。筛选 a 后第 2 页 17 行，刷新恢复同一页与相同行内容。改变日期排序回第 1 页，前进 / 后退能在此前第 2 页与新排序之间恢复。清除筛选后，后退恢复原 #54。
- 实际复制与新页面：#54、准度不排序、速度降序、日期降序，系统剪贴板中得到包含 player=%2354、accuracy=、speed=desc、time=desc 和 #passesPanel 的链接；新页面恢复 1.5×、1× 两行及全部字段。另一个 a / 三个排序 / 第 2 页链接在新页面逐行比较相同。[桌面复制结果](local-share-id-sort.png)。
- 异步锚点：实际验收发现初始隐藏面板不能由浏览器直接定位，已改为在记录加载并显示后滚动；复制链接打开后记录区域确实可见。没有增加等待重试或兼容分支。
- 字符与参数：保留输入原文及空排序，大小写与首尾空白的 dEhZ 链接仍只匹配 Dehznik；Unicode みけ 匹配两条。非法排序回默认，负数 / 小数 / Infinity 页码回 1；a&page=999 规范化到第 2 页。无结果输入按文本处理，提示明确，页码回 1。ref 等无关参数与原锚点在常规状态更新中保留，分享链接定位到通关区。
- 剪贴板与窄屏：以真实浏览器权限拒绝 clipboard-write，验证手动链接显示、焦点与全文选中；390×844 下文档宽度 390，复制按钮和手动链接均在视口内。恢复权限后真实 Enter 键激活复制。[窄屏拒绝复制路径](local-mobile-manual-link.png)。
- 回归与请求：姓名 / ID 筛选、速度与日期排序、清除及分页继续正常；全局首通 / 最高得分 / 准度 / 速度卡片不随筛选改变；视图变化和同页历史导航额外 API 请求为 0，Runtime.exceptionThrown 为 0。
- 静态检查：bundled Node vm.Script 编译 index.html、level.html、ranking.html 内联脚本及 assets/common.js；均通过。最终 git diff --check 通过。

## 精简与范围

复用原全量记录、排序比较器、页码器和控件样式。排序、URL 读写和事件绑定共享 passSortInputs 映射；默认值读取原 option[selected]，不复制一套默认配置。渲染后统一同步 URL，恢复只 replaceState；普通操作 pushState，连续输入再 replaceState。删除 level.html 中与 assets/common.js 完全相同的 fetchJson 定义，复用公共请求实现。没有新依赖、接口、认证、缓存或通用状态框架。精简后完整浏览器验收通过。产品部分 +104/-22 行。

URL 恢复实时数据视图，不冻结数据；公开记录新增或修改时行和页数可能变化。仅覆盖详情通关区，搜索与排名页状态尚未进入 URL。Cloudflare Pages 部署结果未核验；推送回执见本轮 HANDOFF 与 closing。
