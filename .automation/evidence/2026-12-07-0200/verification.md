# 2026-12-07 02:00 公开交互与验收证据

- 浏览器：独立新建临时 Chrome profile，CDP 9337，无登录操作、无现有资料复用；auth/login 路由设置阻断。
- 官方页面：https://tuforums.com/levels/2059 （BIKE）。在 Search player names 使用 CDP Input.insertText 输入 Dehznik，列表变为 #60 Dehznik、97.38%、1×，通关记录 #3683。
- 公开 API：https://api.tuforums.com/v2/database/passes/level/2059 ，credentials: omit，HTTP 200，77 条，隐藏/删除/重复标志过滤后 77 条。playerId=13 为 Dehznik（#3683），playerId=54 为 iri1a1c（#3930、#10995，1× 与 1.5×）。

## 本地新增能力与实际验收

场景：谱面详情原有排序和每页 20 条分页，但查找某个玩家需要逐页浏览。本轮新增一个作用于全部有效记录的玩家筛选输入框，支持姓名部分匹配和 `#玩家ID` 精确匹配；输入立即回到第一页，排序继续生效，清除后恢复全量记录。

- 实际验收 URL：http://localhost:8037/level.html?id=2059 。独立临时 Chrome 通过 CDP 加载本地静态页面，直接读取公开 API；使用真实数据，没有 mock、登录或认证请求。
- 最终自动交互结果见 [checks.json](checks.json)：20 项全部通过，API HTTP 200，77 条有效记录。数据是验收时的公开快照，将来数量可能变化。
- 分页：初始 20 行，键盘跳到第 3 页；输入 `a` 后回第 1 页，匹配 37/77，跳第 2 页显示剩余 17 行且全都匹配，验证筛选作用于全量记录。
- 姓名：`  dEhZ  ` 返回 Dehznik 一条，准度 97.3842%；`Iri1` 返回 iri1a1c 两条；`みけ` 返回两条，验证部分匹配、空白修剪、大小写和 Unicode。
- 玩家 ID：`#54` 返回 iri1a1c 两次通关（1×、1.5×），关闭准度排序并选速度降序后为 1.5×、1×；`#13` 返回 Dehznik。没有将正常 reclears 错当重复数据删除。
- 无结果与清除：不存在且包含 `<img>` 的输入显示 0/77、明确提示并隐藏分页；Tab/Enter 激活原生清除按钮，恢复全量与焦点；实际鼠标点击清除同样通过。纯空白输入显示全量。
- 回归与性能：筛选不改变首通/最高得分/准度/速度卡片；输入、排序、清除没有新增 API 请求；未捕获到 Runtime.exceptionThrown。
- 窄屏：390×844 下 document.scrollWidth=390；输入框及清除按钮均在视口内，表格保留原有容器横向滚动。
- 语法检查：使用 bundled Node 的 vm.Script 编译 index.html、level.html、ranking.html 内联脚本和 assets/common.js，均通过；最终产品差异 `git diff --check` 通过。

## 截图与复核方式

- [官方公开玩家搜索](official-player-filter.png)：https://tuforums.com/levels/2059 ，Search player names 输入 Dehznik，列表留下该玩家。右下角的官方 mod 提示未操作；未点击 Sign in 或 Connect。
- [本地 #54 筛选与速度降序](local-player-id-filter.png)：匹配 2/77、1.5× 与 1×，全局关键记录仍保持整首谱面数据。
- [本地 390px 玩家筛选](local-mobile-player-filter.png)：`#13`、清除和原有排序控件均可使用。
- 手动复核：用静态 HTTP 服务打开上述本地页面，依次执行跳页 → 姓名/ID 输入 → 速度排序 → 不存在姓名 → 清除。先查看匹配计数再查看行和页数；公开数据变化时以当次 API 快照为准。

## 精简结果与边界

复用已有全量记录、排序比较器、分页器、输入按钮样式及横向表格；排序函数改为接收筛选后的集合；输入和三个排序控件共用页码重置函数，计数只有一个渲染来源。移除无依据的玩家 ID 兼容分支，没有新增依赖、请求接口、缓存或认证代码。

筛选状态暂不写入 URL，刷新会重置；当前按公开玩家名而非别名搜索。此证据验证的是本地实现及真实公开数据，未据此宣称 Cloudflare Pages 部署成功。
