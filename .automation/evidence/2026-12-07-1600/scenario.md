# 2026-12-07 16:00 编码前场景契约

- 工作者：tuf-20261207-1600；实际路由 xingchi / gpt-6.1-sol / reasoning_effort=max。起点 main b2e9ff0eab866648d3d5fffe13000021e51fc459。
- NEW：公开谱面标签单选入口。玩家可从公开目录按组选择 Rolling、Tech、Good For Improvement、VFX 等标签，再与歌名/人员、时长/BPM/轨道/ID/难度组合筛谱，翻页、分享及恢复。现有搜索只覆盖文字/数值/难度，没有标签条件；不是重做04点URL分享或纯装饰。
- 实际公开依据：新Temp未登录Edge profile及Target.createBrowserContext，访问 https://tuforums.com/levels；鼠标Tags→Rolling，8387→874 Total Results；实际请求 facetQuery={"v":1,"combine":"and","tags":{"mode":"simple","op":"or","ids":[50]}}。未点击任何Sign in/Connect/登录入口。主动目录GET /v2/database/difficulties/tags credentials:omit 返回200，Rolling id50/group Play Style；下一步保存必要目录和返回证据。
- 数据口径：使用公开标签目录原名及分组，不自行推断技能难度、质量或推荐程度；仅单标签，不冒称提供官网全部布尔组合。向现有levels公开GET添加同结构facetQuery，其余原范围不变；本工具原默认集合/排序与官网deletedFilter/pguRange等不同，不能把两边总数混称一致。
- 默认/旧URL：不选标签为原全部，旧链接不改变含义。tagId仅接受目录中option的精确ID串，空/非法/未知回全部并省略；合法值自动保存，page/其它参数/锚点按原路径。精确谱面ID仍优先并忽略其它条件（包括标签）。目录加载失败时不执行带tagId查询、不悄悄扩大结果；不含tagId的原查询可用，清除全部可退出失败视图。
- 实现：复用原urlControls/default值、restore/clear、doSearch/token、扫描补拉/分页、唯一客户端过滤。tagId纳入当次扫描快照和缓存键，切换回首页；变更期间旧请求不能覆盖新结果。公开目录只加载一次，不新增依赖/持久缓存/代理路径。
- 可验收：实际选择标签后所有页ID与独立公开facet查询+原客户端过滤一致；组合及无结果；旧URL无标签逐项不变；切换标签回首页且保留其它条件；分享新文档/刷新/历史/清除与详情返回保留；非法/未知、精确ID优先、目录失败和加载切换不误扩结果；390px原生键盘操作与页面不横溢。按风险选择必要用例，截图/语法/重跑不重复计最终数量。
