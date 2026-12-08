# 15:00 速度区间验收

结论：本轮新增可使用的详情通关速度上下界；42项不同的行为断言全部通过。没有继承旧轮验收冒充本轮结果。

## 用户操作与差异

1. 打开 `level.html?id=2059#passesPanel`，速度下限/上限分别输入1和1，仅保留原速通关。此前只能对全部记录按速度排序，无法排除其他倍速。
2. 输入1.1和1.2，结果依默认准度排序为 #10546（yue，1.2倍）、#4426（Kekman301，1.1倍），两端均包含；共2条。单下限1.1有5条，1.1–1.3有3条，原速72条。
3. 玩家填#54、范围至少1.1倍，全部模式取到#10995/1.5倍；切best后默认准度代表#3930/1倍不在区间，结果为空。禁用准度排序并速度降序，代表改为#10995，结果恢复。始终先选当前排序代表再筛范围，不另挑区间内最佳。
4. 与ScoreV2 250–900同时筛选为4条；清除玩家保留两个速度边界。所有条件随URL minSpeed/maxSpeed、刷新、新文档分享、历史和分页复用。

## 实际证据

- [官网交互](official-interaction.json)和[截图](official-speed.png)：全新空Chrome profile及独立context，真实鼠标关闭Hide Reclears、选择速度排序，真实键盘检索iri1a1c。观察1倍与1.5倍两条；没有声称官网已具备速度区间。未进入登录、Sign in、Connect、OAuth/SSO，未读取既有profile/Cookie/token或认证响应。自动站点请求使用浏览器默认；主动公开GET另列。
- [公开必要字段](public-data.json)：本轮1次主动GET /v2/database/passes/level/2059，显式credentials:omit，HTTP200，共77条有效记录，5种倍速。原始完整响应仅在本轮Temp保留；仓库只保存复算需要的公开字段。
- [独立计算器](oracle.py)：Python Decimal数值阈值、独立排序和按玩家选代表，不调用产品过滤/排序函数。基于上述77条计算19个URL视图的完整有序ID；将持久化版本复制到Temp/repro实际运行，与初始独立预期逐项相等。
- [逐项结果](browser-checks.json)：19个真实本地浏览器URL场景24项行为断言、13项原生及恢复断言、5个构造边界5项断言，总42。19次全局卡片不变复核列诊断，不再增加验收数量；语法/截图/失败尝试也不计入42。所有pass为实际布尔true，runtimeExceptions为空，没有条件guard或跳过算通过。
- 公开URL场景包括双空、精确1倍/1.5倍、单上下限、1.1–1.3、1.1000000001精度边界、矛盾、0/负阈值、玩家/ScoreV2 AND、best先选、无排序、非法URL与越界页。所有页真实渲染DOM按姓名/原ScoreV2/速度/日期映射到公开ID，签名唯一。完整页遍历调用原goToPage；原生跳页Enter另验，不称所有翻页均为鼠标。
- [改前](before.json)保留77条全单元格快照、旧ScoreV2 URL与四卡。改后完整77个默认ID与原顺序一致，首20行全部单元格与改前一致；旧ScoreV2/#54两行全部单元格一致。没有把未逐单元格比较的其余57行声称全单元格重验。
- 13项交互覆盖原生上下限/玩家/ScoreV2、清玩家保留范围和焦点、best及排序改变、复制动作、新文档、真实reload、受控浏览器历史、原生Enter第2页、390×844桌面Chrome Tab输入。窄屏scrollWidth380≤390，焦点maxSpeed，独立两个端点ID一致；[桌面](local-speed.png)、[390px](local-390.png)已目视检查。
- 构造边界在单独context使用10条临时内存记录，验证0/负值/高精度端点和null/缺失/空白/Infinity/NaN，仅有范围时排除缺失；双空不因此剔除记录。受控设置原生控件值后调用实际渲染，finally恢复真实77条，不冒充上游数据。

## 精简与局限

实现仅修改详情页和README：复用原passFilterInputs数值URL解析/同步、事件/历史合并、唯一sort/best/render/pager、passSortValue及已有CSS。用两个范围条目替换原ScoreV2独立判断，空范围短路保持旧缺失语义；删除只有return的旧回调包装。没有新增helper、第二过滤器、缓存、状态副本、接口、监听器或依赖。精简后上述42项全部实际运行。最终内联脚本/common.js编译、38个ID唯一、git diff --check通过；UTF8 BOM与全CRLF保留。

临时CDP/独立计算器生成时的字符串换行转义、首次浏览器路径元数据检查被修正，均未导致产品测试冒充成功。关闭前首次ticks与登记毫秒精度不同而守卫停止，无关闭副作用；之后核毫秒/父PID/专属路径/端口owner一致才正常关闭。

未验：系统clipboard readText/粘贴、权限拒绝手动fallback、所有排序排列、真实手机OS picker、Cloudflare Pages部署。复制成功状态已观察，但新文档使用当前相同URL，不声称读取了系统剪贴板内容。历史为Page.navigateToHistoryEntry受控浏览器导航。URL是实时视图，不冻结公开记录。当前SDK无cognition_scan/update_entries/remove_entries/verify，未造接口、未为对齐改.mnemon。资源与保护集合最终回执见[审阅](review.json)，Git push不等于Pages部署。
