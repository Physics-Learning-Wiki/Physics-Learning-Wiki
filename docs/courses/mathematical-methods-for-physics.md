---
title: 数学物理方法课程路线
status: review
author: Physics Learning Wiki Team
description: 从复积分、积分变换学到边值问题，用热杆、球面电势和圆膜练习选择方法与核验解．
page_id: courses.mathematical-methods-for-physics
---

一根均匀细杆的两端接上恒温热源，经过一段时间，杆上各点的温度是多少？要回答这个问题，先得写出热量怎样传递，还要知道两端各自的温度和整根杆的初温．本路线从微积分和线性代数出发，逐步学会把这类条件写进解里．已经学过复分析的读者可以从「积分变换」开始；正在解球体或圆盘问题的读者可以直接查「边界与模态」．

<span id="核心思维跃迁与认知体系"></span>
<span id="1-实数与复数的微积分三部曲对照"></span>
<span id="3-数学物理方法知识架构图"></span>

## 复函数与围道

先用[复数与几何表示](../math/complex-analysis/complex-numbers.md)把复数写成模与辐角，再读[解析函数](../math/complex-analysis/analytic-functions.md)．在复平面上，差商的极限必须沿任意路径相同．试着给出一个例子，说明只沿坐标轴检查会漏掉什么．

[柯西积分公式](../math/complex-analysis/contour-integrals.md)把闭曲线内部的函数值写成边界积分．当内部出现孤立奇点时，先在[泰勒与洛朗展开](../math/complex-analysis/series-expansion.md)中找出收敛圆环，再用[留数定理](../math/complex-analysis/residue-calculus.md)计算积分．

### 留数计算的训练顺序

用[留数方法表](../math/complex-analysis/residue-methods.md)判断某点是可去奇点、极点还是本性奇点．在[专项练习](../math/complex-analysis/residue-exercises/index.md)练熟一种计算之后，做[综合阅读卷](../math/complex-analysis/residue-exercises/comprehensive.md)，独立写出选法理由．算积分时在草稿上先画围道，标出内部奇点和绕行方向．

如果被积函数含有复对数或分数次幂，同一个点的函数值可能随选支而变．读[解析延拓、分支与割线](../math/complex-analysis/analytic-continuation-and-branches.md)，再试着在[锁孔围道](../math/complex-analysis/analytic-continuation-and-branches.md#branch-cut-integral)的两岸分别写出函数值．[伽马与贝塔函数](../math/special-functions/gamma-beta.md)展示了另一种延拓方法：递推关系把原先只在一个半平面里收敛的积分推广到更大的区域．

<span id="课程大纲与-wiki-核心知识库精准映射"></span>

## 积分变换

| 给定的问题 | 阅读与练习 | 核对结果的方法 |
| --- | --- | --- |
| 已知有限区间的初始温度，求各个振动或扩散模态的系数 | [傅里叶级数](../math/transforms/fourier-series.md) | 将原函数乘以一个基函数再积分，检查正交性消去了哪些项． |
| 在无界空间追踪一个局域脉冲 | [傅里叶变换](../math/transforms/fourier-transform.md) | 记下正变换的指数符号与归一化因子，再对一个高斯函数做正、逆变换． |
| 求系统受到短促冲击后的响应 | [狄拉克 δ 函数](../math/transforms/delta-function.md)和[因果响应](../math/transforms/laplace-transform.md#causal-green-function) | 对跨越冲击时刻的小区间积分，检查响应或其导数的跳跃． |
| 已知电容初始电荷和回路初始电流，求放电曲线 | [拉普拉斯反演](../math/transforms/laplace-transform.md#laplace-inversion)和[RLC 回路](../math/transforms/laplace-transform.md#rlc-transient) | 将时域解代回初值．若有电阻耗散，再检查长时间后电荷是否衰减． |

<span id="学习建议与常见思维误区"></span>
<span id="2-数理方法核心思维跨越"></span>
<span id="2-怎样理解分离变量的物理本质"></span>

## 边界与模态

从[经典物理偏微分方程](../math/differential-equations/pde-intro.md)辨认方程需要哪些初值和边界条件．初学[分离变量法](../math/differential-equations/separation-of-variables.md)时，先求一根两端固定的弦允许哪些驻波，再用初始位移和速度求出每个驻波的振幅．换成[端温随时间改变的热杆](../math/differential-equations/separation-of-variables.md#heat-boundary-lifting)，第一步是减去一个满足端温条件的函数，然后把剩余的温度展开为正弦级数．

<span id="1-为什么说-sturmliouville-理论是数理方法的总纲"></span>

### 换成球或圆柱后怎样投影

静电势给在球面上时，用[勒让德多项式展开轴对称的边界数据](../math/special-functions/legendre.md#sphere-boundary-expansion)．对方位角也有变化的边界，改用[球谐函数](../math/special-functions/spherical-harmonics.md)．记号容易混淆时，回到[曲线坐标](../math/vector-analysis/curvilinear-coordinates.md)，先分清点到球心和点到圆柱轴的距离．

圆膜边缘固定时，径向解必须在边缘取零．读[贝塞尔函数](../math/special-functions/bessel.md)时，可以先比较三种阶数的曲线，再用零点预测哪些频率能出现．[幂级数解法](../math/differential-equations/series-solution.md)解释了曲线在轴附近的形状．要确定给定形状激发了多少个模态，再做[圆盘上的带权投影](../math/special-functions/bessel.md#fourier-bessel-projection)．

[Sturm–Liouville 理论](../math/eigenfunction-methods/sturm-liouville.md)把这些投影写在同一套方程里．例如，记柱半径为 $r$ ，角向阶数为 $m$ ，径向波数为 $k$ ，圆膜的径向方程可整理为

$$
-\dfrac{\mathrm d}{\mathrm dr}\!\left(r\dfrac{\mathrm dR}{\mathrm dr}\right)
+\dfrac{m^2}{r}R=k^2rR
$$

因此在算子 $-(pR')'+qR$ 的约定下， $p=r$ ， $q=m^2/r$ ，权函数是 $w=r$ ．这一权重也可以从圆盘面积元中的径向因子读出来．进一步学习量子力学时，可用同样的投影思路理解[谐振子的厄米多项式](../math/special-functions/hermite.md)和[氢原子径向解中的拉盖尔多项式](../math/special-functions/laguerre.md)．

<span id="3-格林函数的物理图景从点源到连续源"></span>

### 给定的是分布源时

设杆上每一小段都在发热，两端温度保持不变．从[格林函数](../math/eigenfunction-methods/greens-function.md)求一个集中热源造成的温升，再按各处发热强度加权积分，就能得到整根杆的稳态温度．检查时先固定热源位置，分别检查两端边界和热源处的导数跳跃．

## 整卷自测

在[中山大学数学物理方法期末真题集](sysu-mathematical-methods-exams.md)按学年选卷．做完一道边值题后，把边界、展开系数和最终解分别代回检查．如果卡在其中一步，可由选卷页的「做完后回学」返回相应例题．
