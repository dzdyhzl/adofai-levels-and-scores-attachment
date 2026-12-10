# 两日名次对比结果 CSV

本轮新增一个可用交互：历史名次成功比较后，点击「下载两日对比 CSV」保存当前显示的两项指标。只使用当次成功结果，保存玩家 ID、起止日期、精确计分版本、起止名次和变化，共两条数据行。不读取当前名称或历史分数，不增加 API 请求。

原有当前页 CSV 保存单日、单指标的一页玩家；固定比较链接保存查询条件并重新读取上游。本文件保存已展示的两日结果。编码前场景、公开依据与验收已经登记于 [scenario.md](scenario.md)，根首写门禁为 [first-write-gate.json](first-write-gate.json)。

## 实现与最小性

产品仅改 [history.html](../../../history.html)、[assets/history.js](../../../assets/history.js)、[README.md](../../../README.md)，25 行新增、5 行删除，无 CSS、依赖或新接口。新增按钮默认禁用；比较开始、失败、无效输入、切人、主榜查询立即清除旧 CSV，沿用请求序号拒绝迟到响应。成功时从同一行 values 生成表格与 CSV，捕获玩家 ID、两日及版本；未提交的日期草稿不改变文件。同日仍去重为一次请求；无快照、名次缺失、无法比较均保留原文。

复用 historyCsvCell 的引号/公式转义与 UTF-8 BOM；既有 Blob 下载流程提取成两种 CSV 共用的 downloadHistoryCsv。无额外缓存、请求、数据转换分支或兼容层。最终 SHA256、语法和差异检查见 [final-review.json](final-review.json)。产品已冻结，根独立审阅三文件哈希与差异一致。

## 复现与验证

1. 历史名次结果选玩家「对比名次」，选择 2026-01-01 至 2026-12-06，更新后点击下载；也可打开已保存的四字段固定比较链接恢复。真实玩家 421 的排位名次 6→2（上升 4 名）、总分名次 5→6（下降 1 名），文件中两行相同。
2. 编辑日期但不提交再下载，仍保存刚才显示的两日；提交新比较后加载期禁用，失败也不恢复旧文件。
3. 真实独立匿名 Edge/CDP、鼠标点击、实际下载：六个功能组通过（两行/BOM/元数据/无新增请求、草稿隔离、单日 CSV 回归、新标签恢复同表且可导出、刷新恢复、390px 下载与无页面横向溢出）。另有新标签关闭回执，不计为功能测试。见 [real-verification.json](real-verification.json)、[verify-real.cjs](verify-real.cjs) 及 downloads-real-* 中实际文件。
4. 显式浏览器 fetch 夹具的 13 组通过：初始禁用；正常两行；草稿；加载；HTTP 503；逆序日期无请求；缺快照/缺名次；同日单请求持平；换玩家迟到响应；主榜查询迟到响应；缺版本/错版本/坏 ID；前进后退；公式文本与逗号/引号转义。该数据不是公开 API 响应。见 [controlled-verification.json](controlled-verification.json)、[verify-controlled.cjs](verify-controlled.cjs)。两套最终脚本均退出 0、stderr 为空且无浏览器运行时错误。
5. node --check assets/history.js、git diff --check 均退出 0。前后截图 [product-before.png](product-before.png)、[product-after-desktop.png](product-after-desktop.png)、[product-after-mobile.png](product-after-mobile.png) 已实际查看；最终手机截图完整显示比较面板、按钮和两行表。

公开依据为独立未登录 profile/context 中真实点击官网 Leaderboard→See the past；Sign in 始终未点击。历史页截图显示自定义年月日、Back to present、3880 结果。官网入口截图处于列表加载期，仅作入口依据。匿名 bounds 与 player 421 单日 rank-history 均 HTTP 200，原始响应见 [public-api.json](public-api.json)，交互记录见 [official-research.json](official-research.json)。

## 失败记录与准确边界

- 原生 date 控件等待超时：官网使用自定义年月日；实际点击和随后 DOM/历史截图证实已进入公开历史页，未将等待超时写成通过。
- 首轮真实下载观测因同名覆盖而超时，实际文件已下载；保留 [real-verification-failure-1796919257510.json](real-verification-failure-1796919257510.json)。修正每次独立下载目录及 mtime 观测后通过。
- 受控脚本第一次生成的嵌套引号导致 SyntaxError，未执行产品验收；修正脚本构造后 13 组通过。工具轨迹保留原失败，不冒称首次全绿。
- 原手机截图只截到主榜加载区；本轮已改为真实下载后滚动至比较面板，最终截图已查看。
- 更早直接启动 service 46492、41528/browser 45836 缺少原始 exit/context dispose 回执；保留 [service-launch.log](service-launch.log)、[process-audit-before.json](process-audit-before.json)。这些 PID 当前不存在不能证明正常退出。

## 资源及交付边界

最终受管服务 job pwsh-2584058416534593 已完成并收结果：context dispose 与 Browser.close 均 ACK；browser 46608 于 2026-12-10T16:22:23.701Z 实际 exit 0，service 38676 于 .702Z 实际 exit 0，pending=0。见 [resource-status.json](resource-status.json)、[shutdown-receipt.json](shutdown-receipt.json)、[final-service-job.json](final-service-job.json)。登记 5 PID、本轮唯一 marker 进程及 63131/63132 监听均无占用；两个精确临时 profile 已在核实归属后删除，见 [process-audit-after.json](process-audit-after.json)、[profile-cleanup.json](profile-cleanup.json)。无终端、无运行任务、无下级 agent。上述正常回执不能补证更早 direct 启动的审计缺口。

worker 未 stage、commit、push 或更新 STATE；根负责最终门禁、提交推送、部署检查和轮次结算。本地验证不是 Pages 部署成功声明。上游可修订，CSV 固定当次文件内容，链接会重新读取数据。cognition_* 工具不可用，未声明索引 aligned，未写 .mnemon。

去重后没有已完成语义核实、可直接编码的候选。两日计算、固定链接、两日 CSV、单日 CSV、历史分页与公开通关视频日期浏览均已交付，不再计为新候选。下一轮唯一优先研究方向是历史名次区间趋势浏览，需先核实公开采样/缺快照/请求上限及交互价值；此为未核实方向，不是本轮授权扩展。
