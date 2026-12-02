---
title: 勒让德多项式与轴对称边值
status: review
author: Physics Learning Wiki Team
description: 从球坐标的角向方程得到勒让德多项式，用正交投影计算半球电势的展开系数，并区分球内与球外的径向解．
page_id: math.special-functions.legendre
learning_objectives:
  - id: math.special-functions.legendre.sphere-boundary-expansion
    title: 用勒让德投影求轴对称球面边值问题
    anchor: sphere-boundary-expansion
assessments:
  - set: math.mathematical-methods.practice-sphere
    placement: footer
---

<span id="勒让德多项式与轴对称边值"></span><span id="物理问题引入当拉普拉斯方程遇到球对称几何"></span>

## 球面上的角向方程

假设一个球壳的北半球和南半球分别保持在电势 $V_*$ 和 $-V_*$，球内没有电荷，电势取有界解．虽然边界是球面，电势却会随纬度变化．绕 $z$ 轴转动不改变边界值，球内的解也保持不变，因为给定球面电势时球内解唯一．因此只需用到球坐标的径向距离 $\rho$ 和极角 $\theta$．极角从正 $z$ 轴量起，绕轴的方位角记作 $\phi$．

在[球坐标的拉普拉斯算子](../vector-analysis/curvilinear-coordinates.md#球坐标系-spherical-coordinates)中去掉 $\phi$ 导数，再令 $V=R(\rho)y(x)$、$x=\cos\theta$，就能把方程拆成只含 $\rho$ 和只含 $x$ 的两部分．把分离常数记作 $\lambda$，两部分满足

$$
\begin{aligned}
\dfrac{\mathrm{d}}{\mathrm{d}\rho}\left(\rho^2\dfrac{\mathrm{d}R}{\mathrm{d}\rho}\right)-\lambda R &=0,\\
-\dfrac{\mathrm{d}}{\mathrm{d}x}\left[(1-x^2)\dfrac{\mathrm{d}y}{\mathrm{d}x}\right]&=\lambda y.
\end{aligned}
$$

变量 $x$ 从 $-1$ 到 $1$ 覆盖整个球面，两个端点分别是南极和北极．球面上的光滑轴对称解在两极有界，且 $(1-x^2)y'(x)$ 趋于零．这个条件也可以从 $\sin\theta\,\mathrm{d}y/\mathrm{d}\theta=-(1-x^2)y'(x)$ 看出．

<span id="1-物理边界截断与勒让德多项式"></span>

## 勒让德多项式与两极正则性

将 $y(x)=\sum_{j=0}^{\infty}a_jx^j$ 代入角向方程，同次幂的系数给出

$$
a_{j+2}=\dfrac{j(j+1)-\lambda}{(j+1)(j+2)}a_j.
$$

系数每次跨两阶，所以偶次项和奇次项可以分别求解．当 $\lambda=\ell(\ell+1)$ 且 $\ell$ 为非负整数时，与 $\ell$ 同奇偶性的级数会在 $x^\ell$ 处截断．把这个多项式归一化为 $P_\ell(1)=1$，就得到**勒让德多项式** $P_\ell(x)$．

<span id="11-罗德里格斯公式-rodrigues-formula"></span><span id="11-罗德里格斯公式rodrigues-formula"></span>

### 罗德里格斯公式

罗德里格斯公式直接给出上述归一化后的多项式

$$
P_\ell(x)=\dfrac{1}{2^\ell\ell!}\dfrac{\mathrm{d}^\ell}{\mathrm{d}x^\ell}(x^2-1)^\ell.
$$

前三个多项式是 $P_0(x)=1$、$P_1(x)=x$ 和 $P_2(x)=(3x^2-1)/2$，下一阶为 $P_3(x)=(5x^3-3x)/2$．从公式也能看出奇偶性 $P_\ell(-x)=(-1)^\ell P_\ell(x)$，所以 $P_\ell(-1)=(-1)^\ell$．

两极的正则条件也保证了这些特征值已经涵盖全部可用的角向解．把角向方程和 $P_\ell$ 的方程交叉相乘后相减，再对 $x$ 积分，边界项含有因子 $1-x^2$，会在两极消失．于是

$$
[\lambda-\ell(\ell+1)]\int_{-1}^{1}y(x)P_\ell(x)\,\mathrm{d}x=0.
$$

如果 $\lambda$ 与所有 $\ell(\ell+1)$ 都不同，$y$ 就和每个 $P_\ell$ 都正交．每个次数恰有一个勒让德多项式，任意有限次多项式都可由它们线性组合得到，而多项式可以任意精确地逼近连续的 $y$．这会迫使 $y=0$，所以非零的正则角向解只能取上述特征值．

<span id="2-正交性与广义傅里叶展开"></span>

## 球面数据的正交投影

单位球面上固定极角的一圈贡献面积 $2\pi\sin\theta\,\mathrm{d}\theta$．换成 $x=\cos\theta$ 后，$\mathrm{d}x=-\sin\theta\,\mathrm{d}\theta$，因此勒让德投影在区间 $[-1,1]$ 上使用权函数 $1$．不同阶正交，平方范数为 $2/(2\ell+1)$．对平方可积的边界数据 $f(x)$，有

$$
f(x)=\sum_{\ell=0}^{\infty}c_\ell P_\ell(x),
\qquad
c_\ell=\dfrac{2\ell+1}{2}\int_{-1}^{1}f(x)P_\ell(x)\,\mathrm{d}x.
$$

这个展开在平方积分意义下成立．分段光滑的边界数据在区间内部的连续点上也能由级数逐点恢复．

<span id="sphere-boundary-expansion"></span>

### 两半球电势的投影

设球壳半径为 $a$，球内无电荷，球面的给定电势为 $f(x)=V_*\operatorname{sgn}(x)$．因为反射到另一半球会使电势变号，$f$ 是奇函数，偶数阶投影为零．奇数阶可以把南北两段积分合在一起

$$
c_\ell=V_*(2\ell+1)\int_0^1 P_\ell(x)\,\mathrm{d}x
      =V_*\bigl[P_{\ell-1}(0)-P_{\ell+1}(0)\bigr],
\qquad
\ell=1,3,5,\ldots .
$$

最后一步用到了 $(2\ell+1)P_\ell=P_{\ell+1}'-P_{\ell-1}'$，且两个多项式在 $x=1$ 都等于 $1$．例如，把 $P_1=x$ 和 $P_3=(5x^3-3x)/2$ 分别代入积分，就得到 $c_1=3V_*/2$ 和 $c_3=-7V_*/8$．

在径向方程中代入 $\lambda=\ell(\ell+1)$，两个幂函数解为 $\rho^\ell$ 和 $\rho^{-\ell-1}$．球内解需要经过无源的球心，所以只保留 $\rho^\ell$．把它除以 $a^\ell$，每一项的径向因子在 $\rho=a$ 都等于 $1$，边界上的系数便可原样使用

$$
V(\rho,\theta)=\sum_{\ell=1,3,5,\ldots} c_\ell
        \left(\dfrac{\rho}{a}\right)^\ell P_\ell(\cos\theta),
\qquad 0\le \rho<a.
$$

赤道两侧的边界电势在理想模型中有跳变．球内赤道上的电势处处为零，因为每个奇数阶的 $P_\ell(0)$ 都为零．靠近球心时，高阶项随 $\rho/a$ 的高次幂衰减，所以最低阶主要给出沿 $z$ 方向变化的电势 $3V_*\rho\cos\theta/(2a)$．

如果改求球外无源区，并指定无穷远电势为零，可以将同一边界投影的径向因子换成 $(a/\rho)^{\ell+1}$．这个因子在球面取 $1$ 并随距离衰减．

把球面电势改成 $V_*\cos^2\theta$ 后，球内解只含哪两阶？球心的电势是多少？

??? note "核对球心电势"
    由 $x^2=(1+2P_2(x))/3$ 可知，球面只含 $\ell=0$ 和 $\ell=2$ 两阶．球内电势为 $V_*[1+2(\rho/a)^2P_2(\cos\theta)]/3$．到球心时只剩常数项 $V_*/3$．

<span id="3-母函数与静电多极展开"></span><span id="3-生成函数母函数与静电多极展开"></span>

## 生成函数与静电多极展开

设源点在正 $z$ 轴上，距原点 $d>0$．场点距原点 $\rho$，极角为 $\theta$．库仑势中的距离倒数可以写成

$$
\dfrac{1}{|\boldsymbol{r}-\boldsymbol{r}'|}
=\dfrac{1}{\sqrt{\rho^2+d^2-2\rho d\cos\theta}}
=\dfrac{1}{\rho_>}\dfrac{1}{\sqrt{1-2t\cos\theta+t^2}},
\qquad
t=\dfrac{\rho_<}{\rho_>}.
$$

这里 $\rho_<=\min(\rho,d)$，$\rho_>=\max(\rho,d)$．当 $\rho\ne d$ 时，$t<1$，根号倒数可以按 $t$ 展开．这个幂级数的系数正是 $P_\ell(x)$，所以称它为勒让德多项式的**生成函数**

$$
\dfrac{1}{\sqrt{1-2xt+t^2}}=\sum_{\ell=0}^{\infty}P_\ell(x)t^\ell,
\qquad |t|<1.
$$

代入 $x=\cos\theta$ 就得到

$$
\dfrac{1}{|\boldsymbol{r}-\boldsymbol{r}'|}
=\sum_{\ell=0}^{\infty}\dfrac{\rho_<^\ell}{\rho_>^{\ell+1}}P_\ell(\cos\theta).
$$

在 $\rho>d$ 的区域，头三项是 $1/\rho$、$d\cos\theta/\rho^2$ 和 $d^2P_2(\cos\theta)/\rho^3$，依次称为单极、偶极和四极项．每升一阶就多一个小因子 $d/\rho$，因此在远处只需较少几项就能近似原来的点电荷势．

<span id="4-连带勒让德多项式-p_lmx"></span><span id="5-学习衔接"></span>

## 连带勒让德函数

边界值随方位角 $\phi$ 改变时，可以先沿每个纬圈按 $\mathrm{e}^{\mathrm{i}m\phi}$ 作傅里叶展开．对其中一个整数 $m$，角向方程多出一项 $m^2/(1-x^2)$

$$
-\dfrac{\mathrm{d}}{\mathrm{d}x}\left[(1-x^2)\dfrac{\mathrm{d}y}{\mathrm{d}x}\right]
+\dfrac{m^2}{1-x^2}y=\ell(\ell+1)y.
$$

当 $0\le m\le\ell$ 时，求解这个方程可将普通勒让德方程对 $x$ 求导 $m$ 次，再乘 $(1-x^2)^{m/2}$．包含 Condon–Shortley 相位 $(-1)^m$ 的约定给出

$$
P_\ell^m(x)=(-1)^m(1-x^2)^{m/2}\dfrac{\mathrm{d}^m P_\ell(x)}{\mathrm{d}x^m}.
$$

对 $m>0$，因子 $(1-x^2)^{m/2}=\sin^m\theta$ 使角向振幅在两极归零．这让 $\phi$ 在极点处虽然没有唯一坐标值，整个角向函数却有唯一的极限．把 $P_\ell^m(\cos\theta)$ 与方位角因子相乘并归一化，就得到[球谐函数](./spherical-harmonics.md)，其中也给出了负 $m$ 的约定．
