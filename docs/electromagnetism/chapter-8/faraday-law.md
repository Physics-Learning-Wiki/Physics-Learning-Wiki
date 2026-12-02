---
title: 磁通量与电磁感应定律
page_id: electromagnetism.induction.chapter-8.faraday-law
status: draft
author: Physics Learning Wiki Team
description: 从回路正向和面法向定义有向磁通量，用法拉第定律和楞次定律求线圈的感应电动势及电流方向．
prerequisites:
  - magnetic-flux
  - electric-flux
  - derivative
learning_objectives:
  - id: electromagnetism.induction.oriented-flux
    title: 选取回路正向并计算有向磁通量
    anchor: oriented-flux
  - id: electromagnetism.induction.faraday-and-lenz
    title: 从磁链的变化率求电动势
    anchor: faraday-and-lenz
  - id: electromagnetism.induction.lenz-direction
    title: 根据磁通量的变化确定感应电流方向
    anchor: lenz-direction
---

<span id="oriented-flux"></span>

## 回路正向与磁通量

给定一条闭合回路 $C$，先在回路上选定绕行的正向，再给以 $C$ 为边界的曲面 $S$ 选定法向 $\hat{\boldsymbol n}$．两者按右手定则配对．面对法向指向的一面看过去，回路的正向就是逆时针．磁通量的定义与[电通量](concept:electric-flux)类似，只需把被积的场换成磁感应强度 $\boldsymbol B$．

$$
\Phi_B=\int_S\boldsymbol B\cdot\mathrm d\boldsymbol S,
\qquad \mathrm d\boldsymbol S=\hat{\boldsymbol n}\,\mathrm dA .
$$

点积给出磁场沿局部法向的分量，再乘以面积微元 $\mathrm dA$．平面面积为 $A$ 且磁场在该面积上均匀时，$\Phi_B=BA\cos\theta$，其中 $\theta$ 是磁场与法向的夹角．磁场与面平行时，$\theta=90^\circ$，所以即使磁场很强，穿过该面的磁通量也为零．磁通量的单位是韦伯，$1\,\mathrm{Wb}=1\,\mathrm T\cdot\mathrm{m^2}$．

![左图从法向一侧观察回路，回路正向为逆时针．右图从侧面观察曲面，磁场与法向成角 θ，沿法向的分量为 B cos θ](./images/oriented-flux.svg)

同一回路可以围成不同的曲面．把其中一张曲面的法向翻转，再把两张曲面拼成封闭曲面，它们的磁通量差就是穿过这个封闭曲面的净磁通量．磁场的高斯定律给出净值为零，所以两张曲面原来的磁通量相等．求积时可选磁场分布最容易写出的曲面．[^flux]

<span id="faraday-and-lenz"></span>

## 法拉第电磁感应定律

感应电动势 $\mathcal E$ 是沿回路计算的每单位正电荷的驱动力线积分，单位是伏特．这里的「驱动力」由电场以及导线运动引起的磁力项提供，具体形式见[感生电场](./induced-electric-field.md)和[动生电动势](./motional-emf.md)．对单匝闭合回路，法拉第电磁感应定律把这项积分写成有向磁通量的变化率．[^flux]

$$
\mathcal E=-\dfrac{\mathrm d\Phi_B}{\mathrm dt}.
$$

如果把回路正向反过来，面法向也要同时反转，所以 $\Phi_B$ 与 $\mathcal E$ 都变号．因此要把电动势的符号和回路正向放在一起，才能确定电荷受驱动的方向．感应电动势的单位也可从上式核对，$1\,\mathrm{Wb/s}=1\,\mathrm V$．

几匝线圈首尾相接时，沿绕组依次走过各匝，每匝的电动势都计入总和．各匝的正向由绕组走向确定，它们的有向磁通量之和 $\lambda$ 称为**磁链**．只有每匝所穿磁通量相同且取向一致时，才可用匝数 $N$ 乘以一匝的磁通量．

$$
\lambda=\sum_{k=1}^{N}\Phi_{B,k},
\qquad
\mathcal E=-\dfrac{\mathrm d\lambda}{\mathrm dt}.
$$

如果题目只给一段时间内的磁链变化量 $\Delta\lambda$，可以求该段时间内的平均电动势 $\overline{\mathcal E}=-\Delta\lambda/\Delta t$．磁链随时间线性变化时，这段时间内的瞬时电动势就等于平均值．

<span id="lenz-direction"></span>

## 楞次定律与电流方向

对于只有电阻且自感可忽略的闭合导线，带符号的电流为 $I=\mathcal E/R$，其中 $R$ 是回路总电阻．如果外磁通量沿所选法向增加，$\mathcal E$ 就为负，电流逆着正向流动．按右手定则，这股电流产生的磁通量为负，抵消了一部分外磁通量的增加．因此，用**楞次定律**判断方向时，比较的是感应电流的磁通量与外磁通量的**变化**．[^lenz]

例如，一个固定的 $80$ 匝线圈，每匝面积为 $5.0\times10^{-3}\,\mathrm{m^2}$，总电阻为 $2.0\,\Omega$．外磁场沿面法向，由 $0.70\,\mathrm T$ 在 $0.30\,\mathrm s$ 内均匀降到 $0.40\,\mathrm T$．回路中没有外接电源，并可忽略自感．从法向一侧观察，逆时针为正向．线圈的面积和取向固定，所以磁链只随外磁场的大小变化．

$$
\mathcal E=-NA\dfrac{\Delta B}{\Delta t}
=-(80)(5.0\times10^{-3}\,\mathrm{m^2})
  \dfrac{-0.30\,\mathrm T}{0.30\,\mathrm s}
=+0.40\,\mathrm V .
$$

电流为 $+0.20\,\mathrm A$，因此沿逆时针方向．这股电流在回路内产生沿法向的磁场，补偿正在减小的外磁通量．只凭外磁场的方向判断电流会在这一题中得出相反的结果，因为电流产生的磁场与正在减弱的外磁场同向．

## 接续阅读

[感生电场与固定回路](./induced-electric-field.md)会把电动势写成电场的环流，并解释磁场局限在一小片区域时，为什么区域外也可能有感生电场．章入口见[电磁感应与电感](../induction.md)．

## 参考资料与注释

[^flux]: OpenStax, *University Physics Volume 2*, [§13.1 Faraday’s Law](https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law)．该节给出磁通量、积分曲面的选取及多匝线圈的法拉第定律．
[^lenz]: OpenStax, *University Physics Volume 2*, [§13.2 Lenz's Law](https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law)．该节解释负号及外磁通量变化与感应电流方向的关系．
