---
title: 焦耳热与电功率
page_id: electromagnetism.circuits.chapter-6.joule-heating
status: draft
author: Physics Learning Wiki Team
description: 从电场对载流子做功导出焦耳热功率密度，用连续性方程把体积分化为端口功率．
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.joule-heating.local-power
    title: 由局部电场求焦耳热功率并与端口功率互相核对
    anchor: joule-heating
---

## 单位体积的发热功率

知道导体两端的电压和电流，就可以算出整段导体消耗的电功率．要找到哪一部分先升温，可以先算各处的发热功率，再结合材料的热容和散热条件．

<span id="joule-heating"></span>

第 $i$ 类载流子在电场中受到的力为 $q_i\boldsymbol E$．电场对一个载流子做功的平均速率为 $q_i\boldsymbol E\cdot\boldsymbol v_{\mathrm d,i}$，乘上数密度再对各类载流子求和，便得到单位体积内电场做功的速率

$$
p=\sum_i n_iq_i\boldsymbol E\cdot\boldsymbol v_{\mathrm d,i}
=\boldsymbol J\cdot\boldsymbol E
$$

在普通的稳恒欧姆电阻中，载流子的平均能量不随时间增加，它们从电场得到的能量经散射转化为材料的热运动能．所以 $p$ 就是焦耳热功率密度，单位为 $\mathrm{W/m^3}$．对有限正电导率的各向同性材料，结合 [局域欧姆定律](./ohmic-conduction.md#local-ohm-law) 可得

$$
p=\sigma|\boldsymbol E|^2=\dfrac{|\boldsymbol J|^2}{\sigma}\geq 0
$$

例如一段细长电阻丝中有一处平缓的收窄，材料与温度保持相同．由于截面电流仍为 $I$，一维模型给出 $p\approx I^2/(\sigma A^2)$．截面积缩到原来的一半时，单位体积的发热功率约变为四倍．收窄处每单位长度的体积也同时减半，所以每单位长度的发热功率约变为两倍．

## 用端口功率核对发热总量

设欧姆材料占据体积 $\Omega$，只有等势电极 $A$、$B$ 可以通过电流．规定 $I$ 从电极 $A$ 流入材料，电极电势分别为 $\varphi_A$、$\varphi_B$．因为稳恒时 $\nabla\cdot\boldsymbol J=0$，乘积的散度满足

$$
\boldsymbol J\cdot\boldsymbol E
=-\boldsymbol J\cdot\nabla\varphi
=-\nabla\cdot(\varphi\boldsymbol J)
$$

对体积积分后，可用散度定理把发热总功率写成边界通量．在 $A$ 上，电流朝向材料内部，因此 $\boldsymbol J$ 的外向通量为 $-I$．在 $B$ 上，外向通量为 $+I$．其余边界的法向电流为零，所以

$$
P=\int_\Omega p\,\mathrm dV
=-\oint_{\partial\Omega}\varphi\boldsymbol J\cdot\boldsymbol n\,\mathrm dS
=(\varphi_A-\varphi_B)I=U_{AB}I
$$

这个推导适用于电流密度不均匀的两端口欧姆材料．如果其端口电阻为 $R$，便有 $P=I^2R=U_{AB}^2/R$．在保持电流和电阻不变的时段 $\Delta t$ 内，焦耳热为 $Q_{\mathrm J}=I^2R\Delta t$．

下一页会用体积分和端口功率分别计算 [同轴电缆的漏电发热](./coaxial-leakage.md)．焦耳热和端口功率的基本关系可对照 [OpenStax §9.5 Electrical Energy and Power](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power)．
