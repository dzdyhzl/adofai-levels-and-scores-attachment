# 13:00 地区筛选最终验收

状态：最终产品验收通过，提交推送及资源 closing 回执另见 HANDOFF / delivery / resources。10:00 保持历史 blocked，不回写旧检查。实际新增是 main 尚未交付的完整榜单国家/地区筛选，本轮接续保留实现精简后完成交付；02–09 已有能力只作回归，不另算新功能。

## 场景与结果

- [编码前场景](scenario.md)：完整原榜先范围/排序并计算榜内位置，再地区 AND 姓名/#ID，再50条分页。地区选项来自全部3882人，不随范围/姓名缩减；未知组、条件变更回首页、清姓名保留地区、原URL默认/非法/空排序/无关参数/锚点语义均保留。
- [官方鼠标键盘交互及API](official-interaction.json)：独立Temp未登录Chrome真实 Filter Settings → Country or Region → 键盘China → 鼠标China，页面1054。真实请求为 filters={"country":"CN"} 加 isBanned/hide。公开fetch credentials:omit / HTTP200，对应1054；顶层country=CN被忽略而返回3843作为研究试错单列，未被误作地区依据。初始官网默认3843，本地无flag完整3882、CN1060；本地位置不是官网官方rank。
- [真实公开快照](public-players.json)、[API范围摘要](public-api-summary.json)、[独立Python Decimal预期](independent-expected.json)：80地区组（unknown863），3882唯一ID。公开原始字段只用slimPlayer，未读取认证响应或登录资料。未知值边界为空/缺失/null/XX/大小写/trim/非字母等9输入另列为构造归一化计算，不伪称上游数据或计进54项。

## 最终准确检查数：54/54

1. [核心39](core-final.json)：34个真实浏览器DOM ID/原位置场景，对照独立Python全数据范围/排序/地区姓名/页数；包含CN首/次/末页、KR次页、unknown首/末、US，十排序各升降、八界AND、显式无排序、前导零ID/地区不交/Unicode/矛盾空集。其余5项为完整3882 ID与原顺序及每个ID地区归属/80组全集选项、四个URL非法/规范/超页/默认场景。
2. [真实交互9](interaction-final.json)：同一明确browserContext/origin两种clipboard-write描述都设denied，query确认为denied后实际点击，手动链接focus/selectionStart=0/end=length，真实Ctrl+C/新页Ctrl+V；手动URL新文档恢复；granted真实复制粘贴；禁缓存刷新timeOrigin改变且重新完整加载；390px原生Home/ArrowDown/Enter切地区回首页；清姓名保留地区；历史前进后退；实际wheel表内横滚且document宽度<=390；地区/范围保留时连续a→ab合并一个历史步骤。
3. [真实时序4](race-final.json)：CDP Fetch暂停真实请求，未完整前allPlayers=null/榜隐藏/无cache；加载期间历史CN→KR→unknown后退到KR，完整3882后恢复KR；首批真实返回后offset100 failRequest，全部失败而不发布或缓存部分榜。Debugger暂停真实granted/denied clipboard回调后切KR，再恢复均不覆盖新视图或显示旧提示/手动链接。无mock响应/剪贴板替换。
4. [相邻回归2](regression-final.json)：真实level2059的#54、250–300区间、best/降序为空、all仅253.981原始精度；详情旧分享实际复制成功且URL保留范围。

失败的验证脚本字段/选择器/平滑滚动位置和断点行定位已修正，只把最终成功行为计一次，不累计失败/重跑/截图/语法/预期计算。加载两项首次通过后保留原实际请求日志，仅补跑未完成的两条分享回调，不重复加载累计。

## 精简、编码与最终审阅

[最终审阅](final-review.json)：删除单次调用populateCountries包装并移入唯一完整加载路径；每行地区只归一化一次；复用原完整加载/5分钟cache、唯一范围比较器、boardInputs、pager、URL/history/share，新增API/依赖/缓存/状态副本均0。ranking +37/-9（继承+41/-9），README +5/-4。全部实际验收在精简后进行。

编辑工具曾将混合换行统一CRLF并移除BOM；已还原BOM，并重构精简前文本，用起始SHA E65B786A69072EB996C7DDC61DB8B367584649F3355C95776C61082C20D47E8E验证原规则（HTML/外围CRLF，inline脚本开头至末尾LF），按同规则恢复精简后136CRLF/463LF。HEAD blob是Git归一化LF，不能据此误称工作树原为全LF。最终syntax、git diff --check、逐段diff通过；恢复编码后禁缓存新timeOrigin加载、CN第2页50个ID与独立预期再一致（不累计为新检查）。Git LF→CRLF警告不是已经写入；最终磁盘实际混合规则已实查。

## 复核与限制

本地HTTP打开 ranking.html?country=CN&page=2#boardPanel 可见1060匹配，首行ID/位置保留完整榜位置；选择未知、追加姓名/#ID/范围后复制，新文档/禁缓存刷新/前后退应恢复同状态。Temp辅助脚本和独立profiles均仓库外，证据/产品不含凭据。官网自动session/头像与主动公开omit请求区分，不宣称所有自动资源无Cookie。

本轮经历一次工作者中断原因未知，以及用户随后确认主动关闭浏览器；对应profile-c退出exit0/CDP Session not found按该事实说明，不倒推较早失败。中断前两自有job在恢复后一次查询为unknown job，保留精确ID，不能宣称全部历史输出已收集；10:00旧unknown job不再重试。详见resources。

URL为实时视图，不冻结数据；无Pages部署核验，git push不等于部署成功。SDK缺少cognition_scan/update/verify，未编造调用或改.mnemon。STATE/初始化元数据由lead维护，工作者未编辑/暂存。
