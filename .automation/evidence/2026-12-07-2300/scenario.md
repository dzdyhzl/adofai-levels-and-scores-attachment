# 23:00 编码前场景与验收契约

工作者 tuf-20261207-2300；实际路由 xingchi / gpt-6.1-sol / max；起点 main e8b63fc548f8a3bbea7b24dacdccacf1f73eeb45。本文写于产品修改前。STATE.enabled=true，activeWorker 与本人一致；自动交付策略为检查通过后 commit_and_push origin/main。

## 用户场景和 NEW 差异

练习者要找同时具有 Rolling 玩法和 Good For Improvement 特点的谱面；也可放宽为具有其中任一特点。16 点仅支持一个公开标签，不能直接表达交集或并集。本轮把已有公开目录升级为多选，加“全部标签（AND，默认）/ 任一标签（OR）”，继续与歌名、作者、ID/时长/BPM/轨道/难度范围等原条件组合。不是重做单标签、文档整理或装饰。

改前实际记录：旧 URL `?minId=3000&maxId=4000&tagId=50&page=2` 只能选 Rolling，select.multiple=false，第二页 20 个谱面 ID 已独立留在 Temp/before.json 与 local-before.png。改后可在同一目录 Ctrl/Command 点击多个标签，或用键盘多选；明确显示多选提示，手机使用原生多选。

## 公开依据

本轮系统 Temp 全新空 Chrome profile + 独立 browserContext，真实鼠标/键盘访问 https://tuforums.com/levels ，先在 Simple 选 Rolling（单标签 874 条），再进入 Advanced 添加 Good For Improvement，原生切换 ANY / ALL。只捕获公开 levels GET 的 URL 与响应体；未读认证响应、Cookie 或凭据，未点击 Sign in / Connect 等入口。官网自动 session/头像请求与主动 credentials:omit 请求分开，不声称所有自动请求无 Cookie。

- Advanced ANY：`facetQuery={v:1,combine:"and",tags:{mode:"advanced",groups:[{quantifier:"any",ids:[50,83]}],betweenGroups:"and",excludeIds:[]}}`，HTTP 成功，total=1267。
- Advanced ALL：同一结构，quantifier="all"，total=362。
- ALL 排除 Tech：excludeIds=[52]，total=179；其余正向条件不变。排除表明否定是独立字段，本轮产品不提供 NOT 或多层条件组。
- 原生请求/响应证据：Temp/official-native-proof.json、official-final-proof.json；最终报告会保存精简到仓库的公开证据。Simple 转回的另一次响应等待超时，没有拿它作为多标签 Simple 成功证据。
- 独立公开抓取：对 ID 3000–4000 另发无 facet 的公开 GET，credentials:omit，共 899 原始谱面、9 页；另取 67 标签与 91 难度目录。预期直接从原始 tagIds 计算交/并集合，再按公开难度与现有默认范围筛选，不调用产品函数生成预期。

## 产品语义

1. 默认 AND：所有已选标签均须具备。OR：任一已选标签即可。无标签时不发送 facet，不限制标签；仅一标签两种模式等价。请求统一使用官网已验证的 Advanced 单正向组，复用原 query/sort/refill/pagination。
2. 标签仍来自公开分组目录，不硬编码 ID。URL 重复 `tagId` 表示多选，`tagOp=or` 表示任一；AND 默认省略 tagOp。旧 `tagId=50` 保留原单标签集合。相同 ID 去重，序列按目录顺序规范化；空、未知、不精确匹配的 ID 丢弃，全部非法时回不限。非法/空模式回 AND。
3. 保留无关 URL 参数和锚点；分享、刷新、浏览器前进后退恢复标签集合、模式、原条件与页码。链接保存实时查询，不冻结上游数据。
4. 组合/标签变化重查并回第一页；清除全部移除所有标签及模式，继续原清除焦点/历史规则。精确谱面 ID 查询始终优先于标签和全部筛选，目录失败亦如此。
5. 目录失败时控件不可用，带非空 tagId 的 URL 查询明确停止，不能静默扩大结果；清除全部仍可恢复原搜索。
6. 单一 DOM 选中集为标签状态源，原 scan 为请求快照；不增加第二筛选、分页、排序、缓存或状态框架。保 vanilla，无新增 builddeps，保 UTF-8 BOM 与原行尾分区。

## 验收（待实施后执行，不把计划计通过）

- 独立原始数据计算 AND/OR/单标签集合，与另取的公开 facet 返回和产品实际行 ID 逐项对照；包括原数值/难度条件组合、无结果和分页 refill。
- 真实鼠标/键盘多选、切换模式、回第一页、旧 URL 第二页、分享/刷新/前后退/清除、精确 ID 优先、空/重复/非法 URL、目录失败均执行布尔断言。
- 390px 无横向溢出，键盘操作可用。原生行为与受控 Fetch/Debugger/URL 构造场景逐项标注；未触发分支记 skip，失败尝试不凑通过数。
- 实现后和提交前检查冗余，完整 diff review；相关语法与 diff 检查通过；仅定向 stage 本轮路径，验证 origin/main 后提交推送。

Temp 根目录：C:/Users/18595/AppData/Local/Temp/tuf-20261207-2300-bd4c；profile 与驱动保留，不纳入版本库。
