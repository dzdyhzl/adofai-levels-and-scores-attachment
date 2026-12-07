# 19点验证结果

status: success（功能与相关检查；提交推送回执另见交接）。共12个去重场景、26条行为断言：ui-final.json顶层pass=true、scenarioCount=11、assertionCount=24；async-final.json顶层pass=true、scenarioCount=1、assertionCount=2。失败尝试不加进此数量。

编码前scenario.md定义12非空控件→1次激活。改前旧流程真实鼠标/键盘分别清姓名、地区、10数值控件，12个控件重置操作；新按钮一次完成同样结果，少11个控件重置。逐次键盘按键和鼠标数不混入控件操作计数。

官网真实输入Jipper、Total Passes实际0–300、South Korea得到2人；点击公开reset SVG清掉姓名/地区/统计chip，回3842结果。独立credentials:omit GET相同filters核实2人(ID25/6667)，完整GET39页3881玩家。官网默认排序仍为Ranked Score；备用排序没有操作成功，不推断其重置语义。官方自动session/头像请求与主动omit请求准确区分，未读取认证响应/既有profile/Cookie/token，未操作登录、Where am I、Connect。

独立Python Decimal预期从本轮公开raw快照计算，未调用产品函数。独立预期与actual使用ID+榜内位置50行序列比较；expected中相同序列按SHA去重，UI actual保留SHA/首3/末项，完整Temp原始数据可再查。改前50行全部单元格同时保持一致。

原生UI覆盖：复杂旧URL、鼠标一次清除12控件+跳页框、保留public/通过数升序、参数/锚点、重复不增历史、真实浏览器Back/Forward、真实拒绝clipboard权限的手动选择及新文档/真实刷新、零值空结果Enter、矛盾区间Space、完整无排序第2页清除、390px Tab/Enter与焦点/无页面横溢出、400ms防抖未执行前清除并在650ms后确认无晚回写。Back/Forward使用浏览器Page.navigateToHistoryEntry，未称其为原生浏览器快捷键。

异步独立场景：native点击分享，Browser实际clipboard-write denied；Debugger暂停真实失败回调的原URL guard之前，通过includeCommandLineAPI调用真实注册click listener清除，再resume。旧回调未打开手动旧链接，也未覆盖清除后的结果。此步是受控JS时序，不是暂停时的原生鼠标，也没有mock Promise或做系统剪贴板粘贴。

最小实现ranking.html只增12行，README增1行，无CSS/API/过滤/排序/缓存/状态副本或依赖。复用RANGE_FILTERS、boardDefaults、resetPage、原render/URL/history/share保护；旧单清姓名仍必需。实现后与precommit冗余审阅都完成，未引入可删的无用分支。1个非空inline脚本+common.js语法、37个静态ID唯一性、git diff --check通过。BOM与原混合分区保留（149CRLF+466LF→151CRLF+476LF，README135→136CRLF）；工具曾归一化BOM/换行，已按旧独立SHA精确恢复后重新检查，未当产品bug。

本轮15个作业输出均收齐。Chrome PID38604/parent50268/creation1796641568361ms正常Browser.close；静态Python PID45876/parent29976/creation1796641677418ms经命令和端口拥有者复核后WindowsStop，job exit1为刻意终止。最终9497/8197无监听、marker进程无；Temp/profile保留，未开terminal。部分短驱动未及时抓到OS创建时间，见资源记录的限制。五个历史unknown未访问重试，不把自身空job范围解释为历史全退。

保护：43初始成员均在，42哈希不变；.mnemon/documents/index.json哈希有来源未知外部变化，未读其内容/写/编辑/stage/清理。外部新增文件在external-additions.json，全部保留。root独占STATE，本轮未写STATE。当前SDK无cognition接口，不造接口也不为对齐写.mnemon。GitHub已关联，无建仓询问。

限制：URL保存实时视图，未冻结上游；原生同名搜索口径不等同官网用户名匹配；本轮已完成本地公开数据验收。push成功不等Pages部署，本轮没有实际核验部署页面。
