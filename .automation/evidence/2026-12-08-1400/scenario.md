# 标签排除 NOT：编码前场景契约

- NEW：用户要查 Rolling 但排除 Tech，或仅排除任意不想练习的标签；旧 include AND/OR 只能表达必须具备/至少具备，无法表达不含。06点摘要单项移除是编辑选择，不是排除集合，本轮不重复计入NEW。
- 语义：include沿用AND/OR；exclude任一命中即排除，两组AND。允许同一ID同时include和exclude，自然得到空集，不静默移动选择。排除组为空保持旧行为，仅exclude也生效；与原数值/查询/难度/排序/分页组合，精确ID查询沿用原优先级。
- URL：重复excludeTagId表示排除，多值按目录顺序去重；空/非正整数/目录外ID丢弃，缺省为空。默认省略；保留旧tagId/tagOp、无关参数与锚点；分享/刷新/历史/分页恢复两组，标签变化回首页。目录失败且URL含任一组时明确停止，清除全部解除限制。
- UI：排除使用同一公开目录、多选与可见摘要/逐项移除；摘要明确标识排除，不与include混淆。清除全部同时清两组及组合方式。
- 依据：本轮前段新空匿名官网真实鼠标键盘选择Advanced include Rolling(50)/exclude Tech(52)，performance公开请求确认advanced/groups any/excludeIds[52]；该研究为继承证据。曾显示460但未独立比对，不把它当本地范围预期。
- 验收：独立匿名GET credentials:omit获取公开有限ID区间完整原始集合，以原始tag IDs在独立脚本计算include+exclude、仅exclude、同ID冲突空集、include OR配多个exclude及原数值条件预期；比对本地实际结果所有分页IDs。用新空浏览器真实鼠标键盘验证排除选择/移除、URL刷新历史、清除及窄屏可用。静态语法、最终diff/冗余及保护基线检查通过才提交。
- 边界：不登录/认证；不复用刚关闭profile；STATE lead独占；不得把官网ALL失败、guard、继承研究或Pages部署当新验收。
