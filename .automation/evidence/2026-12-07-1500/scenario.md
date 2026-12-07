# 15:00 新能力：排名完整公开 / 官网默认范围切换

- 工作者：tuf-20261207-1500；实际路由 xingchi / gpt-6.1-sol / max，独立完成。起点 main da5934b312fde7538db08d1107c7664d0543ef62。编码前写入本契约，STATE.enabled=true、activeWorker与本名一致，未收到停止。
- 用户场景：查看中国地区或某位玩家时，希望切到与官网默认请求相同的公开玩家范围，也能随时回到本工具原完整范围；两种视图都应可分享、刷新、历史恢复。之前只有地区/姓名/数值筛选，无法选择这两种集合。新增能力不重复13点地区功能或08点URL功能。
- 本轮公开依据：全新系统Temp Edge profile和新独立browserContext，鼠标打开Filter Settings，鼠标Country or Region、键盘China、鼠标China后实际1054 Total Results。实际请求为公开leaderboard加flagField=isBanned/flagMode=hide及filters.country=CN。无登录、Sign in、Where am I?、Connect、OAuth/SSO操作；不读profile/Cookie/token/认证响应。官网自动session/头像不与主动omit请求混称。
- 公开数据核实：分别主动credentials:omit读取无flag完整3882人、isBanned/hide完整3843人；全部3882个isBanned均为boolean（true39/false3843）。按字面true排除后的完整ID集合及原始顺序，均逐项等于hide结果；China为1060/1054。这是完整字段及集合验证，非仅凭39人数差推断。实际样本id421=true、无flag第7条、在hide中不存在。人数与字段都是本轮快照，不推断封禁原因、永久状态或其它标记。

## 数据和URL口径

1. 缺省/空/非法scope保留“完整公开范围（原范围）”；scope=public表示“官网默认范围”，排除isBanned===true。旧分享链接不改变集合；完整默认省略scope，不新增另一套URL或缓存状态。
2. 完整集合加载成功后，先按所选榜单范围取子集，再按原数值范围/原比较器排序并计算本页榜内位置，之后地区 AND 姓名/#ID，最后每50人分页。切换范围回首页，保留地区/姓名/全部数值/排序；本地同分按ID，位置不是上游rank，也不承诺与官网rank一致。无排序保留所选集合的上游顺序。
3. 地区选项仍来自完整集合，unknown规则不变。计数显示所选范围总数，分数范围计数与匹配数基于所选范围。空结果提示包含榜单范围，UI解释两个口径及位置。
4. slimPlayer保留公开isBanned；原唯一5分钟session cache更换版本键，避免旧缓存缺字段造成错误隐藏范围。复用原全量加载、比较器、boardInputs、历史、分享回执隔离和分页，不新增API、依赖、独立排序、缓存或状态副本。
5. URL保存实时视图而非数据快照；push不等于Cloudflare部署。

## 验收条件（编码前）

- 改前地区第2页已留截图及50个ID/位置；无scope旧链接改后逐行一致。新public范围与独立公开hide全集按本地排序规则的预期一致，完整和public切换都能验明差异。
- 实际鼠标/原生键盘选择范围，回首页、保留地区/姓名/数值范围/排序；true标记玩家完整可查/public为空；false玩家位置按范围重算。
- public加地区/unknown、姓名/#ID、多数值范围、十排序/无排序、分页/越界与空结果用独立API集合验证。验证必要首/二/末页，不机械遍历历史全部场景。
- 分享URL实际复制或真实denied手动选中后可新文档/刷新恢复；前后退可还原scope。范围改变后旧分享回执不能污染新视图。加载中最终使用最新URL范围，旧cache缺字段不复用。
- 390px控件无页面横溢、原生select键盘可用，表格可内部横滚。审查冗余并精简后，运行改动脚本syntax、diff/staged check及必要实际验收；计数只计最终独立场景，不累加重跑/截图。
