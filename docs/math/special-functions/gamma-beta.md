---
title: 伽马与贝塔函数
status: review
author: Physics Learning Wiki Team
description: 通过欧拉积分求伽马函数的递推和半整数值，用递推作解析延拓，并用贝塔函数计算三角积分和高维球体积．
---

<span id="伽马与贝塔函数"></span><span id="物理问题引入当阶乘推广到连续与非整数维度"></span><span id="1-伽马函数-gammaz-的定义与基本性质"></span><span id="11-欧拉第二类积分定义"></span>

## 伽马函数的欧拉积分

计算半径为 $R$ 的 $D$ 维球体积时，径向积分会出现 $r^{D-1}\mathrm{e}^{-r^2}$．设 $t=r^2$ 后，幂次变为 $t^{D/2-1}$．当 $D$ 是奇数时，幂次是半整数，可以用**伽马函数**计算这个积分

$$
\Gamma(z)=\int_0^\infty t^{z-1}\mathrm{e}^{-t}\,\mathrm{d}t,
\qquad \operatorname{Re}z>0.
$$

积分中的 $t$ 取正实数，因此约定 $t^{z-1}=\exp[(z-1)\ln t]$，其中 $\ln t$ 为实对数．在零点附近，被积函数的模与 $t^{\operatorname{Re}z-1}$ 同阶，所以需要 $\operatorname{Re}z>0$．在无穷远处，$\mathrm{e}^{-t}$ 使积分收敛．

<span id="12-基本递推性质分部积分"></span>

### 递推关系

在 $\operatorname{Re}z>0$ 时，$t^ze^{-t}$ 在两个端点都趋于零．因此分部积分给出

$$
\Gamma(z+1)=\big[-t^ze^{-t}\big]_0^\infty
+z\int_0^\infty t^{z-1}\mathrm{e}^{-t}\,\mathrm{d}t=z\Gamma(z).
$$

由于 $\Gamma(1)=1$，对每个非负整数 $n$ 都有 $\Gamma(n+1)=n!$．因此在积分里出现 $t^n \mathrm{e}^{-t}$ 时，得到的值是 $\Gamma(n+1)$，也就是 $n!$．

<span id="13-半整数特殊值与高斯积分"></span>

### 半整数值与高斯积分

在 $z=1/2$ 的积分中令 $t=u^2$，$t^{-1/2}$ 恰好抵消微元中的因子 $u$，于是

$$
\Gamma(1/2)
=\int_0^\infty t^{-1/2}\mathrm{e}^{-t}\,\mathrm{d}t
=2\int_0^\infty \mathrm{e}^{-u^2}\,\mathrm{d}u
=\sqrt{\pi}.
$$

由递推式得到 $\Gamma(3/2)=\sqrt{\pi}/2$ 和 $\Gamma(5/2)=3\sqrt{\pi}/4$．一般地，对 $n\ge0$，有 $\Gamma(n+1/2)=(2n-1)!!\,\sqrt{\pi}/2^n$，其中 $(-1)!!=1$．这个换元也适合含偶次幂的高斯积分，例如当 $b>0$ 时

$$
\int_{-\infty}^\infty x^{2n}\mathrm{e}^{-bx^2}\,\mathrm{d}x
=b^{-n-1/2}\Gamma(n+1/2).
$$

<span id="2-解析延拓与欧拉余元公式"></span>

## 由递推关系作解析延拓

欧拉积分在右半平面定义出解析函数．对 $\operatorname{Re}z>-1$ 且 $z\ne0$，可以改用 $\Gamma(z+1)/z$，因为分子仍可由欧拉积分计算．新表达式在原有的右半平面上与欧拉积分相同，所以它给出了[解析延拓](../complex-analysis/analytic-continuation-and-branches.md#analytic-continuation)．

继续向左时，可选一个正整数 $N$ 使 $\operatorname{Re}(z+N)>0$，并令

$$
\Gamma(z)=\dfrac{\Gamma(z+N)}{z(z+1)\cdots(z+N-1)}.
$$

只要分母非零，进一步增大 $N$ 会在分子、分母中增加相同的因子，因此取值一致．例如取 $N=n+1$，在 $z=-n$ 处分子的值为 $\Gamma(1)=1$，分母只有一个因子趋于零．所以 $0,-1,-2,\ldots$ 都是单极点．

<span id="3-贝塔函数-bp-q"></span><span id="31-欧拉第一类积分定义"></span>

## 贝塔积分与三角积分

在有限区间上，两端的幂次可以分别用两个参数表示．当 $\operatorname{Re}p>0$、$\operatorname{Re}q>0$ 时，贝塔函数的积分定义为

$$
B(p,q)=\int_0^1 t^{p-1}(1-t)^{q-1}\,\mathrm{d}t.
$$

若三角积分中有正弦和余弦的幂，可以取 $t=\sin^2\theta$．微元为 $\mathrm{d}t=2\sin\theta\cos\theta\,\mathrm{d}\theta$，所以同一个贝塔函数也可写成

$$
B(p,q)=2\int_0^{\pi/2}\sin^{2p-1}\theta\,\cos^{2q-1}\theta\,\mathrm{d}\theta.
$$

<span id="32-贝塔与伽马函数的统一转换公式"></span>

### 贝塔与伽马函数的关系

把两个伽马积分相乘后，在积分区域 $s,t>0$ 内取总和 $r=s+t$ 与比例 $u=s/(s+t)$ 作为新变量．于是 $s=ru$、$t=r(1-u)$，雅可比行列式的绝对值为 $r$．换元后，指数只含 $r$，$s,t$ 的相对大小只通过 $u$ 出现

$$
\begin{aligned}
\Gamma(p)\Gamma(q)
&=\int_0^\infty\int_0^\infty s^{p-1}t^{q-1}\mathrm{e}^{-s-t}\,\mathrm{d}s\,\mathrm{d}t\\
&=\left(\int_0^\infty r^{p+q-1}\mathrm{e}^{-r}\,\mathrm{d}r\right)
  \left(\int_0^1u^{p-1}(1-u)^{q-1}\,\mathrm{d}u\right)
=\Gamma(p+q)B(p,q).
\end{aligned}
$$

两个参数的实部都为正，因此乘积积分绝对收敛．整理后得到 $B(p,q)=\Gamma(p)\Gamma(q)/\Gamma(p+q)$．例如，要计算 $\int_0^{\pi/2}\sin^4\theta\cos^2\theta\,\mathrm{d}\theta$，可从幂次读出 $p=5/2$、$q=3/2$．积分于是等于 $B(5/2,3/2)/2=\Gamma(5/2)\Gamma(3/2)/[2\Gamma(4)]=\pi/32$．

<span id="欧拉余元公式-reflection-formula"></span><span id="欧拉余元公式reflection-formula"></span>

### 欧拉反射公式

在 $B(z,1-z)$ 中令 $x=t/(1-t)$，就得到 $\int_0^\infty x^{z-1}/(1+x)\,\mathrm{d}x$，其收敛范围为 $0<\operatorname{Re}z<1$．先对这个范围内的实参数使用[锁孔围道积分](../complex-analysis/analytic-continuation-and-branches.md#branch-cut-integral)，再由恒等定理延拓，可以得到**欧拉反射公式**，也称欧拉余元公式

$$
\Gamma(z)\Gamma(1-z)=\dfrac{\pi}{\sin(\pi z)},\qquad z\notin\mathbb{Z}.
$$

令 $z=1/2$，可再次算出 $\Gamma(1/2)^2=\pi$．欧拉积分在 $z=1/2$ 时为正，因此取正平方根．

<span id="4-经典物理建模d-维相空间超球体积"></span><span id="超球体积推导"></span>

## 高维球体积

假设 $N$ 个非相互作用的经典质点组成理想气体，每个质点的质量为 $m$．在给定总动能上限 $E$ 时，所有满足 $\sum_{i=1}^{3N}p_i^2/(2m)\le E$ 的动量坐标组成一个球，维数为 $D=3N$，半径为 $\sqrt{2mE}$．

设 $D$ 维球的体积为 $V_D(R)=C_D R^D$，其中 $D$ 是正整数．要找 $C_D$，可把同一个高斯积分分别按直角坐标和球壳计算．按各个直角坐标逐个积分，结果为 $(\sqrt{\pi})^D$．半径为 $r$、厚度为 $\mathrm{d}r$ 的球壳体积是 $DC_D r^{D-1}\mathrm{d}r$，所以按球壳积分并令 $t=r^2$，得到

$$
\pi^{D/2}=DC_D\int_0^\infty r^{D-1}\mathrm{e}^{-r^2}\,\mathrm{d}r
=\dfrac{DC_D}{2}\Gamma(D/2)
=C_D\Gamma(D/2+1).
$$

故球体积为 $V_D(R)=\pi^{D/2}R^D/\Gamma(D/2+1)$．例如 $D=3$ 时，分母为 $\Gamma(5/2)=3\sqrt{\pi}/4$，这就给出熟悉的 $4\pi R^3/3$．把 $R=\sqrt{2mE}$ 代入即可得到理想气体的动量区域体积，它随能量上限按 $E^{3N/2}$ 增长．

<span id="5-学习衔接"></span>

半整数伽马值也出现在[半整数阶贝塞尔函数](./bessel.md#第一类贝塞尔函数的级数解)的系数中，借助这些值可以把 $J_{1/2}$ 的级数认作正弦级数．
