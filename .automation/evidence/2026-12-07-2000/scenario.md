# 20:00 编码前契约：排名 ScoreV2 总分区间

- 用户场景：用新版累计 ScoreV2 总分找到 100000–200000 分的玩家，再按地区、旧总分或通过规模缩小，保留排序和分享视图。旧页面仅能按 totalScoreV2 排序；generalScore 区间筛的是旧总分，不能替代本功能。历史19点一次清除、17点通过数、ScoreV2排序与详情单次通关区间不算本轮NEW。
- 公开依据：本轮新系统Temp空Chrome profile、独立browserContext真实打开 https://tuforums.com/leaderboard ，鼠标Filter→键盘Total Score→Enter→鼠标Add Filter，数值输入触发公开filters.totalScoreV2请求。官网Jipper TOTAL SCORE 2,522,229.35，对应API totalScoreV2=2522229.3479617834；generalScore=2802673.7716373205，单位均为分但字段和计算口径不同，不作换算或百分比。官网展示两位不代表API只两位。
- 主动GET显式credentials:omit完整39页HTTP200，本轮3881人，ScoreV2最小0/最大2522229.3479617834，8个0、无缺失、3864个非整数、1055人与generalScore不同。原始与必要字段快照、真实操作证据同目录。官网自动session/头像不声称omit，未检查认证响应、Cookie或凭据。
- 控件/默认/URL：新增ScoreV2总分上下界minTotalScoreV2/maxTotalScoreV2，type=number step=any，双空保持全部旧语义；使用原始分值不四舍五入。闭区间、单边无界、0/有限负数/小数有效，空/非法/非有限URL值回空；矛盾范围保留输入且无结果；有边界时排除缺失/null/空白/非数值/非有限。
- 先后顺序：全集→scope→全部六类数值区间AND→现有唯一排序→榜内位置→地区AND姓名/#ID→50分页。切区间回首页；清姓名保留区间，清除筛选清两个新边界并保留scope/排序；URL/history/share自动加入。旧URL无新参数时行及位置保持，保留无关query/hash；实时视图不冻结上游。
- 验收：独立公开快照预期（不调用产品函数）核双边、单边、0、精确小数端点、矛盾、旧generalScore交集、scope/地区/姓名/排序/分页组合；真实鼠标键盘输入、清除、分享手动链接/新文档/刷新、390px可操作；受控URL/change与构造缺失数据单列，不冒充原生键鼠或公开样本。相关语法/唯一ID/diff、冗余和BOM/行尾审阅通过。
