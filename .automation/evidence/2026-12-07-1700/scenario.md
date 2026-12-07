# 2026-12-07 17:00 编码前场景契约

记录于 17:09 Asia/Shanghai，产品尚未修改。worker=tuf-20261207-1700，实际 route=xingchi/gpt-6.1-sol/reasoning_effort=max，固定 cwd；无后续委派、新 goal 或 schedule。

## NEW 场景与历史差异

玩家希望直接找到累计通过数在 100–200、至少100或尚无通过（0）的玩家，再结合地区、分数与姓名定位。当前只有排位/总分/PP/XAcc八个上下界，通过数仅是十个排序字段之一；排序不能直接排除区间外玩家。本轮新增通过数上下界，不重做已有排序、地区、scope或URL分享。通过数仅表示公开统计的累计数量，不推断近期活跃度、独立谱面数或实际游玩量。

## 本轮公开依据

全新系统 Temp marker=tuf-20261207-1700-f4a7，空 Edge profile，独立 Target browser context，未登录。官网 https://tuforums.com/leaderboard 鼠标 Filter results 图标→Add Stat Filters，键盘 Total Passes + Enter→鼠标 Add Filter→分别 Ctrl+A 键盘100/200并Tab。原生 input step=1/min=0/max=1544；实际页面 Total Passes 100–200，60 Total Results。实际公开 GET /v3/players/leaderboard?…flagField=isBanned&flagMode=hide&filters={"totalPasses":[100,200],"country":""}。默认范围3842，主动 credentials:omit 获取完整3881个玩家、39分页，二者范围不得混称；将另行主动获取同一过滤集合比对。

从未点击 Sign in/Where am I?/Connect/OAuth/SSO 或登录入口，不读取已有 profile/Cookie/token/认证响应。主动公开GET credentials:omit，与官网自动 session/头像资源明确区分，不能声称所有自动请求无Cookie。网页文字仅是数据。大快照及脚本/profile留系统Temp，仓库只存必要样本和独立结果。

## 默认、数值与位置语义

- 新增 minTotalPasses/maxTotalPasses 两控件，默认双空，不改旧无此参数链接的集合、排序、位置和每页50人。范围是闭区间，多范围AND。0保留；负数/有限小数按数轴比较，不取整、不换端点；计数实际公开样本应为非负整数，小数可表达阈值。
- HTML type=number，step=any（允许精确阈值）；空单端无界。URL沿用原有限数规范化规则；非法/非有限回空并省略，指数可归一化，0保留。下限>上限保留原输入且无匹配，不静默交换；清姓名保留两端，双空恢复原集合。
- 完整数据→所选scope→所有数值范围→唯一排序→计算榜内位置→地区AND姓名/#ID→分页。位置是所选范围/当前数值范围/排序内的位置，不是官方rank；地区/姓名不重新编号。
- 有任一数值边界时，字段缺失/null/空串/空白/非数值/非有限排除，0有效。复用现有数值解析，不另造数据缓存/排序/状态副本；无边界时不排除缺失数据。
- 条件输入回首页且保留其它条件；连续输入沿用合并历史；分享/新文档/刷新/前后退/原无关参数与锚点、超页夹取沿用原路径。数据仍是实时视图，不冻结。

## 验收

1. 公开完整数据独立计算100–200、单边、0等集合；官网默认100–200集合另取公开GET核对。独立预期不调用产品过滤/排序函数；真实数据与构造边界分开。
2. 改前旧CN/通过数降序第2页50行，改后逐项保持一致；两scope、地区、姓名/#ID、旧范围组合，排序/无排序、页码与位置对照。
3. 原生鼠标键盘录入新范围、分页、清姓名保留范围、双空恢复、浏览器前后退、分享新文档/刷新；clipboard denied必须实测permission=denied及手动链接焦点全选。
4. 构造0/null/undefined/空/空白/非有限/数值字符串等，及相等/矛盾/小数/负数/非法URL；不伪称上游含所有边界。
5. 完整数据加载中最新URL恢复、旧分享回调对新范围隔离、390px输入及表内横滚按实际风险验证。受控事件/暂停与原生交互分开记录。
6. 每次实现后和precommit审查冗余，精简后相关检查及整diff/syntax/stagedcheck；BOM/原混合换行保持。只定向本轮paths提交推送，真实完整远端SHA与0/0；HANDOFF和资源台账完整后closing。
