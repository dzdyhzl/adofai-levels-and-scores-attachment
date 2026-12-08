# 16点准度范围验收与边界

本轮新增详情通关“准度下限/上限（%）”。99代表99%，接口accuracy是比例值，比较raw × 100原始数值；不按官网两位/本地四位显示舍入，不将普通字段先验改称XAcc。双端包含、单边可空、双空兼容旧集合；best先在完整集合按当前排序选每位玩家代表，再检查玩家与三组范围，不另挑区间内通关。

## 本轮实际验收

- [公开必要字段](public-data.json)：本轮fresh GET2059，显式credentials:omit，HTTP200、77条有效。只保留通关标识、玩家公开ID/名、准度/速度/ScoreV2、日期和可见标志；删除整个无关账户/头像、判定对象和未参与验收的模式字段。
- [独立计算器](oracle.py)和[完整有序预期](expected.json)：Python Decimal，从本轮公开字段独立筛选、排序、选best后筛范围，不调用产品函数。19组预期：≥99为42，≤98为10，97–99为34，100–100为2；#54的精确99.07259354013431端点为1，≥99.0726为0，≤99.07只保留低准度通关。三范围组合为3，姓名a且≥99为21，best默认#54且≤98为空、准度升序则保留#10995。
- [公开数据浏览器验收](core.json)：19组场景、41条行为断言全true；另19次全局卡片不变仅算诊断，不加行为计数。受控history.pushState+真实restorePassView测试URL解析与恢复；完整DOM多页通过goToPage遍历，按公开唯一签名映射passID并和独立有序ID逐项比较。不是把所有翻页说成鼠标。包含零/负阈值、矛盾、非法非有限URL、超页夹取、旧默认77个ID和首20行所有单元格不变。
- [原生与恢复验收](ui.json)：17条实际行为全true。真实鼠标/键盘输入上下界、玩家、ScoreV2、速度，清玩家保留全部范围且聚焦；原生best/准度升序验证代表规则；原生Enter跳第2页。真实分享按钮回执成功，含99/100两界和页2的URL在新context新文档及真实ignoreCache刷新后，两控件、当前页完整cells均恢复。实际两次连续Input事件9→98合并一个history步骤，Page.navigateToHistoryEntry后退/前进恢复，不冒称原生浏览器快捷键。390×844桌面Chrome Tab输入两界，页面scrollWidth≤390。
- [受控边界](boundary.json)：6场景6行为全true，无mock/拦截API。临时内存10条literal记录含0、负数、高精度、null/undefined/空白/NaN/Infinity及101%；验证有边界排除缺失、双空保持全部，最后finally恢复真实77条。它们不是公开上游样本。

合计19组公开场景41行为 + 17原生/恢复行为 + 6受控场景6行为 = **64条实际行为断言全通过**；其中61条验证本轮新增或直接受影响行为，旧默认的完整集合/首20行/默认页码3条仅算旧回归，不计为NEW。功能NEW只计本轮准度范围这一项。所有skipped为空，运行异常0。静态编译、图片、全局卡诊断、失败驱动和重跑不累加64。原生断言是顺序操作的17个检查点，不冒称17个独立隔离测试。

## 公开动态研究

全新系统Temp空Chrome profile（marker=tuf-20261208-1600-e491）与独立context；真实鼠标关闭公共mod提示和Hide Reclears，点ACC排序，键盘输入iri1a1c。[官网状态](official-native.json)与[截图](official-accuracy.png)显示99.07%/97.27%，对应raw0.9907259354013431/0.9726910828025478。官网未提供详情准度范围，不声称本地范围是照搬官网。页面自动请求为浏览器默认，主动GET另显式omit；未进入/点击登录、Sign in、Connect、OAuth/SSO，未读旧profile/Cookie/token/登录资料或任何认证响应。

[改前DOM快照](before.json)记录无新控件、77条，旧默认完整ID及首20行完整单元格实比不变；[新增范围桌面](local-accuracy.png)、[390px操作](local-390.png)展示可见变化。原改前截图抓在入场动画初始帧，目视复核发现空白后删除该无效图，不作为前后实效证据；桌面改后补拍等待实际动画完成并目视核验。

## 精简及必要检查

复用passFilterInputs、原数值函数、唯一range循环、sortedPasses/bestPasses、renderTable、URL/history/share/restore、分页与scoreRange CSS；原循环增加实际百分数scale，不建平行筛选/排序/缓存/兼容层。新增生产函数/监听器/请求/依赖均0。完整diff审阅、1个非空内联script与common.js编译、41静态ID唯一、git diff与staged --check通过后交付；原UTF8 BOM/CRLF保留。独立oracle无未用导入，临时驱动导入和分支已审；核心证据删重复全局stats正文和已有expected文件的重复ID副本，不删预期/实际结果/布尔断言。精简后必要验收均实跑；复跑不累计。

## 方法修正与未验

- 临时研究选择器嵌套引号SyntaxError在求值前失败；改无嵌套引号后查真实DOM。Hide Reclears是div状态轨道，首次误用input[type=checkbox]返回missing element；检查DOM后真实点击轨道并点ACC成功。失败不算通过。
- 临时patch第一遍literal indentation匹配守卫停止，产品文件尚未写；改唯一比较表达式后成功，未给产品加防御。
- 独立DOM映射首遍用UTC日期截断，nichimo记录本地跨日导致AssertionError；改为明确Asia/Shanghai格式，19组完整复跑通过。这是验收器时区修正，产品未变。
- UI脚本首遍Enter字面量含原始回车被node --check拦截，修正转义后17条全跑；之后加强两界分享/刷新及两次输入合并历史，最终仍17条，不重复计数。
- 调度工具对子代理返回subagent_session；lead真实schedule_view确认active，checkedAt=2026-12-08T08:06:06.443Z、next=17:00+08:00，未创建/修改调度。

未验：系统剪贴板内容读取/粘贴、真实拒绝手动fallback、本轮全部排序排列、手机OS实机、Pages部署。分享验收用原生按钮及URL在新文档恢复，不冒称已验证系统剪贴板字节。URL表示实时视图，不冻结上游。SDK没有cognition_scan/update_entries/remove_entries/verify；未伪造对齐、未为此写.mnemon。
