# 2026-12-08 02:00 Universal 通过数集成契约

worker tuf-20261208-0200；实际固定 provider=xingchi / model=gpt-6.1-sol / reasoning_effort=max / cwd=G:/adofai/code/level and score attachment，独立完成，无委派、goal或调度。STATE由lead独占，只读核验 enabled/self/current。

## 用户场景与NEW

练习者要找 Universal 通过数累计为10–50的玩家，再按scope、地区、姓名/#ID及其他六组数值范围缩小，并分享相同实时视图。main起点40df6ba3d1eff3568efa369c16268a9fe1f43951已有Universal排序、totalPasses范围、ScoreV2范围和一次清除，仍无Universal区间筛选。01轮实现未提交，本轮审阅并集成该未交付NEW；文档纠正、检查和既有能力不另计新增。

## 继承编码前契约与公开依据

引用[01编码前契约](../2026-12-08-0100/scenario.md)，SHA256 e1744dcf4a58ea4c5cd247aa480394d5ad3cac04c8c32169d5b2eef404e997f1。它先于01产品编码，02任何补改前先写本契约；若审阅确认实现充分，不为凑代码改产品。17项接续白名单hash已全部相等，见[基线](baseline.json)。

01新Temp空Chrome profile与独立context实际官网 Filter → Universal Passes → Add Filter → 10/50/Tab，请求filters.universalPassCount=[10,50]；min0/max160/step1。真实字段为universalPassCount，不能用候选猜测totalPassesUniversal。另主动公开GET显式credentials:omit；自动官网请求按浏览器默认，不声称全部无Cookie。39页3881唯一玩家、3193个0、范围0–160、无缺失、全整数，3829人与totalPasses不同。Jipper 为160对253；Kekman301 为95对144（依次为 universalPassCount / totalPasses）。只按公开累计统计使用，不推独立谱面数、近期活跃或全谱系完成度。

## 默认、旧URL与边界

1. minUniversalPassCount/maxUniversalPassCount闭区间，单边可空、双空保持旧默认/旧URL集合；直接比较公开原值，0有效，有限小数/负阈值不取整、不乘百分比。
2. 有边界排除缺失/null/空/空白/非数值/非有限字段；矛盾范围保留且为空集；非法/非有限/空URL恢复空，有效值规范化并保留0。
3. scope → 七组数值范围AND → 唯一排序 → 榜内位置 → country/name/#ID → 50人分页。位置不等于官方rank。totalPasses与Universal分别AND，不提前姓名或地区改变位置。
4. 新控件接入既有RANGE_FILTERS、boardInputs/defaults、history/分享/clear/CSS。切控件回首页，清姓名保留范围，一次清除清全部十四边界且保留scope/排序，清jump并聚焦姓名；连续400ms输入仍合并历史。保留无关query/hash。
5. 复用现有readRangeValue/getActiveRanges/getFilteredPlayers/slimPlayer已保留字段、唯一过滤排序分页及5分钟cache；无第二filter/sort/pager/cache/state/listener或无据兼容层。保留UTF8 BOM和原HTML CRLF/JS LF混合分区，不整页normalize。

## 验收和计数

- 继承且逐项复核01：36去重场景、39行为断言（core23/24、nativeUI9/11、构造boundary4/4）；另2运行诊断、3公开比较。所有布尔逐项核对，不把诊断、截图、syntax、重跑混算行为。
- 公开10–50为完整3页209 ID与独立Python Decimal3881快照集合一致；0–0只count3193与首100 raw零值，不声称全3193 ID比较；160–160为最高端点完整集合。
- 继承native验过完整209行/5页位置、旧URL50行全部cells、上下界、清姓名、分享新文档/真实刷新、Page.navigateToHistoryEntry受控历史、400ms合并、十四边界一次清除、390×844桌面Chrome键盘/焦点、清除700ms后无晚回写；core URL为Page.navigate，fixture为内存11literalvalues/缺失边界且finally还原。
- 本轮实际执行只列新检查：核全部来源hash、审阅完整产品diff/共享管线/冗余，重建可靠非空inline提取并vm.Script实际编译、static ID唯一、BOM/真实换行/原区域bytes、diff/staged check，定向commit/push后live远端及tracking0/0。产品字节不变且无新疑点时不机械重跑旧39行为、不新开浏览器或重抓3881。
- 未测：本轮新native/公开请求0；系统剪贴板readText/粘贴和拒绝guard、手机OS picker、Pages部署不补称成功。01 review.mjs执行前SyntaxError与运行时failed无栈根因unknown分开。八unknown jobs完全不访问、不retry；不读旧profile/Cookie/token/credentials。
