# 00:00 轮次集成前场景契约

工作者 tuf-20261208-0000，实际于 2026-12-08 00:28 启动，provider=xingchi / model=gpt-6.1-sol / reasoning_effort=max，cwd=G:/adofai/code/level and score attachment。起点 main/HEAD/live origin 为 e8b63fc548f8a3bbea7b24dacdccacf1f73eeb45；STATE.enabled=true 且 activeWorker 为本人。STATE 仅由 lead 维护。

## 场景和与已提交版本的差异

练习者需要找同时有 Rolling(50) 和 Good For Improvement(83) 的谱面，或放宽到任一特点。已提交 16 点版本只能单选；23 点已按其编码前场景实现但未交付。本轮明确继承 index.html、README.md 和 23 点 scenario，审阅并最终集成交付 AND/OR；最终集成此尚未交付功能算本轮 NEW，单独文档和旧修复不算 NEW。本文在本轮任何产品补改之前写入，补改以此契约为准。

## 数据、默认和 URL 契约

- 公开分组目录原生多选，DOM selectedOptions 是唯一标签状态；默认 AND 同时具备，OR 至少一个。原数值/文本/难度条件与标签结果 AND；复用原扫描补页、排序和分页，不另做客户端标签过滤或第二状态。
- 请求使用公开 Advanced facet：v=1, combine=and, tags.mode=advanced, groups=[{quantifier:all 或 any,ids:[50,83]}], betweenGroups=and, excludeIds=[]。本轮不做排除或嵌套分组。
- 不选标签不发 facet；旧单 tagId 保留原集合。重复 tagId 去重，按目录顺序序列化；空、非数字、非目录精确值（如050）、不存在 ID 丢弃。tagOp 缺省/空/非法回 AND 并省略；or 保留。无关 query/hash 必须保留。
- 精确 levelId 优先全部筛选；目录失败且 URL 有非空 tagId 时明确停止，不偷偷变宽泛；清除全部恢复无条件、AND、隐藏结果并焦点回 ID；刷新可重试目录。
- 标签和组合可随分享、分页、刷新、浏览器历史恢复。空交集明确无结果；实时 URL 不冻结数据，不将官网总数与本地默认排除特殊难度的数量混同。

## 本轮验收与证据区分

1. 审阅继承 before/after、10 去重场景13断言和4独立公开集合断言；它们只算继承，不冒充本轮新运行。
2. 本轮新空系统 Temp profile 和独立 context，本地真实鼠标清除、模式恢复；受控 URL 重复/非法/空/默认与无关参数/hash；旧URL单标签等价以继承证据为主。
3. 本轮精确ID优先、目录阻断停止/清除和刷新恢复、独立空交集、BPM/难度闭区间 AND。
4. 390px 实际布局，真实键盘多选和键盘清除；必要时补实现，补改后重新验相关路径。
5. 主动公开 GET 显式 credentials:omit，公开 raw 预期独立计算，不调用产品过滤函数；官网真实动态鼠标键盘在本轮新 profile 核对 ANY/ALL，继承证据单列。禁止登录、认证 API、凭据读取及复用旧 profile。

场景与实际布尔断言去重；未执行/guard 未触发单列 skip；截图、语法、失败尝试与重跑不凑数量。每次产品补改后与提交前检查冗余，优先复用现有查询/URL/默认值/扫描及分页，保留 UTF8 BOM 和原 CRLF 分区。仅明确路径 stage/commit/push，保护原45集合且不改 STATE/.mnemon。约00:55前完成正常关闭本人资源、完整真实交付回执与 HANDOFF；push 不等于 Pages 部署。
