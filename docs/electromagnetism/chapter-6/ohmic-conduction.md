---
title: 局域欧姆定律与电阻
page_id: electromagnetism.circuits.chapter-6.ohmic-conduction
status: draft
author: Physics Learning Wiki Team
description: 用漂移与碰撞解释电导率，从局域欧姆定律导出均匀和一维非均匀导体的电阻．
prerequisites:
  - current-density
  - electric-potential
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.ohmic-conduction.local-law
    title: 用漂移模型解释局域欧姆定律和电导率
    anchor: local-ohm-law
  - id: electromagnetism.circuits.chapter-6.ohmic-conduction.resistance
    title: 由电场积分计算均匀或一维变化材料的电阻
    anchor: resistance-integral
---

## 漂移速度与局域欧姆定律

电场使导体中的载流子加速．金属中的电子会散射，例如被晶格振动改变运动方向．在稳恒电场下，电场不断增加漂移速度的大小，散射不断使平均漂移减弱，于是二者可以维持一个恒定的平均漂移速度．结合 [电流密度的定义](./current-continuity.md#current-density)，就能得到电流密度与电场的关系．

<span id="local-ohm-law"></span>

在简单的特鲁德模型中，设载流子质量为 $m$、电荷为 $q$、数密度为 $n$．用一个时间常数 $\tau$ 表示散射消除平均漂移的快慢，平均速度满足

$$
m\dfrac{\mathrm d\boldsymbol v_{\mathrm d}}{\mathrm dt}
=q\boldsymbol E-\dfrac{m\boldsymbol v_{\mathrm d}}{\tau}
$$

达到稳恒之后令左侧为零，就得到 $\boldsymbol v_{\mathrm d}=q\tau\boldsymbol E/m$．用 $\boldsymbol J=nq\boldsymbol v_{\mathrm d}$ 得到

$$
\boldsymbol J=\sigma\boldsymbol E,
\qquad
\sigma=\dfrac{nq^2\tau}{m}
$$

因为 $q$ 在电场力和电流定义中各出现一次，$q^2$ 使两种符号的载流子都产生沿电场的电流密度．在弱场与固定温度下，如果材料的响应可以视为线性且各向同性，就可以用标量 $\sigma$ 表示电导率，这个关系称为**局域欧姆定律**．电导率在不同位置可以取不同的值，单位是 $\mathrm{S/m}$．电阻率 $\rho_{\mathrm R}=1/\sigma$ 的单位是 $\mathrm{\Omega\,m}$．没有下标的 $\rho$ 表示电荷体密度．

如果材料在测量范围内因发热而改变温度，$\sigma$ 就可能随电流改变．此时用小电流测得的电阻预测大电流，会错估同一电压下的电流．

## 从电场积分到电阻

<span id="resistance-integral"></span>

一段均匀直导体的长度为 $L$，恒定截面积为 $S$．设侧面绝缘、两端为等势电极，内部电流沿轴向且均匀．给电流选定从端面 $A$ 到端面 $B$ 的正方向，则电流为 $I=J_{\parallel}S$．沿轴线从 $A$ 积分到 $B$ 得到端电势差

$$
U_{AB}=\int_A^B\boldsymbol E\cdot\mathrm d\boldsymbol\ell
=\dfrac{IL}{\sigma S},
\qquad
R=\dfrac{L}{\sigma S}=\rho_{\mathrm R}\dfrac{L}{S}
$$

$R$ 是端口关系 $U_{AB}=RI$ 中的比例系数，单位是欧姆（$\mathrm\Omega=\mathrm{V/A}$）．例如把一根电阻丝拉得更长而保持截面积和电导率不变，电荷经过的导电材料就更长，电阻也会按长度增加．

在一维模型中，可以用 $S(x)$ 表示电流穿过的截面积，$\sigma(x)$ 表示该截面上的电导率．例如笔直导体的横截面处处相同，电导率只沿轴变化，而且侧面绝缘．又如截面积沿轴变化缓慢的细长导体，经一维近似后可以取 $J_x\approx I/S(x)$．稳恒电流 $I$ 通过每个截面，所以厚度 $\mathrm dx$ 的薄片产生的有符号电势降为 $I\,\mathrm dx/[\sigma(x)S(x)]$．对薄片的电势降求和，便得到

$$
R=\int_0^L\dfrac{\mathrm dx}{\sigma(x)S(x)}
$$

急剧收窄处的电流线会转向，截面平均值 $I/S$ 因而不足以算出局部电场和功率．这类地方需要求二维或三维电流分布．

### 两段材料的电势降

两段等长圆柱串接在一起，长度各为 $L/2$，截面积同为 $S$，侧面绝缘．设两段接触良好且没有额外的接触电阻，电导率分别为 $\sigma$ 和 $\sigma/3$．两段的电流密度相同，所以电导率较低的一段的场强为另一段的三倍，分到总电势降的 $3/4$．把薄片的积分分成两段，就得到总电阻

$$
R=\dfrac{L/2}{\sigma S}+\dfrac{L/2}{(\sigma/3)S}
=\dfrac{2L}{\sigma S}
$$

下一页将用 [稳恒传导方程与界面条件](./steady-conduction.md) 处理电流斜穿两种材料的情形．漂移模型和电阻率的定义可对照 [OpenStax §9.2 Model of Conduction in Metals](https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals) 和 [§9.3 Resistivity and Resistance](https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance)．
