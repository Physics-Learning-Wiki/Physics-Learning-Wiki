---
title: 磁场能与机械功
page_id: electromagnetism.induction.chapter-8.magnetic-energy
status: draft
author: Physics Learning Wiki Team
description: 从理想电感的功率推导磁场能与互感项，并核对电阻放热、滑动杆减速和磁芯受力时的能量收支．
prerequisites:
  - self-inductance
  - mutual-inductance
  - derivative
  - differential-equation
learning_objectives:
  - id: electromagnetism.induction.coupled-coil-energy
    title: 计算两只线圈的总磁场能及各电源的功
    anchor: coupled-coil-energy
  - id: electromagnetism.induction.rl-decay-energy
    title: 由电感储能的变化量求电阻的热量
    anchor: rl-decay-energy
  - id: electromagnetism.induction.sliding-rod-energy
    title: 核对滑动杆的动能、外力做功与焦耳热
    anchor: sliding-rod-energy
---

## 电感的储能与磁能密度

设一只理想线圈的几何形状固定，周围介质线性、无损，电流变化得足够缓慢，可以用准静态电感 $L$ 描述磁链．从 $I=0$ 开始通电，按[电感端电压的约定](./inductance.md#电感元件的端电压)，外电路给线圈的输入功率为 $u_L I=L I\,\mathrm dI/\mathrm dt$．这部分功率用来建立磁场，因此在电流从 $0$ 变到 $I$ 的过程中，储存的磁场能为[^energy]

$$
W_B=\int_0^I L I'\,\mathrm dI'=\dfrac12 LI^2 .
$$

真空中磁场的能量密度为 $u_B=B^2/(2\mu_0)$，单位是 $\mathrm{J/m^3}$．把它在整个有场区域积分，就得到磁场总能量 $W_B$．可以用长螺线管核对这条关系．设螺线管每单位长度的匝数为 $n$，截面积为 $A$，长度为 $\ell$，且忽略端部效应．把 $B=\mu_0 n I$ 和 $L=\mu_0 n^2 A\ell$ 代入电路的储能式，就得到

$$
W_B=\dfrac{(\mu_0 n I)^2}{2\mu_0}\,A\ell
=\dfrac{B^2}{2\mu_0}\,A\ell .
$$

这个近似中，磁场主要集中在线圈内部，内部磁场能就是磁能密度乘以体积 $A\ell$．在非均匀真空磁场中，应积分各点的磁能密度．[^energy]

<span id="coupled-coil-energy"></span>

## 互感与总磁场能

设真空中有两只固定的理想线圈，电流变化足够缓慢．用 $L_1$、$L_2$ 分别表示它们的自感．按被动符号约定，第 $k$ 只线圈的端电压为 $\mathrm d\lambda_k/\mathrm dt$，电流为 $I_k$ 时，输入的微元电能为 $I_k\,\mathrm d\lambda_k$．线圈固定且没有损耗，所以这两份微元电能的和就是 $\mathrm dW_B$．

先在 $I_2=0$ 时把线圈 1 的电流升到 $I_1$，输入能量 $\tfrac12L_1I_1^2$．保持 $I_1$ 不变并把线圈 2 电流升到 $I_2$ 时，线圈 2 的电源输入 $\tfrac12L_2I_2^2$，线圈 1 的电源也输入了 $M_{12}I_1I_2$，因为线圈 2 的电流改变了线圈 1 的磁链．交换接通的先后顺序，按同样的计算会得到交叉项 $M_{21}I_1I_2$．两种过程的最终磁场相同，储能相等，所以 $M_{12}=M_{21}=M$．

$$
W_B=\dfrac12 L_1I_1^2+MI_1I_2+\dfrac12 L_2I_2^2 .
$$

如果反转线圈 2 的参考正向，$M$ 与 $I_2$ 会一起变号，所以式中的交叉项保持原值．在真空中，把总场 $\boldsymbol B=\boldsymbol B_1+\boldsymbol B_2$ 的平方展开，交叉项对应的就是两份磁场的点积积分 $\mu_0^{-1}\int\boldsymbol B_1\cdot\boldsymbol B_2\,\mathrm dV$．

<span id="rl-decay-energy"></span>

## 磁场能向电阻释放

让固定电感 $L$ 与电阻 $R$ 构成闭合回路，断开给电感充磁的电源，同时让电流有过渡通路．断开前的电流为 $I_0$．有限端电压使电流在切换时连续，所以切换后的初始电流也是 $I_0$．电路方程和解为

$$
L\dfrac{\mathrm dI}{\mathrm dt}+RI=0,\qquad
I(t)=I_0\exp\left(-\dfrac{t}{\tau}\right),\qquad
\tau=\dfrac{L}{R}.
$$

这里 $\tau$ 是电流衰减到初值 $1/\mathrm e$ 所用的时间．把方程乘以 $I$，可得 $\mathrm dW_B/\mathrm dt=-I^2R$．因此电流完全衰减后，电阻放出的总热量就是初始磁场能 $\tfrac12 LI_0^2$．例如，$L=0.12\,\mathrm H$、$R=3.0\,\Omega$、$I_0=0.80\,\mathrm A$ 时，$\tau=0.040\,\mathrm s$，总热量约为 $0.038\,\mathrm J$．[^rl]

<span id="sliding-rod-energy"></span>

## 滑动杆的动能与磁场能

在[匀速滑动杆](./motional-emf.md#匀速滑动杆)的模型中，沿逆时针仍取电流的参考正向．设外磁场恒为 $B_0\hat{\boldsymbol z}$，杆沿 $x$ 方向的带符号速度为 $v$．由前面的洛伦兹力积分得到 $\mathcal E_{\mathrm{动}}=-B_0\ell v$．沿杆正向的参考电流指向上端，所以杆所受的磁力分量为 $F_{B,x}=I\ell B_0$．磁力对杆的机械功率 $F_{B,x}v$ 因此等于 $-I\mathcal E_{\mathrm{动}}$．

若保留回路的自感，并在关注的滑动范围内把 $L$ 近似当成常量，回路方程为 $\mathcal E_{\mathrm{动}}=RI+L\,\mathrm dI/\mathrm dt$．将它乘以 $I$，再用动能定理 $\mathrm dK/\mathrm dt=P_{\mathrm{外}}+F_{B,x}v$，便得到

$$
P_{\mathrm{外}}=\dfrac{\mathrm dK}{\mathrm dt}
+I^2R+\dfrac{\mathrm d}{\mathrm dt}\left(\dfrac12 LI^2\right).
$$

式中 $K$ 为杆的动能，忽略摩擦及其他机械做功．如果撤掉拉力，杆和回路剩余的动能与磁场能之和会按 $I^2R$ 的速率下降．忽略自感并让杆匀速时，右端只剩焦耳热功率，正好回到[滑动杆的功率检验](./motional-emf.md#受力和功率检验)．

## 自感随位置改变时的机械功

设一只线圈有可移动的磁芯，位置以 $x$ 表示，且磁链可写成 $\lambda=L(x)I$．假设系统准静态、介质线性并忽略损耗．外电路输入的功率 $I\,\mathrm d\lambda/\mathrm dt$ 等于磁场能的增长率加上磁力对磁芯做功的功率．由于每个固定位置的储能为 $\tfrac12L(x)I^2$，扣除储能的增长率便得到

$$
F_x\dot x
=I\dfrac{\mathrm d(LI)}{\mathrm dt}
-\dfrac{\mathrm d}{\mathrm dt}\left(\dfrac12 LI^2\right)
=\dfrac12 I^2\dfrac{\mathrm dL}{\mathrm dx}\dot x .
$$

因此 $F_x=\tfrac12 I^2\,\mathrm dL/\mathrm dx$，磁芯所受的力指向自感增大的方向．当电流恒定、磁芯向自感增大的方向移动时，电源输入的电能一半用于增加磁场能，一半成为磁力做的机械功．例如，若磁芯以恒速插入使 $L$ 增加 $4.0\,\mathrm{mH}$，而电流保持在 $2.0\,\mathrm A$，电源输入 $16\,\mathrm{mJ}$，磁场能增加 $8.0\,\mathrm{mJ}$，磁力对磁芯做功 $8.0\,\mathrm{mJ}$．

## 接续阅读

[第 8 章练习与自测](./exercises.md)包含滑动杆、电感放电以及分辨感生项和动生项的练习．交流情况下的电感端电压见[交流电路](../ac-circuit.md)．

## 参考资料与注释

[^energy]: OpenStax, *University Physics Volume 2*, [§14.3 Energy in a Magnetic Field](https://openstax.org/books/university-physics-volume-2/pages/14-3-energy-in-a-magnetic-field)．该节给出线圈的储能、真空磁能密度和长螺线管的核对方法．
[^rl]: MIT OpenCourseWare, 8.02, [第 11 章 Inductance](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/resources/chap11inductance/)．参看磁场能与电阻–电感回路两节．
