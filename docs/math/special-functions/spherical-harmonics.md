---
title: 球谐函数与中心势场
status: review
author: Physics Learning Wiki Team
description: 用球谐函数投影一般球面边界，说明极点正则性、负次数相位和加法定理，并联系轨道角动量本征态．
---

<span id="球谐函数与中心势场"></span><span id="物理问题引入如何描述球面上任意起伏的物理场"></span><span id="1-球谐函数的数学定义"></span>

## 球面的角向模态

如果球面的电势沿同一纬圈也有变化，就需要把方位角 $\phi$ 纳入展开．以北极为极角 $\theta=0$，沿纬圈的角函数在 $\phi$ 增加 $2\pi$ 后须回到原值，所以分离变量时该因子可取 $\mathrm{e}^{\mathrm{i}m\phi}$，其中 $m\in\mathbb{Z}$．

对给定的 $m$，极角部分满足[连带勒让德方程](./legendre.md#连带勒让德函数)．一个光滑的角向模态必须在两个极点都有确定值．从极角方程看，靠近北极时 $\sin\theta\sim\theta$，试探幂函数 $\theta^s$ 会得到 $s^2=m^2$．当 $m\ne0$ 时，有界的一支按 $\theta^{|m|}$ 消失，所以极点处的极限与方位角无关．靠近南极时，用 $\pi-\theta$ 代替 $\theta$ 就得到同样的条件．满足两极正则条件的特征值为 $\ell(\ell+1)$，其中 $\ell=|m|,|m|+1,\ldots$．球面拉普拉斯算子 $\Delta_\Omega$ 在相应模态上的作用为

$$
\begin{aligned}
\Delta_\Omega &=
\dfrac{1}{\sin\theta}\dfrac{\partial}{\partial\theta}
\left(\sin\theta\dfrac{\partial}{\partial\theta}\right)
+\dfrac{1}{\sin^2\theta}\dfrac{\partial^2}{\partial\phi^2},\\
\Delta_\Omega Y_\ell^m &=-\ell(\ell+1)Y_\ell^m.
\end{aligned}
$$

对 $0\le m\le\ell$，用连带勒让德函数构成的归一化**球谐函数**为

$$
Y_\ell^m(\theta,\phi)=
\sqrt{\dfrac{2\ell+1}{4\pi}\dfrac{(\ell-m)!}{(\ell+m)!}}\,
P_\ell^m(\cos\theta)\mathrm{e}^{\mathrm{i}m\phi}.
$$

<span id="negative-m-phase"></span>

### 负次数与相位

当 $1\le m\le\ell$ 时，负次数的连带勒让德函数按 Condon–Shortley 约定定义为

$$
P_\ell^{-m}(x)=(-1)^m\dfrac{(\ell-m)!}{(\ell+m)!}P_\ell^m(x).
$$

把 $P_\ell^{-m}$ 代入球谐函数，根号内的两个阶乘会交换，合并后就得到

$$
Y_\ell^{-m}(\theta,\phi)=(-1)^m[Y_\ell^m(\theta,\phi)]^*.
$$

例如 $Y_1^1=-\sqrt{3/(8\pi)}\sin\theta\,\mathrm{e}^{\mathrm{i}\phi}$，所以 $Y_1^{-1}=\sqrt{3/(8\pi)}\sin\theta\,\mathrm{e}^{-\mathrm{i}\phi}$．当 $m=0$ 时，球谐函数退化为 $\sqrt{(2\ell+1)/(4\pi)}\,P_\ell(\cos\theta)$，对应轴对称部分．

<span id="2-正交归一性与球面完备性"></span>

## 球面正交投影

球面上每一个小区域按立体角 $\mathrm{d}\Omega=\sin\theta\,\mathrm{d}\theta\,\mathrm{d}\phi$ 积分．不同的 $m$ 在方位角方向正交．固定 $m$ 以后，各阶函数在 $x=\cos\theta$ 上正交，根号中的归一化因子使每个球谐函数的平方积分等于 $1$．

$$
\int_{S^2}[Y_\ell^m]^*Y_{\ell'}^{m'}\,\mathrm{d}\Omega
=\delta_{\ell\ell'}\delta_{mm'}.
$$

<span id="球面广义傅里叶展开"></span>

### 球面上的展开系数

平方可积的球面函数可以在平方积分意义下展开成球谐级数．把 $f$ 与某一个球谐函数做内积时，其余项都因正交而消失，所以

$$
f(\theta,\phi)=\sum_{\ell=0}^\infty\sum_{m=-\ell}^{\ell}a_{\ell m}Y_\ell^m(\theta,\phi),
\qquad
a_{\ell m}=\int_{S^2} f(\theta,\phi)[Y_\ell^m(\theta,\phi)]^*\,\mathrm{d}\Omega.
$$

如果 $f$ 是实值函数，正负次数的系数成对满足 $a_{\ell,-m}=(-1)^m a_{\ell m}^*$，由这两个次数合成的函数也就是实值的．

例如，设半径为 $a$ 的球内没有电荷，球面电势为 $V_*\sin\theta\cos\phi$．由 $Y_1^{\pm 1}$ 的显式形式可以直接认出，边界等于 $V_*\sqrt{2\pi/3}(Y_1^{-1}-Y_1^{1})$．这两项的阶数都是 $\ell=1$，所以在球内都乘上正则的径向因子 $\rho/a$．球内电势为

$$
V(\rho,\theta,\phi)=V_*\dfrac{\rho}{a}\sin\theta\cos\phi=V_*\dfrac{x_{\mathrm{cart}}}{a},
$$

其中 $x_{\mathrm{cart}}$ 是直角坐标的 $x$ 分量．电势沿 $x$ 线性变化，因此这个球面边界在球内产生均匀电场 $\boldsymbol{E}=-(V_*/a)\hat{\boldsymbol{x}}$．

<span id="3-球谐函数加法定理-addition-theorem"></span><span id="3-球谐函数加法定理addition-theorem"></span>

## 加法定理

设 $\hat{\boldsymbol n}_1$ 与 $\hat{\boldsymbol n}_2$ 是两个单位方向矢量，夹角为 $\gamma$．**加法定理**把两者夹角的勒让德多项式写成各自方向上的球谐函数

$$
P_\ell(\cos\gamma)=\dfrac{4\pi}{2\ell+1}
\sum_{m=-\ell}^{\ell}
Y_\ell^m(\theta_1,\phi_1)[Y_\ell^m(\theta_2,\phi_2)]^*.
$$

固定 $\ell$ 的球谐函数在转动坐标系时只在这一阶内重新组合，且转动保持球面内积．因此，右端对所有 $m$ 求和所得的量在同时转动两个方向时保持不变．将第二个方向转到北极，就只剩 $m=0$ 项，于是得到上式中的 $P_\ell(\cos\gamma)$．利用该式可以把库仑势展开中依赖源点和场点夹角的因子拆为两组分别依赖源点、场点的函数．

<span id="4-量子力学轨道角动量算符的本征态"></span>

## 轨道角动量本征态

在中心势场中，势能只依赖到原点的距离，定态波函数的角向部分可以选为 $Y_\ell^m$．轨道角动量平方算符是 $-\hbar^2\Delta_\Omega$，$z$ 分量算符是 $-\mathrm{i}\hbar\partial/\partial\phi$．它们作用在同一个球谐函数上，给出

$$
\hat{\boldsymbol L}^{\,2}Y_\ell^m=\hbar^2\ell(\ell+1)Y_\ell^m,
\qquad
\hat L_zY_\ell^m=\hbar mY_\ell^m.
$$

因此 $\ell=0$ 的角向部分为常数，波函数的概率密度没有角向变化．对于 $\ell=1$，上一个例题中的实值组合正比于 $x_{\mathrm{cart}}/\rho$，所以概率密度在垂直于 $x$ 轴的平面上为零．

<span id="5-学习衔接"></span>

氢原子的角向部分就由这些函数描述．[连带拉盖尔多项式与氢原子束缚态](./laguerre.md)用同一组 $\ell,m$ 求其径向波函数．
