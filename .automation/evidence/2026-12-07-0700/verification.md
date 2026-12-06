# 07:00 ScoreV2 验收与复核

最终结果：**47/47**。精简后完整45项通过（40项真实浏览器/公开数据、4项独立计算边界、1项改动脚本语法），再补2项真实搜索→详情→返回回归通过。观察到的主验收及回归运行异常均0，git diff --check通过。没有把重复烟雾检查累计进47项。

## 新能力与改前/改后

改前表内仅有准度/速度/判定/日期，ScoreV2只能从全局最高分卡片看到一个两位小数值；玩家54的不同速度记录不能在表内按分数比较。改后新增原精度ScoreV2列和不排序/升序/降序原生控件，可与既有全部/最佳、姓名/#ID、分页及分享/历史组合。[改前快照](before.json)、[改前页面](local-before.png)、[全部分数升序](local-score-ascending.png)、[最佳分数降序](local-score-best.png)、[390px分数升序](local-mobile-score.png)。历史02–06的筛选、URL及最佳模式不重复计为本轮新增。

编码前已写[场景与验收契约](scenario.md)。本轮只改[详情页](../../../level.html)及[说明](../../../README.md)；沿用原生HTML/JS，无新依赖、接口、缓存或样式文件。

## 公开上游依据

- 全新系统Temp独立Chrome profile、未登录/无凭据，实际访问 https://tuforums.com/levels/2059 。仅关闭提示X，鼠标键盘输入iri1a1c、切Hide Reclears轨道及SCR/速度图标；未点击Sign in/Connect/OAuth/SSO等入口，未读Cookie/token。认证路径显式阻断，主动公开fetch均credentials:omit。
- [必要公开字段](research.json)：https://api.tuforums.com/v2/database/passes/level/2059 HTTP200，77条均有效、61个playerId。#3930/player54=1×、accuracy0.9907259354013431、scoreV2 **823.538**；#10995/player54=1.5×、accuracy0.9726910828025478、scoreV2 **253.981**。本轮响应均为number、0/2/3位小数，无缺失和零分。
- [官网实际状态](official-interactions.json)和[全部记录](official-score-all.png)、[分数升序](official-score-ascending.png)、[分数代表](official-score-best.png)均来自动态交互。官网显示823.54/253.98两位，本地保留823.538/253.981，不重算分数。
- [旧记录抽样](public-score-semantics.json)：level1/2/5分别36/14/311，共361条公开200响应，最旧含2021-09-28记录，均有分数且样本无缺失/0。不能推论全站无缺失；下面4项缺失/0/非有限边界只为独立计算样例。
- [官网公开比较器](official-sort-source.json)来源 https://tuforums.com/assets/LevelDetailPage.DdSlTj4r.js HTTP200：普通分数比较同值返回0、依原输入稳定，缺失并为0；隐藏重过另选较大分数（与升降方向无关），同值优先较新日期/较大ID。[实际升序且Hide Reclears on](official-ascending-best.json)仍为823.54。**本地保留06已承诺的按当前排序取首条**，升序取253.981、降序823.538；不称官方最佳或官方排名，也不照搬官网的缺失并零规则。

## 最终47项范围

完整明细与必要结果见[47项结果](checks.json)。

- 默认旧链接Score关闭；原77条完整ID顺序逐项与改前一致、默认20行、全局四卡一致。新列保留真实数值精度。
- 原生控件真实升/降序，各跨4页收集全部77行，与独立按公开字段计算的顺序及每一单元格逐项一致；不是只排当前页。同分4070的jate/tgh按其余启用字段稳定，页码写URL，换方向回首页。
- 最佳分数升序完整61玩家跨4页（末页1人）；#00054升序253.981/1.5×，降序823.538/1×；切全部恢复两条。分数关闭、准度关闭、速度降序恢复旧1.5×代表；启用分数后Score优先于速度，继续复用同一bestPasses路径。
- 空白/大小写姓名、精确ID、韩文两个不同玩家、空结果计数/隐藏分页、清除只重置姓名及页码并保留模式/排序且聚焦均通过。姓名a配分数升序第2页17行，真实Enter跳页；模式变更回首页。
- 真实剪贴板写入，随后Ctrl+V实际粘贴读回包含scoreV2=desc&page=2的分享链接；新标签恢复相同20行/四排序；禁缓存刷新等待新文档、前后退逐行恢复。以独立CDP无痕上下文实际拒绝clipboard-write并确认权限denied后点击复制，展示且全选含scoreV2=asc的手动链接；未mock剪贴板API。
- 非法scoreV2=DESC、旧排序非法、records非法、负页回默认；ref/returnTo保留；scoreV2空值省略、旧显式空排序保留；越界页按all/best夹第4页；全部不排序完整通关ID升序。默认/缺省Score没有改变旧URL行为。
- 390×844页面scrollWidth390，Score控件在屏内、真实原生键盘切升序改变最佳记录；表格自身横滚，页面不扩张。截图实际激活页面后等待绘制，并已目视核对。
- 筛选/模式/排序/分页交互没有额外API；观察到的公开请求无Cookie/Authorization且无认证接口；主验收异常0。另实际点击既有搜索卡片→详情，设置Score降序/best/#54为823.538，再实际点击返回搜索，原levelId=2059/ref及结果完整恢复、无Score参数串入，回归异常0。
- **4项独立计算样例**：null/空串/空白/undefined/Infinity/NaN均置后且显示—，数值0保留并显示0；1.001/1.002保留精度且按实际数值；同分先按准度/速度/时间再稳定ID；既有best复用比较器让0优于缺失，最高分卡全缺失时不虚构0。未修改真实passes集合、未拦截上游响应，不能把这些说成真实上游零/空记录。
- 改动详情内联脚本vm.Script语法通过。精简及BOM恢复后完成以上完整验收，未再改动产品逻辑。

## 可复核操作

1. 通过HTTP打开详情?id=2059&player=%2354#passesPanel；Score默认不排序。分数降序显示823.538在前，升序253.981在前；切最佳每次只留相应一条，再切全部恢复两条。
2. 清除姓名；分数升/降序遍历4页，观察全77条；最佳模式61条。将准度/分数禁用而速度降序，再查#54，应为1.5×；开启分数降序后为1×。
3. 设第2页复制链接、粘贴到新标签，刷新及前后退比较相同记录。用scoreV2=DESC或scoreV2=检查回默认且Score参数省略，旧accuracy=&speed=&time=仍保留。
4. 搜索精确2059，点击结果卡片；在详情设置Score/best/玩家后点返回搜索，原搜索与结果应保持。390px下以键盘修改Score，页面无横向扩张且表格内部可滚动。

## 精简、过程异常与边界

- 复用passSortInputs插入顺序、原URL编解码/共享事件、sortedPasses→bestPasses→姓名筛选→分页；无新状态副本、平行代表选择、额外formatter或兼容字段。共享toText与passSortValue识别缺失和0；最高分卡共用该有效数值口径。
- 相邻两次row.classList.add合为一次；数字列样式改用相对末列边界，避免新增列后留下失效硬编码。移除研究证据中无关公式/探索源码，仅保留必要样本和比较器。产品最终level.html +16/-7、README +4/-4，原BOM/CRLF保留，逐段diff无确认多余分支/未使用代码。
- 早期检查曾因旧文档缓存等待新控件超时，已禁缓存并等待新timeOrigin；Unicode测试原假设只一名，公开响应实际两名不同ID，已更正；原生Chrome无痕上下文不接受CDP权限覆盖（Failed to find browser context），改用同一独立Temp profile内由CDP创建的无痕上下文并在结束时dispose，真实拒绝测试通过。Temp脚本的引号/换行语法问题均在执行前修正。这些是验收工具调试，不是未解决产品异常；最终45项及补2项各exit0。
- [资源实证](resources.json)：Browser.close返回{}，已实际核实自建Chrome与Python均退出、profile匹配进程空、9387/8087均无监听且ECONNREFUSED。所有相关job_output已收集，无运行job/terminal/后续委派。脚本/profile只留系统Temp，未清理用户资料。
- URL保存实时视图，公开数据变化时代表/人数/页数可能变化；沿用既有缓存。Cloudflare Pages部署未实测，不把Git push当成部署验证。当前SDK没有cognition_scan/update/verify，未调用虚构工具、未编辑受保护.mnemon。
