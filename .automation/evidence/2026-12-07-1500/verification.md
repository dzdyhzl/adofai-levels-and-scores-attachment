# 15:00 范围切换最终验收

本轮只交付排名「完整公开范围 / 官网默认范围」切换。起始 main da5934b312fde7538db08d1107c7664d0543ef62，实际工作者 tuf-20261207-1500，xingchi / gpt-6.1-sol / max。首次15:02开始；15:14发生lead报告的failed before it finished，根因unknown；同一工作者在15:17有限接续，无替代产品写者或新产品轮。

## 公开依据与独立预期

独立Temp未登录Edge和新browserContext，真实鼠标Filter Settings→Country or Region、键盘China、鼠标China，官网1054；[实际请求](official-interaction.json)是public leaderboard + flagField=isBanned&flagMode=hide&filters.country=CN。主动请求全部credentials:omit；未操作任何登录、Where am I?、连接或认证接口，不读取profile/Cookie/token/认证响应。官网自动session/头像请求不称全无cookie。

[公开快照](public-api-snapshot.json)用fields与allRows按列对应：完整3882条公开必要字段，逐页HTTP记录；publicIds为独立读取的hide全集3843个ID，分别抓取的原始全集文件SHA也保留。去除isBanned===true后ID集合与原始顺序逐项相等，39个被排除记录均有true字段，其余3843均false；China1060/1054。[摘要](public-api-summary.json)保留核对结果与被排除ID/标记/国家。不能由人数差单独推断、不能推断标记原因/永久性。

独立预期在Temp Node脚本内用独立抓取的public全集（不调用产品getFilteredPlayers/renderPage）进行数值区间、十字段排序/ID同分、原位置计算、地区/姓名 AND及50分页；实际DOM逐行ID/位置对照。改前[China第2页](local-before.json)50行原记录与改后无scope链接逐行一致。源JSON列格式仅去除重复结构，未改变值；中间全集/截图/脚本移至同一轮系统Temp保存，不混入原41项文件。

## 最终36个独立场景

- [核心26](core-final.json)：旧链接逐50行、旧缺标记缓存真实忽略并重新39页加载；官网范围首页；true玩家完整可查/public为空；false玩家两范围位置差；CN第2页、unknown末页夹取、地区姓名第2页、八个范围上下界共同条件、矛盾范围；十字段各一场景交替升降序；无排序原子集顺序；非法/空scope回完整并规范URL；地区选项不缩减。
- [真实交互7](interaction-final.json)：鼠标+原生Home/ArrowDown/Enter切范围回首页保留条件；前后退逐行恢复；清姓名保留范围；真实granted复制并Ctrl+V新文档加载对照；禁缓存真实刷新；真实denied手动链接全选及Ctrl+C/V；390px原生范围往返、无页面横溢且表格内部横滚。denied在同一活跃CDP连接内navigator.permissions.query实际返回denied，页面visible/hasFocus；没有以granted替代拒绝。
- [受控真实时序3](race-final.json)：实际granted与denied剪贴板Promise回调在已有location.href guard前由Debugger暂停，Runtime.evaluate通过history.pushState及现有restoreBoardView改变真实scope URL，再resume，两条旧回执都不污染新视图。它是受控时序，不是声称暂停时仍由鼠标操作；原生控件已另验。第三场在首个真实公开请求暂停时把URL换为scope=public&country=CN&page=2，继续原请求而不mock响应，最终50行/位置及3843总数与独立预期一致，完整缓存3882。

三份最终数组分别26/7/3，全部passed:true且errors:[]。公开快照/截图、重复运行、语法检查不另累计36；无虚构数据冒充上游数据。390px内宽390、文档宽380（竖滚动条），表容器295/内容820，可内部滚动约524.67px。

## 人工复核步骤

1. HTTP打开排名，选择完整范围，CN、页2；旧无scope链接仍使用完整范围。在榜单范围选择官网默认，回页1、保留其它条件。
2. 官网默认输入#421无结果，切完整能查到该公开记录。#3123在完整位置8、官网默认位置7；本地位置不是官方rank的承诺。
3. 打开ranking.html?scope=public&country=CN&page=2#boardPanel，显示1054匹配/3843范围，50人；按当前排序范围计算的本页位置保留。换成unknown/姓名/数值范围可继续组合。
4. 复制链接粘贴到新文档或刷新、前后退；拒绝剪贴板时手动输入框选中。390px用原生select键盘与表格横滚。所有链接保存实时条件，不冻结上游数据。

## 试错与限制

- 官方首个坐标因激活后窗口恢复1028px未命中；修正1280px后真实点击成功。一次China误输Add Stat Filters而非Country selector，未提交任何表单，修正实际.select-country-search后成功。
- 核心初次同URL只改hash未新建文档，测试等待timeOrigin超时；改真实reload后26项通过。接续初次交互在后台页面等待停滞，前台focus后完成；关闭粘贴页后原页又后台化且连接断开会重置临时权限，故最终denied在同一焦点连接内确认。一次旧已可见手动框被当回调完成，改等实际焦点/全选；一次把排除竖滚动条后的380错误要求等于390，改正确<=390。
- Debugger.evaluateOnCallFrame的scopeDOM修改未形成有效URL变化，未算通过；最终改Runtime.evaluate执行真实URL恢复。以上都是测试/工具修正，无产品修改。核心通过后未重跑26项；最终语法/字节核验只验证最终文件。
- 两个本轮原job在中断后各一次读取为unknown，见[job账本](jobs-final.json)，不能称所有历史job均已收集。其余12已收集；旧13/10三个unknown未查询。四个恢复jobs全完成；关闭服务Windows exit1是刻意停止进程，不作功能失败。
- [资源](resources.json)、[Browser.close](browser-close.json)：本轮主/全部登记子/后续子、两个Python及原启动driver均已不存在，9457/8157无监听且ECONNREFUSED；无终端。Temp和profile原样保留，未删用户/旧资源。有限身份范围不证明其它未识别历史资源全部退出。
- 保留原唯一加载/缓存/比较器/boardInputs/history/pager；只新增一个DOM范围状态及字面布尔过滤，slim保留字段并更换原cache键版本。删除getFilteredPlayers内重复getActiveRanges，renderPage单次解析传入。无新API/依赖/并行cache/排序副本或无据兼容层。最终排名页+19/-10，README+6/-5。BOM efbbbf；原HTML/footer CRLF、inline JS LF保留，当前143 CRLF /465 LF（新增行与删重复解析造成正常变化），README134 CRLF。
- Cloudflare Pages部署未核验；git push并不等于部署成功。字段与人数为本轮实时快照，未来数据变化会改变链接结果。SDK无cognition接口，不写保护.mnemon。
