---
title: 解析延拓与分支
status: review
author: Physics Learning Wiki Team
description: 从平方根绕行出发，选取复对数的分支，用恒等定理判断解析延拓，并通过锁孔围道计算含分数幂的实积分．
page_id: math.complex-analysis.analytic-continuation-and-branches
learning_objectives:
  - id: math.complex-analysis.analytic-continuation-and-branches.branch-cut-integral
    title: 沿割线两岸计算围道积分
    anchor: branch-cut-integral
assessments:
  - placement: footer
    set: math.mathematical-methods.practice-branches
---

沿单位圆转一圈，自变量 $z$ 会回到 $1$．如果从平方根 $+1$ 出发，并且沿途连续地选取平方根，走完一圈却会得到 $-1$．这一变化解释了为什么含分数次幂的积分要先选定分支，再画围道．

## 平方根绕原点一周

令 $z(t)=e^{it}$，其中 $0\le t\le2\pi$．设 $w(t)^2=z(t)$ 且 $w(0)=1$．每当 $z$ 的转角增加一点，$w$ 的转角就只能增加一半，才能继续满足平方关系．因此沿途选到的平方根是

$$
w(t)=e^{it/2},\qquad w(0)=1,\qquad w(2\pi)=-1
$$

连续性保证了这个选择的唯一性．任何其他连续选择与 $e^{it/2}$ 的比值只能是 $1$ 或 $-1$，所以比值在整条路径上都等于初值 $1$．如果让 $z$ 沿相同方向再走一圈，$w$ 的转角就累计到 $2\pi$，取值也回到 $1$．

在每个 $z_0\ne0$ 附近，选定 $z_0$ 的一个平方根以后，都可以在小圆盘内定义一个解析的平方根．这样的单值解析函数称为平方根的一个**分支**．如果定义域包含绕原点一圈的完整路径，沿这样的路径连续选根会使首尾的平方根异号，因此平方根不能在整个 $\mathbb C\setminus\{0\}$ 上选成单值解析函数．原点是平方根的**分支点**．从原点删去一条通向无穷远的射线后，域内就没有绕原点一周的闭路．删去的射线称为**割线**．

<a id="logarithm-branches"></a>

## 复对数的分支

复对数的取值满足 $e^w=z$．设 $z=re^{i\theta}$，其中 $r>0$．由于指数的虚部每增加 $2\pi$ 都得到同一个 $z$，所有解为

$$
w=\ln r+i(\theta+2k\pi),\qquad k\in\mathbb Z
$$

要连续地选出一个值，可以先在割线平面选定一个连续辐角．例如，删去非正实轴，在 $D=\mathbb C\setminus(-\infty,0]$ 上取 $-\pi<\theta<\pi$，得到**主支**

$$
\operatorname{Log}z=\ln|z|+i\arg z,\qquad -\pi<\arg z<\pi
$$

在 $D$ 上，实部 $\ln r$ 与虚部 $\theta$ 满足极坐标下的[柯西–黎曼条件](analytic-functions.md)，因为 $\partial_r\ln r=(1/r)\partial_\theta\theta$，另外两个偏导均为零．所以 $\operatorname{Log}z$ 在 $D$ 上解析．对 $e^{\operatorname{Log}z}=z$ 求导，就得到 $\operatorname{Log}'z=1/z$．同一区域上的其他对数分支可以通过加上常数 $2k\pi i$ 得到．

在负实轴上方接近 $-r$ 时，主支趋于 $\ln r+i\pi$．下方极限比上方极限少 $2\pi i$，因为辐角从下方趋于 $-\pi$．这个差值也出现在沿闭路连续取值的过程中．从 $z=1$ 沿单位圆逆时针走一圈，连续辐角从 $0$ 增至 $2\pi$，对数的值便增加 $2\pi i$．

选定对数分支后，可以用 $z^\alpha=\exp(\alpha\operatorname{Log}z)$ 定义复幂的一个分支．沿单位圆逆时针转一圈时，连续选到的复幂值会乘上 $e^{2\pi i\alpha}$．因此 $\alpha=1/2$ 时平方根会变号，整数幂的取值则与对数分支无关．

<a id="identity-theorem"></a>

## 恒等定理

设 $f,g$ 都在连通开集 $D$ 上解析．只要它们在某个点集上取值相同，并且该点集有一个落在 $D$ 内的聚点，就有 $f=g$ 在整个 $D$ 上成立．例如，位于 $D$ 内的一段实区间就足以确定解析函数．

令 $h=f-g$，在聚点 $z_0$ 处写出 $h$ 的[泰勒级数](series-expansion.md)．如果存在首个非零系数 $a_m$，那么在 $z_0$ 附近就有 $h(z)=(z-z_0)^m g_0(z)$，其中 $g_0(z_0)=a_m\ne0$．因为 $g_0$ 连续，所以该邻域内不可能有别的零点无限接近 $z_0$．因此所有泰勒系数都为零，$h$ 在 $z_0$ 的某个邻域内恒为零．在 $D$ 内，凡是在某个邻域上满足 $h=0$ 的点构成一个开集．这个集合在 $D$ 内的每个边界点也都是零点的聚点，因此也有一个使 $h=0$ 的邻域．该集合在 $D$ 内既开又闭且非空，由连通性可知它就是 $D$．

<a id="analytic-continuation"></a>

## 解析延拓

设 $D\subset\widetilde D$ 是两个连通开集，函数 $f$ 在 $D$ 上解析．如果 $\widetilde D$ 上的解析函数 $F$ 在 $D$ 上处处等于 $f$，就称 $F$ 是 $f$ 在 $\widetilde D$ 上的**解析延拓**．同一个连通开集上的延拓至多有一个，因为任意两个候选函数已经在 $D$ 上相等．

例如，幂级数 $\sum_{n=0}^{\infty}z^n$ 只在 $|z|<1$ 内收敛．它在这个圆盘上等于 $1/(1-z)$，因此可以用这个有理式将函数延拓到 $\mathbb C\setminus\{1\}$．在 $z=-1$，原级数的部分和来回跳动，延拓后的函数却直接给出 $1/2$．

如果没有现成的全域公式，也可以沿路径依次选取有重叠的小圆盘，用在重叠部分相等的解析函数接续取值．平方根就是一例．每个小圆盘里，用局部对数的指数形式可以写出解析平方根，再用前一个圆盘上的取值确定符号．沿不绕原点的短路径从 $1$ 回到 $1$ 会得到原值，沿单位圆一周回到 $1$ 会得到 $-1$．这种差别来自路径的绕行，也解释了为什么要在一个共同的连通域上应用恒等定理．

[伽马函数](../special-functions/gamma-beta.md)的欧拉积分在 $\operatorname{Re}z>0$ 内收敛．由递推式 $\Gamma(z)=\Gamma(z+1)/z$ 可以把它向左逐步延拓．例如移到 $\operatorname{Re}z>-1$ 时要除以 $z$，而分子在 $z=0$ 的值为 $\Gamma(1)=1$，所以 $0$ 是单极点．反复右移积分的参数，便可在除非正整数外的复平面定义 $\Gamma$．这些表达式在右半平面都等于原来的欧拉积分，所以由恒等定理可知，它们在共同定义域内相等．

<span id="branch-cut-integral"></span>

## 锁孔围道积分

计算

$$
I(p)=\int_0^\infty \dfrac{x^{p-1}}{1+x}\,\mathrm dx,\qquad 0<p<1,\quad p\in\mathbb R
$$

在 $x=0$ 附近，被积函数与 $x^{p-1}$ 同阶．在无穷远处，它与 $x^{p-2}$ 同阶．因此给定的参数范围恰好使两个端点的反常积分都收敛．正实轴同时是积分区间，可以将它选为割线，利用同一条轴上两侧不同的复幂值来读出 $I(p)$．

### 割线和围道方向

在 $\mathbb C\setminus[0,\infty)$ 上取 $0<\arg_+z<2\pi$，并定义

$$
F(z)=\dfrac{\exp\big[(p-1)(\ln|z|+i\arg_+z)\big]}{1+z}
$$

取 $0<\varepsilon<1<R$ 和 $0<\delta<\pi/2$．锁孔围道是圆环扇形 $\varepsilon<|z|<R$、$\delta<\arg_+z<2\pi-\delta$ 的正向边界．沿边界走时，内部始终在左侧．

![正实轴为割线的锁孔围道．上侧从内圆走到外圆，外弧逆时针，下侧返回内圆，内弧顺时针．极点负一位于围道内．](images/keyhole-contour.svg)

| 路段 | 参数 | 方向 |
| --- | --- | --- |
| 上侧 | $z=xe^{i\delta}$ | $x$ 从 $\varepsilon$ 增至 $R$ |
| 大圆弧 $C_R$ | $z=Re^{i\theta}$ | $\theta$ 从 $\delta$ 增至 $2\pi-\delta$ |
| 下侧 | $z=xe^{i(2\pi-\delta)}$ | $x$ 从 $R$ 减至 $\varepsilon$ |
| 小圆弧 $C_\varepsilon$ | $z=\varepsilon e^{i\theta}$ | $\theta$ 从 $2\pi-\delta$ 减至 $\delta$ |

$F$ 在围道内只有 $z=-1$ 这一个单极点，且 $\arg_+(-1)=\pi$．由[留数定理](residue-calculus.md)，四段积分之和为

$$
2\pi i\,\operatorname{Res}(F,-1)=2\pi i\,e^{i\pi(p-1)}
$$

### 割线两侧的积分

固定 $\varepsilon,R$，让 $\delta\to0^+$．上侧的辐角趋于 $0$，$\mathrm dz$ 趋于 $\mathrm dx$，所以该段积分趋于 $\int_\varepsilon^R x^{p-1}/(1+x)\,\mathrm dx$．下侧的辐角趋于 $2\pi$，幂函数因此多出因子 $e^{2\pi i(p-1)}$．因为下侧的参数由 $R$ 减到 $\varepsilon$，合并两侧时要减去乘过这个因子的积分．两段之和趋于

$$
\left(1-e^{2\pi i(p-1)}\right)\int_\varepsilon^R
\dfrac{x^{p-1}}{1+x}\,\mathrm dx
$$

### 大、小圆弧的估计

由于 $p$ 是实数，分子在模长为 $r$ 的圆弧上恒有模长 $r^{p-1}$．用 $|1+z|\ge R-1$ 和 $|1+z|\ge1-\varepsilon$ 分别给出大、小圆弧上的分母下界，再乘以各自的弧长上界，就得到

$$
\begin{aligned}
\left|\int_{C_R}F(z)\,\mathrm dz\right|
&\le\dfrac{2\pi R^p}{R-1}\longrightarrow0\quad(R\to\infty),\\
\left|\int_{C_\varepsilon}F(z)\,\mathrm dz\right|
&\le\dfrac{2\pi\varepsilon^p}{1-\varepsilon}\longrightarrow0
\quad(\varepsilon\to0^+)
\end{aligned}
$$

两个估计都与 $\delta$ 无关．令两段圆弧消失后，留数等式给出

$$
\left(1-e^{2\pi ip}\right)I(p)=2\pi i\,e^{i\pi(p-1)},\qquad
I(p)=\dfrac{\pi}{\sin(\pi p)}
$$

最后一步用到了 $1-e^{2\pi ip}=-2i e^{i\pi p}\sin(\pi p)$．当 $p=1/2$ 时，实轴上可以令 $x=u^2$，得到 $2\int_0^\infty\mathrm du/(1+u^2)=\pi$，与围道结果一致．

把 $x=t/(1-t)$ 代入 $I(p)$，得到贝塔积分 $B(p,1-p)$．结合[贝塔函数与伽马函数的关系](../special-functions/gamma-beta.md)，便得到 $\Gamma(p)\Gamma(1-p)=\pi/\sin(\pi p)$ 在 $0<p<1$ 上的取值，再由恒等定理延拓到 $\mathbb C\setminus\mathbb Z$．

## 例题　含平方根的拉普拉斯变换

设 $h(t)=(e^{-t}-e^{-4t})/\sqrt t$，其中 $t>0$．求它的单边拉普拉斯变换 $H(s)=\int_0^\infty e^{-st}h(t)\,\mathrm dt$，并说明平方根应取哪个分支．

当 $s>-1$ 为实数时，可分别用 $u=(s+1)t$ 和 $u=(s+4)t$ 换元．两项都化为 $\Gamma(1/2)=\sqrt{\pi}$ 的积分，所以

$$
H(s)=\sqrt{\pi}\left(\dfrac{1}{\sqrt{s+1}}-\dfrac{1}{\sqrt{s+4}}\right)
$$

在 $\operatorname{Re}s>-1$ 内，两个平方根都可取主支，并在实轴上给出正根．原积分也在这个半平面内解析．在任一紧子集上，$\operatorname{Re}s+1$ 有正的下界 $\sigma$，因此被积函数和它对 $s$ 的导数分别有可积上界 $2t^{-1/2}e^{-\sigma t}$ 和 $2t^{1/2}e^{-\sigma t}$．两侧在实区间 $s>-1$ 上相等，由恒等定理可知公式在整个半平面内成立．式中的第一个平方根在 $s=-1$ 有分支点，因此即使第二项在那里有限，$H$ 的延拓也无法穿过这个点成为解析函数．

含振荡因子的实轴积分可接着读[傅里叶变换](../transforms/fourier-transform.md)．关于复参数的收敛域及其与逆变换的关系，见[拉普拉斯变换](../transforms/laplace-transform.md)．

## 自检 {#practice}

沿单位圆从 $1$ 出发顺时针走一圈．连续选到的对数会改变多少？以 $+1$ 出发的平方根将取什么值？

??? note "核对"
    连续辐角从 $0$ 减至 $-2\pi$，所以对数减少 $2\pi i$，平方根乘上 $e^{-i\pi}=-1$．

把锁孔围道例题的被积函数改成 $\sqrt{x}/(1+x^2)$．沿用正实轴割线，计算 $\int_0^\infty \sqrt{x}/(1+x^2)\,\mathrm dx$，并给出两段圆弧的估计．

??? note "参考解答"
    取 $F(z)=\exp[(\ln|z|+i\arg_+z)/2]/(1+z^2)$．下侧的平方根值是上侧的相反数，且积分向内走，因此两侧各贡献一次实积分．大圆弧的积分模至多为 $2\pi R^{3/2}/(R^2-1)$，小圆弧的积分模至多为 $2\pi\varepsilon^{3/2}/(1-\varepsilon^2)$，两者都趋于零．
    
    围道内的两个极点为 $i$ 和 $-i$．它们的辐角分别为 $\pi/2$ 和 $3\pi/2$，故留数之和为 $\big(e^{i\pi/4}-e^{3i\pi/4}\big)/(2i)=\sqrt2/(2i)$．两倍的实积分因此等于 $\pi\sqrt2$，所求积分为 $\pi/\sqrt2$．也可令 $u=x^2$，将实积分化为 $I(3/4)/2$ 来核对．
