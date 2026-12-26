# q-000650 测地线变分勘误与第 2 版

[第 1 版存档](https://github.com/Physics-Learning-Wiki/Physics-Learning-Wiki/blob/b7ce822e38514c9085accb7d98e14161f2ab925e/question-bank/questions/general-relativity/q-000650.yml) 与 [第 2 版题目](../question-bank/questions/general-relativity/q-000650.yml) 均为 [广义相对论基础](../question-bank/sets/modern/general-relativity/foundations.yml) 的第 4 题．Leafuke 已确认完成物理、教学和版权复审，并委托 Codex 使用官方逐题命令录入签署．关联正文见 [测地线推导与勘误](../docs/modern/general-relativity.md#geodesic-erratum)．

## 定位与复核

原题第 24 行根号直接取度规收缩，与正文的类时号差不合．第 90、92、153、155 行用了 $1/L$，第 247、252 行却把类光曲线列作 $\dot L/L=0$ 的例子．平直时空取 $x^0=x^1=\lambda$、$x^2=x^3=0$ 即有 $L=0$，曲线参数即使仿射也不能除以零．第 262–272 行的二次作用量思路应保留，补清变分范围与初值条件．

对照 [马里兰大学 Physics 675 课程笔记中两种测地线变分原理的讨论](https://physics.umd.edu/grt/taj/675d/675bnotes.html)，核对了无根号作用量、仿射参数与零范数解．下文采用正文的时间负号，二次被积式额外乘常数 $1/2$，以便求导．沿用原题的选题来源、作者署名和 AI 辅助说明．

## 题干

采用号差 $(-,+,+,+)$，$x^0=ct$．设度规光滑且非退化，以度规相容、无挠联络为准．考虑光滑的未来指向类时曲线 $x^\mu(\lambda)$，参数单调，记 $\dot x^\mu=\mathrm dx^\mu/\mathrm d\lambda$．固定两端事件和参数端值，在保持类时的变分中取

$$
S_1=\int_{\lambda_1}^{\lambda_2}L\,\mathrm d\lambda,\qquad
L=\sqrt{-g_{\mu\nu}\dot x^\mu\dot x^\nu}>0 .
$$

1. 由驻值条件推出

$$
\ddot x^\rho+\Gamma^\rho{}_{\alpha\beta}\dot x^\alpha\dot x^\beta
=\dfrac{\dot L}{L}\dot x^\rho .
$$

2. 说明选用固有时后右端为何为零，解释为什么类光轨迹不能沿用此证明．
3. 改取 $S_2=\int F\,\mathrm d\lambda$，其中 $F=g_{\mu\nu}\dot x^\mu\dot x^\nu/2$．允许一般光滑固定端点变分，证明可得仿射参数的测地线方程．如何从解中选择类光测地线？若提前要求所有候选曲线均类光，会丢掉什么信息？

## 参考答案

类时曲线的 $L=c\,\mathrm d\tau/\mathrm d\lambda$ 可作除数．对速度项分部积分，端点变分为零；将度规导数对称化并升指标得到题设方程．选 $\lambda=\tau$ 后 $L=c$，右端为零．类光情形 $L$ 恒为零，根式推导失效．二次作用量的速度偏导不含分母，给出 $\nabla_{\dot x}\dot x=0$．取非零零范数初切矢，度规相容性保证范数沿解保持为零．

## 完整解析

固定参数取变分，$\delta\dot x^\mu=\mathrm d(\delta x^\mu)/\mathrm d\lambda$．利用度规对称性合并两项速度变分，得到

$$
\delta S_1=-\int\left(
\dfrac{\partial_\nu g_{\alpha\beta}\dot x^\alpha\dot x^\beta}{2L}\delta x^\nu+
\dfrac{g_{\nu\mu}\dot x^\mu}{L}\delta\dot x^\nu\right)\mathrm d\lambda .
$$

把第二项的导数移到系数上．因为两端 $\delta x^\nu=0$，边界项消失．令任意内点变分的系数为零，再乘 $L$，有

$$
\dfrac{\mathrm d}{\mathrm d\lambda}(g_{\nu\mu}\dot x^\mu)
-\dfrac12\partial_\nu g_{\alpha\beta}\dot x^\alpha\dot x^\beta
=\dfrac{\dot L}{L}g_{\nu\mu}\dot x^\mu .
$$

全导数给出 $g_{\nu\mu}\ddot x^\mu+\partial_\alpha g_{\nu\beta}\dot x^\alpha\dot x^\beta$．后项只取系数关于 $\alpha,\beta$ 的对称部分．用逆度规升指标后，速度二次项的系数为

$$
\Gamma^\rho{}_{\alpha\beta}
=\dfrac12 g^{\rho\nu}
(\partial_\alpha g_{\nu\beta}+\partial_\beta g_{\nu\alpha}-\partial_\nu g_{\alpha\beta}),
$$

即得题设方程．在驻值路径上改取固有时或它的正斜率仿射变换，$L$ 为非零常数，沿切向的附加项消失．不能在变分前把被积式固定为常数．

类光轨迹的固有时不增长．代入上述平直时空反例，根式方程右侧是 $0/0$．改对 $S_2$ 直接取变分，得到

$$
\dfrac{\mathrm d}{\mathrm d\lambda}(g_{\nu\mu}\dot x^\mu)
-\dfrac12\partial_\nu g_{\alpha\beta}\dot x^\alpha\dot x^\beta=0.
$$

同样展开、对称化、升指标，即得 $\nabla_{\dot x}\dot x=0$．二次作用量对一般重新参数化不保持不变，方程确定了仿射参数类．若初始切向量非零且满足 $F=0$，则

$$
\dfrac{\mathrm dF}{\mathrm d\lambda}=g(\dot x,\nabla_{\dot x}\dot x)=0,
$$

从而沿解始终为类光．固定两端时还需解能连接所给事件，任意事件对并不一定允许类光解．若把所有试探曲线都限制为类光，$S_2$ 恒为零，无法从驻值条件筛选轨迹．

## 提示与评价

- 提示一　先按号差确定根号内的符号，写出允许除以 $L$ 的条件．
- 提示二　分部积分时保留 $1/L$ 的导数，比较两个作用量的速度偏导．
- 提示三　用平直时空的直线检验根式，再检查二次形式沿测地线的导数．

| 原档位 | 自评依据 |
| --- | --- |
| incomplete，0 | 只写最终方程，或仍把零范数代入含分母的公式． |
| partial，0.5 | 已正确处理类时变分并辨明类光除零，但未完成二次变分或范数守恒论证． |
| complete，1 | 根式条件、边界项、联络对称化、仿射参数、类光反例与二次作用量的初值筛选均有依据． |

**正确反馈**　已区分参数选取和曲线类型，并用范数守恒检验了类光解．再试把仿射参数作非线性重标，观察哪一项重新出现．

**待改进反馈**　先检查第一次出现 $1/L$ 的位置．若 $\dot L$ 和 $L$ 同时为零，改从二次作用量的速度偏导开始；若只得到仿射方程，还要补出初始零范数沿解保持的理由．

## 版本兼容

题号、关联页、题集位置和三个自评档位的 ID 保持不变．第 1 版的签署仅见于历史版本．当前解析已在类光推导前直接写出平直时空反例，旧版作答如需回查，仍可使用正文的勘误锚点．
