# PLW 学习质量改进与验收记录

基线为 `b7ce822e`．本轮按原评估的页面集合复核，保留 306 个导航入口．八个教学模块共 251 页，其中 22 页原先为空文件、单行占位或只有提纲．初学者可从[学习路线](../docs/intro/roadmap.md)进入，遇到尚未覆盖的内容时按页内说明切换到可学的部分．

## P0　可学路线与已知勘误

五篇入门专题均保留原地址，当前状态为 `review`．

| 入口 | 学完可以独立完成的任务 |
| --- | --- |
| [玻尔兹曼密度分布](../docs/thermodynamics/chapter-2/boltzmann-density-distribution.md) | 用薄气层的力平衡求标高，由压强比反推高度差，区分速率分布和空间分布 |
| [几何光学](../docs/optics/geometric.md) | 从法线量角，用两条近轴光线判断像的位置和能否用屏接收 |
| [双缝干涉](../docs/optics/interference.md) | 从光程差到亮纹间距，检查远场与小角近似，按间隔计数测波长 |
| [狭义相对论](../docs/modern/special-relativity.md) | 选取事件和参考系，判断同时性、固有时与测长条件 |
| [波粒二象性](../docs/modern/quantum/wave-particle.md) | 用遏止电压判断光电子的最大动能，按电子动量估计干涉条纹尺度 |

其余 17 处原缺口在原地址说明待建范围和可用替代，退出必读步骤，并显式声明 `noindex, follow`．另将固体、化学键、液体三篇扩写说明和哈密顿建设说明单列．[热学](../docs/thermodynamics/index.md)可分别走宏观定律和统计分布两条线，[光学](../docs/optics/index.md)按成像和波动分流，[近代物理](../docs/modern/index.md)可先从相对论或量子现象切入．

| 风险 | 已改内容及复核办法 |
| --- | --- |
| [广义相对论](../docs/modern/general-relativity.md#geodesic-erratum) | 统一固有时、作用量和理想流体张量的光速因子，用静止系分量核对．区分偏折导数的符号和偏折大小，补齐固定角动量求最内稳定圆轨道的步骤．类光曲线用二次作用量处理． |
| [刚体转动](../docs/mechanics/rigid-body/rigid-body.md)与[复摆](../docs/mechanics/rigid-body/compound-pendulum.md) | 用偏离主轴的系统区分轴向分量和完整矢量．复摆以等效摆长为棒长的三分之二复算，周期约 1.64 s．质量整体加倍与在棒端加配重分别检查． |
| [参考系与坐标系](../docs/mechanics/kinematics/reference-frames.md#自然坐标系-intrinsic-coordinates) | 沿射线向外运动时径向单位矢量不变，位置矢量对弧长的导数才是单位切向．分别以直线和圆弧检验曲率项，区分极坐标的横向和沿真实轨迹的切向．修正弯道摩擦力方向和支持力分解，算得最小静摩擦系数约 0.45． |
| [热容与节流](../docs/thermodynamics/chapter-3/gas-heat-capacity-internal-energy-enthalpy.md)、[循环](../docs/thermodynamics/chapter-3/cycle-process-and-carnot-cycle.md)与[相平衡](../docs/thermodynamics/chapter-1/phase-transitions-and-coexistence.md) | 由样品加倍检查摩尔量与总量，区分局部导数和有限压差估计．用两端温度同时改变的反例检查卡诺效率．固定饱和温度、压强，改变相比例检验体积是否唯一． |
| [概率基础](../docs/math/probability-statistics/basic-concepts.md) | 检查条件概率分母和零概率事件，展开首次贝叶斯示范，保留改变先验的自查题． |
| [抛体实验](../docs/mechanics/kinematics/projectile-motion.md) | 不同重力记录分组，直接将混合记录送给拟合函数也不能输出共同估计．同组允许不同角度，统一两处相对差异的分母． |
| [自测反馈](../scripts/quiz/src/grading.ts)与[选卷入口](../hooks/question_bank.py) | 分开显示客观错题、自评未满档、未答和主动标疑．全满档自评不再显示零分母或被列为弱项．清理 44 套已发布题集的草稿自称，按实际可运行目录和课程筛选入口． |

### 三维审核与签署记录

2026 年 12 月 26 日，Leafuke 确认已完成人工物理、教学与版权复审，限定范围为 [q-000650 第 2 版](../question-bank/questions/general-relativity/q-000650.yml) 和下列三套练习中的 6 道第 1 版新题．经 Leafuke 此次专项授权，Codex 使用官方逐题 `attest` 委托录入上述 7 题的签署，审核决定由 Leafuke 作出．没有批量签署其他题目，也未手填内容指纹．

[测地线勘误](q-000650-erratum.md)记录第 1 版的除零反例及第 2 版的解答、提示、反馈和评分标准．原题号、组卷位置和自评档位 ID 保留．旧版勘误仍可回查．

## P1　预测、核对与独立迁移

[概念表](../data/concepts.yml)从 70 项增至 85 项．八模块声明直接先修的页从 86 增至 93，显式学习目标从 140 增至 147．这些数值记录入口覆盖情况，学习效果需另行试读．

三组实验复用[按页加载的交互组件](../scripts/features/src/interactive-lab/README.md)．读者可以直接调参，也可先选择预测看即时解释．预测不计分，脚本不可用时正文保留静态数据和推理．每个实验另配一题单选和一题按标准自评的迁移题，合计 **3 套、6 题**，从相应专题页末可进入正式小测．

| 实验与回学位置 | 可重复的对照 | 正式练习 |
| --- | --- | --- |
| [串联 RLC](../docs/electromagnetism/chapter-9/resonance-and-power.md#half-power-bandwidth) | 电阻从 20 Ω 变到 40 Ω，电容首峰从 8.65 V 降到 7.63 V，带宽从 200 增至 400 rad/s | [从半功率点推回电路参数](../question-bank/sets/electromagnetism/chapter-9/rlc-bandwidth.yml) |
| [双缝干涉](../docs/optics/interference.md#fringe-spacing) | 保持波长 600 nm 和屏距 2 m，缝距加倍后间距从 4 mm 变为 2 mm，原来 2 mm 处的暗纹变亮 | [条纹与尺度](../question-bank/sets/optics/interference/optics-fringes.yml) |
| [气液两相共存](../docs/thermodynamics/chapter-1/phase-transitions-and-coexistence.md#lever-rule) | 端点体积为 1 L 与 9 L，总体积为 5 L 时气相占物质的量的 50%，占体积的 90% | [区分两种比例](../question-bank/sets/thermodynamics/phase/thermal-lever.yml) |

## 后续写作与防回归

- [写作指引](../docs/intro/writing.md)、[格式手册](../docs/intro/format.md)、[编辑审校](../docs/intro/editorial-review.md)和[投稿检查项](../.github/pull_request_template.md)要求交代适用条件、首个可见示范、独立复核结果、读者下一步与未核实事项．
- [路线检查](../scripts/learning_paths.py)在常规 MkDocs 生成 HTML 之后、站点后处理之前执行．空正文与空提纲、规划页缺索引声明、未说明的规划链接、缺失目标和重复文章锚点会阻断构建．疑似正文误排成代码的情况提示人工核对．
- [格式检查](../scripts/check-format.py)检查标题中的数学公式和行间定界符是否独占一行，跳过代码示例．[题库校验](../scripts/question_bank/validator.py)拦截已发布题集明确自称草稿的固定表述，对模糊命中保留人工复核．
- [路线回归](../tests/integration/test_learning_paths.py)、[实验模型](../scripts/features/tests/interactive-lab.test.ts)、[测验判分](../scripts/quiz/tests/grading.test.ts)、[交互实验](../tests/e2e/learning-labs.spec.ts)和[学习反馈](../tests/e2e/study-feedback.spec.ts)分别检查结构、数值和读者实际操作．自动检查不能替代逐条科学审校．

## 验收记录

| 检查 | 本地结果 |
| --- | --- |
| 算例抽查 | 独立代入 21 组教学数据，按文中展示精度核对结果．例如由圆周周期与半径重算速度和向心加速度，由两端温度比计算循环效率，用相邻亮纹的间隔数还原波长． |
| 生产构建 | `corepack yarn site:build` 通过．一次构建在下载作者缓存时遇到连接重置，完整重跑成功．路线检查 0 错误、0 警告，SEO 通过．没有启用草稿预览变量． |
| 路线与收录 | 334 份 Markdown 与 306 个导航入口核查通过．按基线清单检查八模块 251 页，原有页面 ID 保留，147 个目标各有唯一锚点，正文含概念链接的页数从 31 增至 40．五篇新课进入站点地图，八模块 21 个规划页均带有不收录声明且未列入站点地图． |
| 题库 | 含草稿校验通过．2,027 道题中 1,710 道已发布、316 道草稿、1 道归档．210 套题中 159 套已发布、51 套草稿．公式审计 0 诊断．18 条提示为其他题集预留的草稿引用，正式入口仍然隐藏． |
| 测试与资源 | Python 源码与集成测试 330 项、生产成品测试 3 项通过．前端四个模块类型与产物一致性检查通过．Node 单元测试共 156 项通过，包含测验、运行时、表单、互动实验、投稿、媒体与后处理． |
| 显示与操作 | Chromium 检查三组实验在 320、390 和 1440 像素宽度下均无横向溢出．发布前在隔离环境完成三套练习，核对逐题反馈链接，并从成绩页实际回到各自的推导段落． |
| 端到端 | 全套 136 项通过．首轮有三项失败，按建设中标识更新 FAQ 检查，拆分试卷数量、卡片和回学链接的断言．符号表一次后退定位失败，四次隔离操作、原测试文件和全套重跑均未复现，未改导航代码． |
| 最后复核 | 参考系页追加勘误后重新运行生产构建、源码与成品检查、22 项针对性浏览器测试，均通过．另在 390 与 1360 像素宽度逐一打开五篇新课、参考系和广相，主要锚点可达，未发现公式渲染错误或页面横向溢出． |

### 尚存的提示与验证边界

- 格式检查无错误，有 106 条建议．术语检查无错误，有 10 条按语境核对的提示，主要涉及别名、术语对照和其他学科用法．
- 性能阻断项全通过，预算未放宽．广义相对论、气体、简谐波三页仍有非阻断的 HTML 体积提示，分别约 549、473、400 KiB．
- 默认 `git diff --check` 报告参考系页六处行末空格．逐一核对后均为折叠框内按项目格式要求保留的四格或八格空行缩进．
- 本次按已确认的问题核查和修订，没有逐句复审全站知识或逐题重算历史题库．尚未执行真实读者试验．
- 后续试读可让初学者先说出预测理由，再独立完成条件不同的变式，记录是否能找到所缺的推导步骤．一周后换题复查，按条件、方法与答案分别记录．在这些结果可用前，不能由实验操作次数推断学习增益．
