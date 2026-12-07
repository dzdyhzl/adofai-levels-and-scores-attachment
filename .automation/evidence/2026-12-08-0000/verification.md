# 00:00 多标签 AND/OR 最终验收

本轮 worker tuf-20261208-0000，2026-12-08 00:28 实际启动。已提交版本只支持单标签；本轮审阅、验收并最终集成交付 23 点尚未提交的多标签实现。产品字节与已授权继承 SHA 完全一致，本轮没有为了临时驱动错误补生产代码。

## 本轮新运行

- 核心：12 个去重场景、16 个实际布尔断言全部通过，其中 15 个行为断言、1 个运行异常诊断。见 [core.json](core.json)。原生鼠标清除后标签/模式/URL/结果隐藏/焦点正确；受控真实浏览器历史返回 OR 双标签及前进清后状态；重复、非法、空 URL 规范化并保留 ref/hash；精确 ID 优先；独立公开空交集；BPM=180 与 P1–G20 组合；目录真实网络阻断明确报错且不发宽泛 levels、失败中精确 ID、清除退出、解除阻断刷新恢复。历史使用 Page.navigateToHistoryEntry，URL 使用 Page.navigate，明确不是浏览器快捷键或手动地址栏。
- 390px：3 个去重场景、6 个实际布尔断言全部通过，见 [mobile.json](mobile.json)。真实 390×844 CSS viewport，scrollWidth=380；鼠标选单项，再 Shift+ArrowDown 多选 Rolling/Indexing、非空结果逐项满足 OR；Tab 到组合方式，再到清除，Enter 清空并恢复 AND、焦点回 ID。该模拟为桌面 Chrome 390px 布局及原生键盘，不是手机 OS 实机系统多选器验收。
- 上述合计 15 场景 / 22 实际断言（21 行为 + 1 诊断），只计最终运行一次；重跑、失败、截图、静态检查、官网和独立 API 比较都不混入这个数字。最终运行无未触发 guard、无隐藏 skip。
- 独立公开集合：主动 GET 明确 credentials:omit，范围 ID 3000–4000，AND 42 条、OR 132 条，HTTP200、完整 ID 逐项与继承的无 facet 899 条 raw 独立计算结果相同。见 [public-comparison.json](public-comparison.json)。本轮新抓的是这 3 次 facet GET；无 facet raw 来自 23 点 Temp，绝不称本轮新抓。独立计算按公开 tags 和 difficulty.name P/G/U1–20，不调用生产过滤函数。
- 官网：本轮新空 Chrome profile、独立 context，真实鼠标 Tags→Advanced→添加 Rolling 与 Good For Improvement，鼠标/键盘切 ANY→ALL。双标签保持不变，ANY 1267、ALL 362；读取精确公开 levels GET 响应与 facet quantifier any/all 印证。见 [official-final.json](official-final.json) 和 ANY/ALL 截图。官网自动请求按浏览器默认，不能称 omit；主动公开比较另有显式 omit。未读 Cookie/token/认证响应，未进入或点击登录、Connect、OAuth/SSO 等入口。官网 P1–U20/删除等范围与本地不同，1267/362 不与本地 132/42 直接对等。

## 继承与未执行

23 点 Temp C:/Users/18595/AppData/Local/Temp/tuf-20261207-2300-bd4c 的 checks.json 记录 10 场景 / 13 断言、15 公开 levels GET、exceptions=[]；public-facet-comparison.json 记录 4 集合断言 AND42/OR132/单Rolling80/AND排Tech21。旧 URL 单标签第2页、单标签模式等价、Ctrl 鼠标 OR、原生 AND、补页/刷新/真实 Back/Forward、系统 clipboard 写读与新 tab 只列继承证据，不冒充本轮新验。

本轮未重跑系统 clipboard/拒绝后手动链接、新标签页分享、旧单标签全部回归、Debugger 受控时序、手机系统 picker，也未验证 Pages 部署。这些明确未执行；没有把条件 guard 未触发计为通过。本轮无构造边界 payload；目录失败是 Network.setBlockedURLs 控制的真实请求失败，空交集由公开 raw 中无共现标签选得，不推断永久无交集。原 23 点 clear 被 fixednav 遮挡和后续脚本中断项不计继承通过，本轮已补实际 clear/URL/ID/empty/条件/窄屏。

## 精简与格式

审阅整份产品 diff 后确认：替换旧单 tagId/simple facet 分支，DOM selectedOptions 为唯一标签状态；复用 URL controls/defaults/reset、原 query/scan/refill/filter/sort/pager 与失效响应 token。没有第二过滤器、排序器、分页器、缓存或状态副本，也无可确认的新增死代码需要额外删除。不为了删行移除有用功能。

产品 diff：index.html +34/-11，README.md +1/-1；本轮未改继承产品字节。index.html SHA256 7804d55546e9ee19daed7fc094376cbcd4ac78d5e651ba98a094d3bada49d1b1，UTF8 BOM、1247 CRLF / 0 裸 LF；README.md SHA256 b84f3ceaee3bef2461c133b8d36aa06d30795ab2bdc679edd930c84211525809，无 BOM、136 CRLF / 0 裸 LF。内联脚本 1 个 vm.Script 编译、50 个静态 ID 唯一、git diff --check 通过。见 [final-review.json](final-review.json)。项目 vanilla、无 build 依赖；静态检查不算产品断言。

## 失败尝试、保护和资源

临时驱动的 URL 正则/CR 转义编译错误、DOM 返回值 React 引用链过长、搜索框未全选导致文本拼接、点击隐藏 input 被遮挡、Enter 缺 text、断连后 viewport override 恢复、Temp 基线 BOM 解析均有限修正。先核已发生的作用再续剩余操作，最后窄屏相关路径在同一390px会话重跑。失败 exit1 保留在 Temp 与 attempts.json，不假造为产品/网站/模型故障，不计成功断言。

原 45 个保护成员 SHA 均相同（含 17 个 .mnemon 文件仅元数据/哈希，不读其内容、不写、不stage）；STATE 全程 lead 独占未写。没有 cognition_scan/update_entries/remove_entries/verify 工具，不能执行认知对齐，不造接口或写保护目录。资源完整身份/children/端口与关闭结果见 resources-final.json；未创建 terminal。短驱动部分 PID/creation 未提前记录，退出后无法补取，如实未知。六个历史 unknown jobs 完全未访问或重试；只报告本轮 scope。
