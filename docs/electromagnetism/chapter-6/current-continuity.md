---
title: 电流密度与连续性方程
page_id: electromagnetism.circuits.chapter-6.current-continuity
status: draft
author: Physics Learning Wiki Team
description: 从载流子的定向运动定义电流密度，用有向面积分计算电流，并导出电荷守恒的积分和微分形式．
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.current-continuity.signed-flux
    title: 从载流子的漂移速度和截面法向计算带符号的电流
    anchor: current-density
  - id: electromagnetism.circuits.chapter-6.current-continuity.local-conservation
    title: 由净电流求局部电荷变化和判断稳恒条件
    anchor: charge-continuity
---

## 电流密度和有向截面

同一根导线可以用不同形状的面截开．要判断电荷怎样穿过这些面，可以先描述载流子在每一点的平均运动方向，再计算它们对各个面的通量．

<span id="current-density"></span>

设某类载流子的数密度为 $n$，单个载流子的带符号电荷为 $q$，它们的平均漂移速度为 $\boldsymbol v_{\mathrm d}$．取一小块定向面积 $\mathrm dS$，单位法向为 $\boldsymbol n$．如果粒子沿正法向漂移，在短时间 $\mathrm dt$ 内越过该面的粒子就出自一段厚度为 $v_{\mathrm d}\mathrm dt$ 的薄层．把速度投影到法向，就能把这个计算用于斜向漂移．穿过小面的带符号粒子数为 $n(\boldsymbol v_{\mathrm d}\cdot\boldsymbol n)\,\mathrm dS\,\mathrm dt$．把粒子数乘以 $q$，再对各类载流子求和，就得到电流密度 $\boldsymbol J$ 和穿过定向曲面 $S$ 的电流 $I_S$．

$$
\boldsymbol J=\sum_i n_i q_i \boldsymbol v_{\mathrm d,i},
\qquad
I_S=\dfrac{\mathrm dQ_S}{\mathrm dt}
=\int_S\boldsymbol J\cdot\boldsymbol n\,\mathrm dS
$$

$Q_S$ 表示累计穿过该曲面的带符号电荷．沿正法向通过的正电荷和沿反法向通过的负电荷都对 $I_S$ 作正贡献．例如金属中电子的 $q$ 为负，所以电子产生的电流密度指向平均漂移速度的反方向．电流的单位是安培（$\mathrm A=\mathrm{C/s}$），电流密度的单位是 $\mathrm{A/m^2}$．

如果 $\boldsymbol J$ 在面上均匀、面是平面，且法向和 $\boldsymbol J$ 的夹角为 $\theta$，积分就给出 $I_S=JA\cos\theta$．例如 $J=40\,\mathrm{A/m^2}$ 的均匀电流穿过一块面积 $A=3.0\,\mathrm{cm^2}$ 的面，法向与电流密度成 $60^\circ$，则 $I_S=6.0\,\mathrm{mA}$．把法向翻转后，积分变为 $-6.0\,\mathrm{mA}$，测量的是同一股电荷流．

## 电荷连续性方程

<span id="charge-continuity"></span>

取一个固定区域 $\Omega$，其边界 $\partial\Omega$ 的法向一律朝外．设 $\rho$ 是同一类电荷的净体密度，$\boldsymbol J$ 是这些电荷的总电流密度．例如研究普通导体的传导时，可以一起计入所有自由电荷，静止的自由电荷对体密度有贡献．如果电流从边界净流出，区域内的电荷就会减少．所以

$$
\dfrac{\mathrm d}{\mathrm dt}\int_\Omega\rho\,\mathrm dV
=-\oint_{\partial\Omega}\boldsymbol J\cdot\boldsymbol n\,\mathrm dS
$$

区域固定时，左侧的时间导数可移入体积分．在场量光滑的区域，[散度定理](../chapter-2/field-equations.md) 把右侧的通量换成 $-\int_\Omega\nabla\cdot\boldsymbol J\,\mathrm dV$．两个体积分对任意小区域都相等，因此被积函数在每一点满足

$$
\dfrac{\partial\rho}{\partial t}+\nabla\cdot\boldsymbol J=0
$$

例如 $\nabla\cdot\boldsymbol J>0$ 的一点周围有净电流流出，因此该处的 $\rho$ 正在减小．

## 稳恒电流与截面电流

在稳恒传导中，电流密度和电荷分布都已达到不随时间改变的状态，此时 $\nabla\cdot\boldsymbol J=0$．这条方程允许电流穿过区域，只要求流进和流出的电荷速率相等．

取一段外壁绝缘的导线，两端各选一个截面，并以沿导线从截面 1 指向截面 2 的方向作为两个截面的正向．闭合面的外法向在截面 1 上朝向来处，所以向外的净电流为 $I_2-I_1$．绝缘外壁的通量为零，稳恒时便有 $I_2=I_1$．如果导线收窄，同样大的电流要通过更小的面积，于是截面平均法向电流密度 $I/A$ 会增大．

取一小段导线，左端流入 $1.1\,\mathrm{mA}$，右端流出 $0.8\,\mathrm{mA}$，侧壁同时流出 $0.1\,\mathrm{mA}$．求这段导线内净电荷的变化率．

??? note "核对结果"
    闭合面的外向通量是 $(0.8+0.1-1.1)\,\mathrm{mA}=-0.2\,\mathrm{mA}$．因此区域内的净电荷以 $0.2\,\mathrm{mC/s}$ 的速率增加．

下一页用 [局域欧姆定律](./ohmic-conduction.md) 把电流密度与导体内的电场联系起来．电流方向和漂移速度的定义可对照 [OpenStax §9.1 Electrical Current](https://openstax.org/books/university-physics-volume-2/pages/9-1-electrical-current)．
