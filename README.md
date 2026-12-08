# TUF 谱面与成绩查询工具

基于 [TUF（The Universal Forums）](https://tuforums.com) 公开 API 的 ADOFAI 谱面检索 / 详情 / 玩家排名工具，附带 X-Accuracy 计算器与分数公式整理资料。

纯静态页面（HTML / CSS / 原生 JavaScript，无依赖、无构建），直接调用 `https://api.tuforums.com`。所有页面顶部均有导航栏（谱面搜索 / 玩家排名）。

## 功能

### 谱面搜索（index.html）

- 按谱面 ID 精确查询，或组合搜索歌名 / 曲师 / 采音师 / 特效师（四个输入栏可同时填写，AND 组合）
  - 模糊匹配：忽略空格与标点，歌名按词全文搜索、其余按对应字段分词匹配
  - 精确匹配：保留空格与标点、可只输入一部分，按对应字段部分匹配
- 筛选条件：歌曲时长（时 / 分 / 秒）、总轨道数范围、初始 BPM 范围（闭区间）、难度范围（P1~P20 → G1~G20 → U1~U20，如 P5、G10、U20）、谱面 ID 范围
- 谱面标签：从公开分组目录多选玩法、练习特点、VFX 等标签（沿用官方名称），默认“全部标签（AND，同时具备）”，可切“任一标签（OR，至少一个）”；与其他条件同时满足，不选时不限标签。Ctrl / Command 点击切换单项、Shift 连选，单击“不限标签”清空，手机使用系统多选。重复 `tagId` 随 URL 分享 / 分页 / 刷新 / 历史恢复；`tagOp=or` 为任一，缺省 / 空 / 非法模式回 AND。可另选“排除标签（NOT）”，命中任一排除标签即剔除；支持仅排除，并与包含组 AND / OR、原查询条件同时生效。同一标签同时包含与排除得到空集。重复 `excludeTagId` 随 URL 分享、分页、刷新和历史恢复，缺省不排除，非法或目录外 ID 丢弃；清除全部同时清两组。目录外会显示完整已选及排除标签的组、名称与 ID，并可用独立按钮移除单项，保留其他查询条件及 AND / OR。旧单 `tagId` 链接保持原集合，重复 ID 去重并按目录顺序保存，空 / 非法 / 目录不存在的 ID 丢弃。清除全部同时清标签与组合方式。目录加载失败时带标签的查询明确停止，可清除全部继续原搜索；精确谱面 ID 查询仍优先于全部筛选
- 排序：谱面 ID / 时长 / 总轨道数，支持多级优先级
- 特殊难度（Unranked / Impossible / Censored / P0 / GQ / UQ）默认隐藏，勾选后展示
- 结果卡片：常规信息、评级明细（按需加载）、原始响应，并支持从 CDN 下载谱面
- 分页浏览（每页 20 条）：翻页时自动跳过被名称/难度筛选排除的谱面，保证每页展示的都是满足筛选条件的结果；页码条支持首末页跳转与跳转至指定页，点击卡片进入详情页
- 搜索条件 / 三排序 / 特殊难度 / 页码自动保存到 URL；可复制当前结果链接，在新页面、刷新或前进 / 后退后恢复，连续范围输入合并历史；剪贴板不可用时提供选中的手动链接
- 一键清除全部条件；从结果卡片进入详情后，顶部导航和「返回搜索」保留原查询及页码。URL 记录实时查询，不冻结上游数据
- 右下角「准度计算」悬浮按钮：输入六项判定数量即可计算 XAcc，结果精确到 0.0001%

### 谱面详情（level.html）

- 通过 URL 参数 `?id=<谱面 ID>` 访问，从搜索页点击卡片自动跳转
- 常规信息：曲师、谱师、VFX、评级、谱面底分、歌曲时长、总轨道数、初始 BPM
- 关键记录：首通（含 World's First）、最高得分、最高准度、最高速度
- 通关记录表：ScoreV2、准度、速度、判定明细、通过日期；分数保留接口数值精度，缺失显示“—”、零分显示0。支持 ScoreV2 / 准度 / 速度 / 时间排序与分页，默认不按分数排序，启用时分数优先，同分再比较其他已启用字段
- 记录模式：默认「全部通关」，可切「每位玩家最佳（按当前排序）」；在完整有效记录中依 ScoreV2 → 准度 → 速度 → 时间的启用排序取每位玩家首条，再按玩家、分数、速度与准度区间筛选 / 分页。同序或均不排序时按通关 ID 升序，缺失排序值置后，无玩家 ID 分别保留；随时切回全部查看不同速度 / 准度。此为当前视图规则，不表示官方排名或固定最高得分
- 通关记录玩家筛选：输入玩家名（部分匹配、不区分大小写）或 `#玩家ID`（精确匹配），即时筛选全部有效记录；显示匹配数、无结果提示，并可一键清除，筛选与原有排序 / 分页组合生效
- ScoreV2 区间筛选：下限 / 上限可独立留空，包含端点，支持0、负数及小数，与姓名条件 AND；最佳模式先选当前排序代表，再检查是否达标，不从区间内另挑记录。下限大于上限时保留输入并提示无匹配；有边界时排除缺失分数。清除玩家保留区间，双空恢复原范围；上方四项关键记录始终覆盖全部有效通关
- 速度区间筛选：按播放倍数填写上下界（1 为原速），包含端点、单边可空；两端相同可只看某个倍速。与玩家和 ScoreV2 范围 AND，按接口原始速度比较；0、负值及有限小数保留，矛盾范围明确无匹配。有边界时排除缺失 / 空 / 非有限速度，双空恢复原集合。最佳模式先选当前排序代表再筛速度，不另挑区间内通关；清除玩家保留速度范围，全局关键记录不变。清除全部筛选可一次清空玩家和 ScoreV2 / 速度 / 准度六个上下界，回到第 1 页并保留记录模式与排序；原清除玩家仍只清玩家。
- 准度区间筛选：按百分数输入上下界，99 表示 99%，包含端点、单边可空；以接口 `accuracy × 100` 原始数值比较，不按官网或表格显示位数取整，不重算或改称另一准度。与玩家、ScoreV2 和速度 AND；有边界时排除缺失 / 空 / 非有限准度，双空保留旧集合，矛盾范围保留并提示无匹配。最佳模式仍先选当前排序代表再筛范围；清玩家保留准度范围，全局四卡不变
- 通关视图分享与恢复：记录模式、玩家、分数、速度与准度区间、四个排序方向和页码自动进入 URL，刷新及浏览器前进 / 后退可恢复；「复制当前记录链接」可分享相同视图，复制失败时提供可手动复制的链接
- URL 状态：`records=best`（全部通关省略，无效模式回全部）、`player`、`scoreV2`（`asc` / `desc`，缺省/空值/非法值不排序并省略）、`accuracy` / `speed` / `time`（`asc`、`desc` 或空值表示不排序）、`minScoreV2` / `maxScoreV2`、`minSpeed` / `maxSpeed`、`minAccuracy` / `maxAccuracy`（速度单位为倍数，准度为百分数；有限十进制数，包含端点；空 / 非法 / 非有限值回空，有效值规范化，0保留）、`page`；默认值省略，无效排序或页码回默认，超出页数时定位最后一页。例：`level.html?id=2059&player=%2354&minScoreV2=250&maxScoreV2=300#passesPanel`
- 快捷入口：进入 TUF 界面、下载谱面、观看演示视频

### 玩家排名（ranking.html）

- 通过 TUF API 获取玩家排行榜，默认按排位分数降序
- 支持切换排序字段（排位分数 / 总分数 / PP 分 / ScoreV2 总分 / WF 分 / 12K 分数 / 平均 XAcc / 通过数 / Universal 通过数 / WF 数）与升序、降序
- 范围筛选：排位分数 / 总分数 / ScoreV2 总分 / PP 分 / 通过数 / Universal 通过数 / 平均 XAcc（按百分数填写）可各自输入上下界，包含端点、单边可空，多个范围 AND；下限大于上限时保留输入并显示无匹配。通过数与 Universal 通过数（官网 Universal Passes，字段 universalPassCount）分别筛选，均按公开累计统计使用，不表示独立谱面数、近期活跃度或全谱系完成度；0有效、有限小数可作阈值，有边界时排除缺失 / 空 / 非有限值，双空保持原集合
- 姓名 / `#玩家ID` 搜索覆盖当前所选榜单范围：姓名按当前公开名称部分匹配、不区分大小写；支持韩文等 Unicode。显示匹配数、无结果及清除，保留分数范围 / 排序并可继续分页
- 国家 / 地区筛选作用于所选榜单范围，与姓名 / ID 和分数范围 AND，筛选后分页；选项始终来自完整集合，显示中文名称和代码。XX、空值和非双字母原始值归入「未设置 / 未知」；公开资料字段不代表实际所在地。切地区回首页，清姓名保留地区
- 榜单范围：默认「完整公开范围（原范围）」保留所有公开返回玩家；可切「官网默认范围」，按公开 `isBanned === true` 标记隐藏记录。切换回首页并保留地区 / 姓名 / 数值范围 / 排序，计数按所选范围；旧链接保持完整范围
- “榜内位置”先选榜单范围，再按当前数值范围与排序计算，之后地区与姓名筛选保留该位置；启用排序时同分按玩家 ID 升序。本地位置不等于官网 rank，即使使用官网默认玩家范围也不保证官方排位一致
- 「清除筛选」一次清空地区、姓名及所有数值上下界，回到第 1 页并清空跳页框，保留当前榜单范围与排序；焦点回玩家输入。支持鼠标和键盘，前进 / 后退可恢复清除前后视图；无条件时也可回首页，重复清除不新增历史。原「清除姓名」仍只清姓名
- 榜单范围、地区、姓名、全部数值范围、排序和页码自动保存到 URL；「复制当前榜单链接」可在新页面、刷新、前进 / 后退后恢复，剪贴板被拒时显示并选中手动链接；连续输入合并为一个历史步骤
- URL：`scope=public`（官网默认范围；缺省 / 空 / 非法值回完整范围并省略），`country`（完整集合中的地区码，不分大小写并规范为大写；`unknown` 为未设置 / 未知；默认全部省略、非法或无对应数据的值回全部）、`player`、`sortField`、`sortOrder`（`asc` / `desc` / 空值无排序）、十四个范围控件 ID（如 `minRankedScore` / `maxAverageXacc`、`minTotalPasses` / `maxTotalPasses`、`minUniversalPassCount` / `maxUniversalPassCount`、`minTotalScoreV2` / `maxTotalScoreV2`；ScoreV2 总分按公开 `totalScoreV2` 原始分值，与旧 `generalScore` 独立 AND，不按官网显示两位小数取整）、`page`；默认值省略，非法数值回空，越界页夹取。无排序保留完整榜单返回顺序，链接保存实时视图，不冻结记录或榜内位置
- 分页展示，每页 50 人，页码条支持首末页跳转与跳转至指定页
- 展示头像、玩家名、国家 / 地区名称与代码、排位分数、PP 分、平均 XAcc、通过数、WF 数，点击玩家名进入 TUF 主页

### 准度计算器（index.html 内置）

谱面搜索页右下角「准度计算」按钮：输入六项判定（earlyDouble / earlySingle / ePerfect / perfect / lPerfect / lateSingle），自动计算 X-Accuracy，结果精确到 0.0001%。

### 计算资料（knowledge base/TUF计算知识整理.md）

整理 TUF 分数体系的数据来源、判定权重、XAcc 公式、单曲 Score 公式与 B20 算法，是页面之外的计算参考文档。

## 目录结构

```
.
├── index.html               # 谱面搜索页（内置准度计算器）
├── level.html               # 谱面详情页
├── ranking.html             # 玩家排名页
├── assets/
│   ├── common.css           # 共享样式（设计令牌、导航、面板、按钮、表格、分页、动画）
│   ├── common.js            # 共享逻辑（API 基址、格式化、难度徽章、页码条、导航滚动）
│   ├── index.css            # 谱面搜索页专属样式
│   ├── level.css            # 谱面详情页专属样式
│   └── ranking.css          # 玩家排名页专属样式
├── functions/
│   ├── _lib/proxy.js        # Cloudflare Pages Functions 代理逻辑（/v2、/v3 共用，带路径白名单）
│   ├── v2/[[path]].js       # 转发 /v2/* 到 TUF API
│   └── v3/[[path]].js       # 转发 /v3/* 到 TUF API
└── knowledge base/
    ├── API doc.json         # TUF OpenAPI 文档（OpenAPI 3.0.3，参考资料）
    ├── TUF计算知识整理.md    # 分数计算知识整理
    └── PP分计算公式.jpg      # Score 公式原图
```

## 使用方法

### 在线访问（推荐）

直接打开 <https://adofai-levels-and-scores-attachment.pages.dev/>，无需本地环境。

### 本地运行（可选）

页面需通过本地 HTTP 服务器打开（直接双击以 `file://` 打开会被浏览器 CORS 拦截）：

```powershell
python -m http.server 8000
```

然后访问 <http://localhost:8000/index.html>。本地环境会直接请求 `https://api.tuforums.com`（该 API 允许 localhost 跨域）。

### 部署到 Cloudflare Pages

TUF API 的 CORS 仅允许 `https://tuforums.com` 与 localhost，其他域名（如 `*.pages.dev`）会被浏览器拦截。因此仓库内置了 Pages Functions 代理：

- `functions/v2/[[path]].js`、`functions/v3/[[path]].js` 将同源的 `/v2/*`、`/v3/*` 请求转发到 `https://api.tuforums.com`（带路径白名单）
- 页面在非 localhost 环境自动改用同源地址，并由代理函数返回响应

将仓库连接到 Cloudflare Pages（构建命令留空，输出目录为根目录）即可，Functions 会随站点自动部署。


## 使用的 TUF 接口

| 接口 | 用途 |
| --- | --- |
| `GET /v2/database/levels` | 搜索谱面（query / sort / 分页） |
| `GET /v2/database/levels/byId/{id}` | 按数字 ID 取谱面详情 |
| `GET /v2/database/levels/{id}` | 按 slug 取谱面详情 |
| `GET /v2/database/levels/{id}/ratings` | 谱面难度评分明细 |
| `GET /v2/database/levels/{id}/cdnData` | CDN 文件元数据（下载用） |
| `GET /v2/database/difficulties` | 难度列表与基础分 `baseScore` |
| `GET /v2/database/passes/level/{levelId}` | 某谱面全部通关记录 |
| `GET /v3/players/leaderboard` | 玩家排行榜（sortBy / order / limit / offset） |

更多接口见 `knowledge base/API doc.json`。

## 公式摘要

```
XAcc  = (perfect + (lPerfect + ePerfect)·0.75 + (earlySingle + lateSingle)·0.4 + earlyDouble·0.2) / sum(judgements)

Score = B · XaccMtp(x) · SpeedMtp(s) · ScoreV2Mtp(a_m) · 0.9^f

B20   = Σ(i=1..20) s_i · 0.9^(i-1)
```

其中 `B` 为关卡基础分，`x` 为 XAcc，`s` 为播放倍数，`a_m = max(0, m - floor(t/315))`（`m` 为空敲数，`t` 为方块数），`f` 为是否非长按默认设置。

各分段函数的完整定义见 [knowledge base/TUF计算知识整理.md](knowledge%20base/TUF计算知识整理.md)。
