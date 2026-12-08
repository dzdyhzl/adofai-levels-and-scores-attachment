# 01点交付：历史日期快捷导航

本轮由唯一worker tuf-20261209-0100（xingchi/gpt-6.1-sol/max）完成；01:32运行时中断先stopped交接，lead仅授权同一worker recoveryAttempt=1有限续验。前段官网研究继承，不冒称接续又跑官网。旧退出审计缺口和本次正常关闭分开记录。

NEW是“最早日期 / 前一天 / 后一天 / 最新日期”四个立即查询入口。沿用已提交指标和姓名，覆盖表单未提交编辑并回第1页；帮助文字明确草稿归属。日期跨月/年/闰日由原生date.stepUp完成，到公开bounds禁用相应方向。已有21点基础查询和00点固定URL/链接/恢复不重复计功。编码前scenario.md记录场景、差异和验收。

精简审查结果：产品仅history.html +7、assets/history.js +24、README.md +1。复用submittedHistory、submitHistory、loadHistoryPage、既有请求序号、URL/history/pager和toolbar，无第二请求/排序/分页/cache/兼容层；不需要再删改。精简审查后node --check assets/history.js、定向git diff --check、唯一ID检查均通过；无新增依赖。全仓diff曾提示未stage HANDOFF末尾空行，该保护交接文件不进入提交；定向产品检查通过。

实际验收：
- recovery-core.json：21条通过。鼠标后一天12-06→12-07、前一天→12-06、最早→2019-11-01，原生Space最新→12-07；与前段公开GET必要原字段作独立完整有序DOM比对（1行/1行/空集），同时核URL与固定链接。min/max禁用方向不新增请求。真Page.reload文档timeOrigin改变；原生Alt+Left/Right恢复最早/最新和完整DOM。焦点准备有受控focus，不冒称Tab找入口。
- recovery-edges.json：13条通过，混合类别不并称13项原生。原生姓名UNSUBMITTED和指标rankedScore草稿从generalScore第2页切前一天后被恢复为空姓名/generalScore并回1；两次独立credentials:omit公开GET逐条比对完整20行必要字段（id/name/两个historical名次）。受控设置日期、真实按钮提交/导航，独立字面预期5组：2024-02-28→02-29、02-29→03-01、2025-02-28→03-01、2025-12-31→2026-01-01、2026-03-01前一天→02-28。一次CDP阻断列表GET，失败清空旧行且导航可用；鼠标最新恢复Jipper1行。390×844桌面CSS视口，原生Space/Tab跳过边界禁用按钮，scrollWidth=390；目视截图布局无横溢。
- recovery-static.json保存唯一ID无重复和冗余审查；local-after.png、local-390.png为改后截图，local-before.png/before.json是改前基线。

驱动失败/未验：首个鼠标因独立context未前台接收事件；仅修Temp驱动Page.bringToFront/焦点仿真后重跑，无产品兼容分支。390原始raw Enter未触发，明确driver_failed_unverified，Space/Tab另验通过。前段官网等待/转义失败保留，不计通过。此次未单独重跑迟到响应（已有请求序号未改）、bounds失败、非法URL全矩阵；系统clipboard、手机OS和Pages部署未验。日期仅接口快照，名称为当前公开名，仅两historical名次字段/ID，不称历史分数/UTC日终。

保护按时点：初次54旧成员53同，仅lead-owned STATE；01:44:36复核54全在、52同，STATE及.mnemon/documents/index.json外部漂移，索引22292bytes/SHA418a84bad677fe3243a6bb254bf9a728692986ab4b4b5f2324c8ef854f43f87e，source unknown。无额外unknown未跟踪，旧记忆只metadata/hash、不读正文/写/stage/恢复。HANDOFF原149824bytes/SHAca4bdc16411a76102b1bcb2930d9be4fb7f9f70182270f1f14d949b50e04a969完整快照和前缀保护，旧stopped节保留、最后只追加，整个不stage。

资源：resources.json列本次精确身份和正常关闭，Temp C:/Users/18595/AppData/Local/Temp/tuf-20261209-0100-r1-7d24保留脚本/登记/回执/profile。一个新context已dispose→0、Browser.close ack、专属shutdown HTTP200，服务job pwsh-e18518ec1b9f42ec completed/exit0；01:44:36 PID/marker/监听0，无terminal。旧marker a83e的job pwsh-7ebc453d33c84070仍unknown、无正常关闭或exit回执，退出方式unknown，先前安全核资源消失；不伪称旧正常关。两profile均不删除不复用。

交付只定向本轮三个产品/README及0100新证据；STATE/HANDOFF/.mnemon/旧证据不stage。真实commit/push stdout/stderr/exit/live保存在本轮Temp/git-receipts.json及最终closing，最终SHA不写入本文件避免自引用提交循环。push不代表Pages部署验证。

cognition_*工具缺失：available=false/alignedClaimed=false。下一步不重复日期导航、固定URL或基础历史查询；两日期变化仍需缺席/并列语义研究。
