# 04:00 场景与编码前验收约定

- 工作者：tuf-20261207-0400；xingchi / gpt-6.1-sol / reasoning_effort=max，独立实现。起始 main b91f8e367451d7af8b1e9e093d8d43058c62ded4。
- 用户场景：分享组合查谱条件、排序和当前结果页；刷新后继续查询，或进入详情后通过“返回搜索”继续原结果。
- 历史差异：02:00/03:00 只交付详情通关玩家筛选与通关视图分享，本轮作用于谱面搜索入口及详情返回链接。
- 官方真实操作：全新临时未登录 Chrome，在 https://tuforums.com/ 点击 Browse Levels，进入 /levels；鼠标聚焦 Search levels...，输入 artist:Camellia 并 Enter。页面从 8,386 Total Results 变成 712 Total Results，地址仍为 /levels。观察公开 GET /v2/database/levels?limit=50&offset=0&query=artist:Camellia&sort=CLEARS_DESC&deletedFilter=hide&clearedFilter=show&pguRange=P1,U20&availableDlFilter=show。未点击 Sign in、Connect、OAuth 或其他认证入口。
- 公开 API：浏览器 credentials: omit 访问 artist:Camellia, id:>=3000, id:<=4000，HTTP 200、total=105，含 #3053 GHOST (Easy)、#3057 First Town Of This Journey (remake)、#3118 First Town Of This Journey。公开数据实时变化。
- 本地改前：artistName=Camellia，首屏 20 卡、已扫描 40/1883，URL 仍为 /index.html，无法从 URL 恢复条件。

## URL 与交互契约

1. 用 search=1 表示已执行查询（包含全默认查询）；全部字段使用现有控件 ID：levelId、songName、artistName、charterName、vfxerName、matchMode、六个时分秒、min/max Tiles/Bpm/Id/Diff、sortId/Time/Tiles。特殊难度 special 使用稳定名称逗号分隔；page 为正安全整数。
2. 默认值省略；显式“不排序”空值保留。无效 select、非有限/负数范围、非法难度和非法页码回默认；有效文本保留 Unicode、空白和标点；超页按实际结果夹取。无关参数与锚点保留。
3. 查询、排序、勾选、翻页各形成历史步骤；连续编辑同一范围输入合并历史，恢复不新增历史。主查询文本只在提交查询后进入 URL。复制已执行结果的 URL，异步加载时禁用分享，复制失败提供选中链接手动复制。
4. 清除全部条件恢复默认控件和未查询页面，移除本页已知参数，保留无关参数；后退恢复清除前结果。
5. 搜索卡片进入详情携带本站搜索返回地址；详情按钮与搜索导航返回同一条件/页码，外部 returnTo 不生效。

## 可操作验收

- 使用真实公开数据构造组合条件；第 2 页、三排序、特殊难度和数值范围可分享，刷新和新标签页逐卡 ID 一致。
- 浏览器前进/后退恢复查询、排序、页码、清除前状态；连续输入不会逐字污染历史；未提交草稿不污染已执行链接。
- 精确 ID、AND 文本、难度/特殊难度、无结果、无效 URL/超页等与原分页回归。
- 鼠标进入详情并点击返回搜索，恢复原结果；拒绝外部 returnTo；详情原通关分享功能保持可用。
- 实际剪贴板与真实权限拒绝的手动复制、键盘按钮、390px 无横向溢出；无运行异常。
- 精简后运行相关浏览器检查、脚本语法与 git diff --check，通过后才提交推送。
