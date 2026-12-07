# 16:00 标签选谱验证

最终 **27/27 场景，35/35 行为断言**。核心13场景/17断言、实际交互10场景/12断言、故障与时序4场景/6断言；同一场景的页面状态和URL、权限前提、暂停前提不重复算场景。截图、研究集合比较、syntax、脚本失败/重跑不计入27。下列JSON保留独立expected与实际DOM ID。

- [核心](core-final.json)：旧URL及67项目录；Rolling第2页及保留ref；超范围夹到第4页；Tech、Good For Improvement各第2页；Rolling AND Camellia/BPM≥170/轨道≤3000/时长≤8分/P1–P20非空；矛盾难度空结果；ID倒序第2页；空、garbage、未知999999、非规范050分别回原范围；精确ID2059忽略全部条件。13个场景。
- [原生交互](ui-final.json)：实际CDP鼠标/键盘选择Tech回首页保留范围；真实浏览器Back、Forward；真实clipboard-write=denied且点击复制后链接获焦点并全选；点击清除回空闲保留ref；Back恢复；分享URL在新文档恢复；刷新；卡片进入详情并点返回；390px原生键盘选Rolling且文档无横溢。10个场景。拒绝不是mock或granted替代；未额外宣称本轮验证granted或系统剪贴板粘贴。
- [故障/时序](edge-final.json)：CDP Network.setBlockedURLs阻断真实公开目录，带tagId不发levels查询/不展示宽泛结果；实际点清除后无标签原查询可用；目录失败时精确ID可用；Fetch在真实旧Rolling HTTP200响应阶段暂停，改Tech让新结果完成，再continueResponse释放旧结果，Tech ID集合不变。4个场景。[时序回执](race-response.json)。没有Debugger，没有伪造响应；切换动作在受控时序场景用value+change事件，不冒称为鼠标时序。原生选择已在交互场景单独验证。

独立预期来自[完整899谱面成员表及三个单独facet集合](independent-expected.json)，不调用生产matchesFilters/buildQuery。id3000–4000公开全集按embedded tagIds取成员，逐项等于独立公开facet50/52/83的80/84/94个ID；默认PGU1–60后75/81/93。组合元数据另存Rolling80行，按原数值/曲师条件独立计算。快照时间2026-12-07T08:17:16.910Z，URL实时且数据会变，不是冻结结果。完整原始中间快照留系统Temp，仓库只保留必要列与小样本。

[官网实际操作](official-interaction.json)采用本轮新空profile和独立context，鼠标Tags、键盘输入Rolling及左右键、鼠标取消/重选Rolling，874→8387→874；公开目录67项和facetQuery结构均实际核对。此前首次鼠标8387→874见[官网截图](official-rolling.png)。本地默认范围/排序与官网deletedFilter/pguRange不同，不把两边总数相等当依据。主动GET均credentials:omit；自动网站资源不据此宣称无Cookie，未操作登录/Connect/SSO或读取Cookie/token/认证响应。

[改前](before.json)无tagControl，第2页20个ID在改后旧URL逐项相同；[桌面](local-rolling-page2.png)、[390px](local-mobile.png)显示新入口，玩家能按玩法/练习特点/VFX选择而保留原组合。早期桌面截图在布局尚未绘制时为空，补录两帧又因后台标签页rAF挂起而超时；bringToFront后两帧截图成功，不计产品验收重跑。

试错边界：首次并发独立研究GET TypeError: Failed to fetch，单请求200后顺序采集成功，根因未证，不改生产代码加重试；官网补录先后因Tags含(1)、Python字符串转义、根class误用而失败，检查真实DOM后以facet-query-builder__item完成；均不算产品失败/最终场景。最终精简脚本先因两项外部保护文件变化停止，再因误引facets字段停止（实际direct），修正后成功；没有重跑已通过的产品全部历史。

[最终审阅](final-review.json)：旧lastScanQuery身份被唯一query/sort/tag键替代；原URL/默认验证/清除/分享/返回、scan/token/补拉/分页与原公开代理前缀复用，无依赖/硬编码目录/第二客户端标签过滤/并行cache/兼容层。最小产品变更index +50/-8、README +1；最终inline syntax、48唯一静态ID、diff check及UTF8 BOM/原CRLF保持通过。保护41项全部仍未跟踪，39项hash相同；STATE经lead确认由其08:32阶段更新，.mnemon/documents/index.json外部变化来源未确认，本worker未写/未stage/未回滚二者。SDK无cognition接口，未造工具或写.mnemon。
