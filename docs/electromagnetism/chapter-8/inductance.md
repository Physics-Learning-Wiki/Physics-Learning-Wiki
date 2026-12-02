---
title: 自感与互感
page_id: electromagnetism.induction.chapter-8.inductance
status: draft
author: Physics Learning Wiki Team
description: 从各匝的磁通量得到自感与互感，推导线圈的感应电动势和电感端电压，并计算同轴长螺线管的耦合．
prerequisites:
  - derivative
learning_objectives:
  - id: electromagnetism.induction.inductor-voltage
    title: 求自感电动势及被动符号约定下的端电压
    anchor: inductor-voltage
  - id: electromagnetism.induction.mutual-voltage
    title: 根据回路正向确定互感系数及感应电动势的符号
    anchor: mutual-voltage
---

## 自感与自感电动势

线圈中流过电流时，它产生的磁场也穿过自身的每一匝．沿线圈的正向定义电流 $I$，各匝法向照旧按右手定则选取．这些磁通量的有向总和是线圈的自感磁链 $\lambda_{\mathrm{自}}$．当线圈形状、位置固定，周围介质的磁响应线性，且电流变化足够缓慢，可以用该时刻的电流求磁场时，$\lambda_{\mathrm{自}}$ 与 $I$ 成正比．比例系数 $L$ 称为**自感系数**，通常简称自感或电感．[^self]

$$
\lambda_{\mathrm{自}}=LI,
\qquad
\mathcal E_{\mathrm{自}}=-\dfrac{\mathrm d\lambda_{\mathrm{自}}}{\mathrm dt}
=-L\dfrac{\mathrm d I}{\mathrm dt}.
$$

电感的单位是亨利，$1\,\mathrm H=1\,\mathrm{Wb/A}=1\,\mathrm{V\cdot s/A}$．例如，正向电流增大时，自感电动势沿负向，从而减小驱动电流的总电动势．电流保持恒定后，磁链的变化率为零，所以自感电动势也为零．

线圈与周围介质的位置和形状固定时，$L$ 是常量，可以移到时间导数外．如果移动磁芯使线圈的自感变为 $L(t)$，且可用线性准静态关系 $\lambda_{\mathrm{自}}=L(t)I(t)$，则应保留 $-\mathrm d(LI)/\mathrm dt=-L\,\mathrm dI/\mathrm dt-I\,\mathrm dL/\mathrm dt$．即使稳住电流，改变磁芯位置也会产生电动势．

## 长螺线管的电感

一个真空中的均匀密绕长螺线管有 $N$ 匝，长度为 $\ell$，截面积为 $A$．忽略两端附近的场变化及漏磁，管内轴向场为 $\mu_0 NI/\ell$．线圈各匝的法向与正向电流产生的轴向磁场同向，所以一匝磁通量为 $BA$．把 $N$ 匝的磁通量相加，再除以产生磁场的电流，得到

$$
L=\dfrac{NBA}{I}=\dfrac{\mu_0 N^2 A}{\ell}.
$$

一个 $N$ 来自匝数越密、同一电流产生的磁场越强．求磁链时又要把各匝的磁通量相加，因此再乘一个 $N$．例如，$N=400$、$A=6.0\,\mathrm{cm^2}$、$\ell=0.20\,\mathrm m$ 的长螺线管，$L\approx 6.0\times10^{-4}\,\mathrm H$．若 $\mathrm dI/\mathrm dt=+20\,\mathrm{A/s}$，沿正向计算的自感电动势约为 $-12\,\mathrm{mV}$．[^self]

<span id="mutual-voltage"></span>

## 互感与方向

有两只固定线圈时，分别沿各自的回路正向定义 $I_1$ 和 $I_2$．电流 $I_1$ 的磁场穿过线圈 2 各匝时，对应的磁链记为 $\lambda_{2\leftarrow 1}$．在线性准静态条件下，定义 $M_{21}$ 为该磁链与 $I_1$ 的比例系数，称为**互感系数**．同样可以定义 $M_{12}$．[^mutual]

$$
\lambda_{2\leftarrow1}=M_{21}I_1,
\qquad
\mathcal E_{2\leftarrow1}=-M_{21}\dfrac{\mathrm dI_1}{\mathrm dt}.
$$

下标的第一个数字指出在哪只线圈中计算磁链，第二个数字指出哪只线圈的电流产生该磁链．若线圈 1 的正电流在穿过线圈 2 的各匝上给出正的总磁通量，则 $M_{21}>0$．把线圈 2 的参考正向和法向同时反转时，计算出的互感系数与电动势都变号．真空中几何位置固定的两只线圈，在准静态条件下有 $M_{12}=M_{21}=M$．[磁场能与机械功](./magnetic-energy.md#互感与总磁场能)会用储能说明这条关系．

例如，两只同轴长螺线管的绕组长度同为 $\ell$，匝数为 $N_1$ 和 $N_2$，截面积满足 $A_1<A_2$．设两只线圈的正向电流都产生沿相同轴向的磁场．线圈 1 通电时，磁场集中在线圈 1 的截面内，因此穿过线圈 2 每匝的磁通量约为 $(\mu_0N_1I_1/\ell)A_1$．把这份磁通量乘以 $N_2$，即可得到

$$
M_{21}\approx\dfrac{\mu_0 N_1 N_2 A_1}{\ell}.
$$

用线圈 2 通电也能核对这个结果．它的磁场覆盖了线圈 1 的整个截面，穿过线圈 1 每匝的有场面积仍是 $A_1$．若线圈 2 开路，线圈 1 电流的变化可以产生感应电动势，但线圈 2 没有持续绕行的电流．

<span id="inductor-voltage"></span>

## 电感元件的端电压

在集总电路模型中，若把参考电流流入的端子标为电压参考正端，从正端到负端的端电压便采用**被动符号约定**．对固定的理想自感元件，外电路必须沿电流正向提供电压来平衡自感电动势，因此 $u_L=-\mathcal E_{\mathrm{自}}$．

$$
u_L=L\dfrac{\mathrm d I}{\mathrm dt}.
$$

在电源电动势为 $\mathcal E_{\mathrm s}$ 的串联电阻–电感回路中，沿回路正向可写成 $\mathcal E_{\mathrm s}+\mathcal E_{\mathrm{自}}=RI$，也就是 $\mathcal E_{\mathrm s}=RI+u_L$．只要电感两端的电压有限，电流的变化率就有限，所以开关换接时电流会从切换前的值连续变化．

## 接续阅读

[磁场能与机械功](./magnetic-energy.md)会从 $u_L I$ 求磁场能，并说明电路断开电源后怎样维持一段时间的电流．回看各匝取向见[磁通量与电磁感应定律](./faraday-law.md#法拉第电磁感应定律)．

## 参考资料与注释

[^self]: OpenStax, *University Physics Volume 2*, [§14.2 Self-Inductance and Inductors](https://openstax.org/books/university-physics-volume-2/pages/14-2-self-inductance-and-inductors)．该节给出自感定义及长螺线管的电感．
[^mutual]: OpenStax, *University Physics Volume 2*, [§14.1 Mutual Inductance](https://openstax.org/books/university-physics-volume-2/pages/14-1-mutual-inductance)．该节给出固定线圈的互感关系，以及由另一线圈磁链求电动势的方法．
