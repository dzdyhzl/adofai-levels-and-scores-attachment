# 2026-12-08 17:00 验收与审阅

## 公开数据与动态研究

- 全新匿名 Chrome 空 profile 访问 https://tuforums.com/levels/2059；真实鼠标/键盘输入 iri1a1c 后显示单条公开记录。未点击 Sign in、Connect、OAuth、SSO。
- 主动 GET https://api.tuforums.com/v2/database/passes/level/2059 使用 credentials:omit，HTTP 200，77/77 有效记录、61 位玩家、速度 1/1.1/1.2/1.3/1.5。证据见 official-interaction.json 与 public-data.json。

## 本地真实浏览器检查

- 复合条件：best + player=a + ScoreV2 0–5000 + speed 1–1.5 + accuracy 0–100 + page=2。清除全部鼠标点击后七项输入为空、best 保留、page=1、20 行、焦点回 playerFilter、history 增加 1 步，URL 保留 id/other/returnTo/hash。
- history.back 恢复清除前玩家/六边界/page2，history.forward 恢复清除后完整集合；原清除玩家路径只清 player、保留 minAccuracy=99。
- 非默认排序验证：best + ScoreV2 asc + accuracy asc + speed desc + time desc。独立 comparator 对清除前第 2 页 9 行和清除后完整集合第 1 页 20 行逐行签名比较，beforeMatches=true、afterMatches=true；证据见 nondefault-sort.json。
- 清除后分享链接在新匿名文档恢复空七项、best、四项非默认排序、page1、20 行，并保留 other/returnTo/hash；非默认 share-check 的这项结论来自既有工具 stdout，未保留独立完整快照，本次不重建实际值或重跑。browser-checks.json 另保留默认排序分享/新文档观察；系统剪贴板实际 payload 未核实。
- 390×844 桌面 Chrome CSS viewport 下 document/body width=380，无横向溢出。

## 静态与边界

- 内联脚本 vm.Script 编译通过；git diff --check 通过；level.html 保留 UTF-8 BOM、710 CRLF、0 bare LF；README 保留 138 CRLF。
- browser-checks.json 的 6 条记录是 observationRecords，不是行为断言总数；其中 keyboard-enter-clear 明确为 driver_failed_unverified，未计入通过项，也不据此声称总断言数。CDP 原生 Enter 事件未触发 button activation，作为驱动限制记录，不增加生产兼容分支；Space 路径在首次完整检查中成功。系统剪贴板内容、手机 OS 实机和 Pages 部署未验。
- 本轮未改 STATE/.mnemon，未添加新依赖、请求、缓存或平行筛选管线。
