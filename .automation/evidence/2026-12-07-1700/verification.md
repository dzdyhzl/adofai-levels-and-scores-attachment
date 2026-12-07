# 17:00 最终产品验收（提交前）

实际 worker tuf-20261207-1700；route xingchi / gpt-6.1-sol / reasoning_effort=max；固定工作区，无后续委派、goal、schedule。原生 HTML/CSS/JS，无构建依赖。编码前契约见 scenario.md。

## 可见 NEW 价值和 before → after

排名原来只有排位/总分/PP/XAcc八个上下界，通过数只能排序。现在同一表单新增通过数下限/上限，能直接找100–200、至少100或精确通过数的玩家；这表示公开累计通过统计，不解释为近期活跃度或独立谱面数。新增 minTotalPasses/maxTotalPasses 随既有URL/历史/分页/分享恢复。两范围 complete/public、地区/unknown、姓名/#ID、所有旧范围都可AND；启用排序后同分ID升序，无排序维持返回顺序。位置在所选scope+数值范围+排序后计算，地区/姓名不重新编号，不是官网rank。双空不改旧集合。

旧CN/public/通过数降序第2页的50行ID和全部单元格，与改前 before.json 逐项相同。原390px布局复用，after图片显示两新输入；实际键盘Tab可进入上限，页面宽390无外溢、表格内部可滚动。原始截图保持实际viewport；未重绘/拼造。

## 本轮官网与独立证据

系统Temp新marker tuf-20261207-1700-f4a7、新空Edge profile及独立Target browser context，真实鼠标Filter→键盘Total Passes Enter→鼠标Add Filter→Ctrl+A输入100/200并Tab。官网显示60结果，实际请求 filters.totalPasses=[100,200]。官方原生计数控件min0/max1544/step1。未点击登录/Where am I?/Connect/OAuth/SSO，未读认证响应、既有Cookie/token/profile。主动公开GET credentials:omit；官网自动session/头像与主动请求不同，不能称全部自动请求无Cookie。

独立完整公开GET39页3881人（官网默认标记范围3842）；totalPasses均int，实测1–1544，无0/null/非有限。另行公开过滤GET全量61、官网默认60，完整ID顺序与Python Decimal从另一个完整快照算出的集合完全一致。大原始快照只留Temp。公开样本缺少的0/空/无穷等用明确构造数据验证，未冒充上游样本。实时URL不冻结数据。

## 最终去重数量

| 证据 | 去重场景 | 行为断言 | 范围 |
| --- | ---: | ---: | --- |
| core-final.json | 20 | 40 | 改前旧URL对照 + 19个独立真实数据URL/组合/数值/页码场景 |
| ui-final.json | 8 | 13 | 原生输入/分页/清姓名/双空/390px，真实browser history、permissiondenied手动分享、新文档及刷新 |
| boundary-final.json | 9 | 9 | 构造0/null/undefined/空/空白/NaN/±Infinity/数字串/布尔/负数/小数、闭区间/AND/旧范围回归 |
| async-final.json | 2 | 4 | 暂停实际HTTP200首响应后恢复最新条件；实际拒绝分享回调暂停后切到新范围，不污染新视图 |
| 合计 | 39 | 66 | 全部通过 |

独立预期不调用产品过滤或排序函数。core通过受控history/restore路径测试，原生UI由CDP Input鼠标/键盘，构造边界是被测纯函数输入。新文档使用真实手动分享栏选中的URL导航，未声称系统粘贴。剪贴板实际设置并查询为denied；手动栏document.activeElement正确，selectionStart=0/selectionEnd=URL长度。history补强明确两次同输入只新增一个条目，Back上限200/Forward202各核独立集合。

异步场景使用Fetch实际200响应暂停及Debugger真实拒绝Promise回调暂停，切URL是受控Runtime/调用帧求值，不声称暂停期间原生输入。三个旧目标调试尝试发生CDP timeout Runtime.evaluate（jobs见async-final）；改为新真实数据target、预先算点击坐标、同步调用帧求值后通过。首次已通过加载场景保留一次，不重跑凑数。失败/补强重跑/图片/语法/断点不另计场景断言。未扩大重跑历史全部能力。

## 精简及 post-check

证据也去重：保留独立预期的完整选中页，core-final中重复实际行数组改为SHA256与头尾样本；19组实际/独立预期摘要逐项相等，原场景/断言数量不变，不重跑产品测试凑数。

仅ranking.html产品+14/-7、README+2/-2。复用RANGE_FILTERS、boardInputs/default map、400ms事件、同一过滤/排序/位置/50人分页、slimPlayer/v2缓存、URL/分享guard、rangeRow CSS。删除原独立Number(player[key])强制转换，复用既有readRangeValue处理字段值，避免null/空误作0；未增加helper/compat分支/缓存版本/第二排序/状态。无新依赖/API请求路径。

实现后及precommit两次精简审查，确认无重复/unused/dead新增；精简后功能39/66通过、2个inline脚本vm.Script语法通过、静态ID35个无重复、git diff --check通过，完整diff人工审阅。编辑传输曾去BOM/统一换行，已恢复：ranking UTF8 BOM、HTML/尾部CRLF149行、inlineJS至关闭script LF466行（原143/465，新HTML6行和JS1行）；README无BOM/135CRLF。Git autocrlf提示仅是仓库既有换行策略，工作字节未再次归一化。

## 保护及限制

初始42保护成员全部保留、未stage。41个原哈希不变；.mnemon/documents/index.json哈希外部变化、来源未知、未读内容/未写/stage。新增 .mnemon/documents/active/tuf-ff39919d.md 来源未知、未读/未写/stage。基线已有tuf-url-79e12025.md未读且保留。STATE本轮worker从未写，lead独占。保护按集合差异而非总数42；详细见protection-review.json。

Cloudflare Pages部署未核验，不能把后续Git推送成功当部署成功。本轮通过数不证明近期活跃度/独立谱面数。系统Temp脚本、大快照、profile保留；最终精确资源关闭、真实Git回执及SHA由后续交接/closing补充，不能由本文件提交前时间推断已完成。
