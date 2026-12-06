# 2026-12-07 05:00 排名页全榜姓名定位验收

本轮新增独立排名页的姓名 / #玩家ID 搜索、匹配计数、空结果和清除。玩家可从完整榜单查找自己，无需翻页。与历史详情通关区筛选、详情分享、搜索页URL分享属于不同入口；编码前约定见 [scenario.md](scenario.md)。

- 工作者：tuf-20261207-0500；实际路由 xingchi / gpt-6.1-sol / reasoning_effort=max；无后续委派。基线 main 95570416b7f775c449df237efda42db043ef6d2b。
- 正式检查 **47/47**：43 项真实浏览器检查 + 4 项脚本语法，见 [checks.json](checks.json)。精简后进行验收；最终格式处理后又复查排名脚本语法及 Dehznik 141 位，不额外增加计数。运行异常0，git diff --check通过。
- 保持原生HTML/CSS/JS，无新增依赖、构建过程、缓存或状态框架。产品差异为 ranking.html +53/-24、assets/ranking.css +36/-1；README另增2行。

## 官网交互和公开数据

使用全新系统Temp profile的未登录Chrome，经CDP真实输入/鼠标操作，不复用用户浏览器资料。打开 https://tuforums.com/ 后鼠标点击 Leaderboard 到 https://tuforums.com/leaderboard ，默认3843 Total Results；在 Search by player name... 输入 Dehznik 并Enter，显示1 Total Results，卡片同时有官方排位#138和搜索序号#1。[官方截图](official-ranking-search.png) 已目视检查；未点击 Sign in、Connect、Where am I? 或任何登录入口，阻断认证路径。

主动公开API请求均 credentials:omit，最小必要字段见 [research.json](research.json)：

- `/v3/players/search?query=Dehznik&limit=100&offset=0` HTTP200，total1，含玩家ID/姓名/分数，不含rank或rankedScoreRank；官方文档说明按相关性排序。韩文 느슨 命中497，未知姓名total0。不能把搜索序号当官方排名。
- 原排名页使用不带flag过滤的 `/v3/players/leaderboard`，本次count3882。正式无缓存加载实际39批全部HTTP200，offset0..3700每批100，offset3800返回82，3882唯一ID。没有仅搜索当前50行。
- 官网默认请求额外 `flagField=isBanned&flagMode=hide`，范围3843，与本工具既有完整范围3882不同。因此本轮保留范围并明确展示“榜内位置”，从当前排序和分数范围的完整集合计算，再按姓名过滤；同分ID升序。不是官网默认官方排位的替代值。

## 可操作复核和实际结果

1. HTTP服务打开 ranking.html，所有数据加载后输入 `  dEhZ  ` 或 Dehznik并Enter：匹配1人，保留榜内位置141（改前第3页），官方隐藏受限玩家后的排位则为138。[改前记录](before.json)、[改前截图](local-before.png)、[本轮桌面结果](local-ranking-search.png)。全部3882个ID及默认顺序与改前逐一相同。
2. 输入 `#9185` 直接找到 tnqj，位置3882；`#54`精确找到iri1a1c位置41，`#00013`仍指向13；韩文느슨为497位置3；中文风匹配2人，分别位置1641/2425。姓名按当前公开名、trim、不分大小写部分匹配，不查历史别名/Discord身份。
3. 输入 `a` 匹配1565人，第1/2页各50人，跳第32页15人，所有行逐ID和原位置比对；更改姓名回第1页。ScoreV2降序下Dehznik位置25，升序3858；升序配排位30000–40000、PP≥2000、平均XAcc≥99%后共16人，该玩家位16。清除保留上述排序/范围，回第一页并聚焦输入。
4. 未知姓名、互斥范围显示0与明确无结果行并隐藏分页；空白姓名恢复全榜。真实Tab到清除按钮、带字符阶段的原生Enter激活及鼠标清除通过。搜索/排序/分页/清除无额外玩家API。
5. 390×844下输入ID/清除/表内横滑可用，[手机截图](local-mobile-search.png)已目视检查。验收发现既有范围网格导致全页scrollWidth554，使用minmax(0,1fr)与输入min-width:0/width:100%修复后scrollWidth380≤390，搜索与清除入口均在屏内。改动有实际可操作效果。
6. Chrome Network.setBlockedURLs 阻断真实leaderboard网络（非mock）后，两次实际请求失败被处理，显示加载失败；allPlayers仍null，榜单及搜索隐藏，没有呈现不完整数据。撤销网络阻断后继续真实公开回归。
7. 历史详情 id=2059&player=%2354&accuracy=&speed=desc 仍显示iri1a1c速度1.5/1两条，刷新逐行一致；搜索 artistName=Camellia&minId=3000&maxId=4000&search=1&page=2 恢复20卡，首项3593，刷新逐卡ID一致。历史页面原请求实现未改，冒烟标签强制omit凭据，无替换响应；新增排名正式冷加载使用产品原生omit。

## 精简和格式

复用既有全量数据、范围比较器、分页器、输入控件样式和400ms防抖。把排序和搜索/清除的回首页逻辑合为resetPage，删除重复的两组排序事件流程；删除只使用一次的base别名与无读取者的wfPPScore缓存字段。搜索结果仅为本次渲染的玩家/原位置映射，无持久状态副本，代理和API路由无需修改。最终检查未发现新增无读取者、失效分支或重复实现。

原UTF-8 BOM保留；README维持CRLF、CSS维持LF；排名HTML保留标记CRLF/脚本LF的混合风格。编辑工具曾归一化换行，最终已恢复混合风格并复查语法与真实姓名定位，Git差异仅局部变更。检查脚本的早期等待/Enter事件/DOM选择器假设已校准后重跑，不把测试脚本错误当产品失败或跳过场景。

## 资源与交付边界

[资源回收实证](resources.json)：Browser.close已使自建Chrome的10个PID全部退出；Chrome launcher job completed/exit0并收集，Python job killed并收集。9367/8067均ECONNREFUSED、无监听，Python11976及全部已记录Chrome PID均不存在；无运行中job、终端或后续委派。独立profile和帮助脚本仅留在系统Temp。

姓名筛选尚未进入排名页URL，刷新回默认；沿用既有5分钟数据缓存，数据变化时人数/位置可变化。本轮不修改官方排位口径或隐藏受限玩家范围。Cloudflare Pages部署未实际核验，Git push不等同部署成功。真实功能及交接的提交/推送回执在HANDOFF和本轮closing中记录。当前SDK未提供cognition工具，未编辑受保护.mnemon。
