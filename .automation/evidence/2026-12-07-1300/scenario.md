# 2026-12-07 13:00：接续交付完整榜单国家 / 地区筛选

本轮工作者 tuf-20261207-1300，实际创建参数 xingchi / gpt-6.1-sol / reasoning_effort=max；不再委派、不创建目标/调度，不编辑 STATE。

用户要从完整排行榜查看某地区玩家，同时保留姓名/#ID、八个范围、十排序/显式无排序、分页和分享恢复。main a95d3b588fb3dfc9f0c1c8f60d431db640465a97 尚无地区筛选交付；10:00 已有未提交实现和阶段证据，三次运行失败根因未知，仍为 blocked 历史。本轮接续而不重做或将10点计成功。02–09 已交付能力不计新增。

起始 ranking.html SHA256 E65B786A69072EB996C7DDC61DB8B367584649F3355C95776C61082C20D47E8E、README.md 4412D82F2868E638883A6B85874A9661CE473B4989AC530156693E6DF49A9026 已实查一致；main 与 origin/main 0/0，远端 ls-remote 与 HEAD 一致，staged 空。授权接续现有两产品及 HANDOFF 安全交接差异；保护初始化未跟踪文件、.mnemon/和新用户改动。未发现适用 AGENTS；根目录 glob 扫描遇系统目录访问错误后，仅确认 G:/AGENTS.md 不存在，未修改系统权限。

## 接续边界与契约

- 复用完整加载、唯一范围/比较器、boardInputs、pager、URL/历史和复制回执；先审阅精简单次使用地区选项包装与重复地区计算，再集中最终验收，不新增依赖/API/cache/状态副本。保留原换行与 BOM，不全文件格式化。
- 全集先按原范围和排序计算榜内位置，再地区 AND 姓名/#ID，最后每50人分页；保留原位置，不称官方rank。地区字段是公开资料，不推断实际所在地；XX、空/缺失、非双字母归 unknown，双字母 trim/uppercase。
- 地区选项来自完整集合，不随其它筛选缩减。改变地区回首页，清姓名保留地区/范围。URL country 默认省略；unknown小写，存在的地区码大写；非法/无数据地区回全部。保留八范围/十排序/显式空排序、姓名ID、页码、ref/hash，超页夹取。
- 官方全榜默认 isBanned/hide 与本地完整无flag范围可能不同，必须本轮独立Temp未登录浏览器真实鼠标键盘核对 Filter Settings → Country or Region 和公开 API。禁止任何登录/Where am I?/Connect/凭据读取；主动公开fetch credentials:omit，官网自动session/头像请求不冒称全网无Cookie。

## 最终验收条件

1. 当前全量真实公开快照独立计算地区组/ID/原位置，代表地区跨页、unknown、姓名与范围/排序组合；覆盖所有排序和八界URL，并做非法/未知/默认URL检查。独立构造的空/缺失等边界单列，不伪称上游数据。无需重复历史144分页。
2. 同一显式 browserContextId 和本地origin设置 clipboard-write denied，查询确认为denied后实际点击，核验手动URL聚焦全选，真实Ctrl+C/Ctrl+V。许可复制到新文档、禁缓存新timeOrigin刷新、前进/后退、连续输入、390px原生键盘及表内横滚可用。
3. 暂停真实请求与真实分享回调，核验未完整加载/失败不发布或缓存部分榜，历史最新地区状态在完成后恢复，新视图不被旧成功/拒绝回执覆盖；不mock剪贴板或数据响应。少量相邻详情ScoreV2/旧分享回归。
4. 精简后相关最终检查通过、审阅最终diff，复查enabled/最新停止指令/分支/远端后只逐路径stage产品、必要历史与本轮证据；授权commit/push origin/main，完整SHA、exit、回执、remoteSHA和0/0可核。Pages未实际核验就明确未核验。
5. 记录所有自有PID/job/terminal，关闭仅本轮资源并收集每个本轮后台任务输出、退出及端口证据。旧job pwsh-a1ee8c516a3c4e7b精确错误unknown job，不能声称全部历史任务已收集；不盲重试。SDK无cognition工具，不编造调用/不写.mnemon。
