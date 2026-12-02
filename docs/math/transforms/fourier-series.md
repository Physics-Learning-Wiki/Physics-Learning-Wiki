---
status: review
author: Physics Learning Wiki Team
title: 傅里叶级数
description: 从三角函数的正交性求傅里叶系数，判断跳跃处的收敛值，并为有限长杆的热传导选择满足边界条件的展开．
---

<span id="傅里叶级数"></span>
<span id="物理问题引入为什么任何乐音都可以分解为纯音正弦波"></span>

一根两端固定的弦被拨开后，可以用位移曲线 $f(x)$ 描述它的初始形状．弦的每个正弦振动模态都在两端取零，叠加这些形状就能还原初始曲线．给定 $f(x)$，怎样求每个模态的系数？系数可以由整段初始曲线在各个模态上的投影得到，和展开一个向量的各个分量相似．

<span id="1-三角函数系的正交性"></span>

## 三角函数的正交性

设 $f(x)$ 的周期为 $2L$，取 $[-L,L]$ 为一个周期．记 $k_1=\pi/L$，则 $\sin(nk_1x)$ 和 $\cos(nk_1x)$ 各自在这个区间里走完 $n$ 个周期．对正整数 $n,m$，有

$$
\begin{aligned}
\int_{-L}^L \cos(nk_1x)\cos(mk_1x)\,\mathrm{d}x &= L\delta_{nm},\\
\int_{-L}^L \sin(nk_1x)\sin(mk_1x)\,\mathrm{d}x &= L\delta_{nm},\\
\int_{-L}^L \sin(nk_1x)\cos(mk_1x)\,\mathrm{d}x &= 0.
\end{aligned}
$$

这里的 $\delta_{nm}$ 在 $n=m$ 时取 $1$，其余时候取 $0$．例如，可以用积化和差公式把两个余弦的乘积化为两个余弦项，波数分别是 $(n+m)k_1$ 和 $(n-m)k_1$．每个非零整数倍波数的余弦在整周期上的积分都为零，所以只有 $n=m$ 时的常数项给出 $L$．正弦与余弦的乘积是奇函数，因此在对称区间内的积分为零．常函数 $1$ 的平方积分为 $2L$，它与所有非零波数的模态正交．

<span id="2-傅里叶级数的展开形式"></span>
<span id="21-实数三角函数形式"></span>

## 傅里叶系数的投影 {#fourier-projection}

设 $f$ 为实函数．先将它用有限个三角函数表示成候选近似

$$
S_N(x)=\dfrac{a_0}{2}+\sum_{n=1}^N
\bigl[a_n\cos(nk_1x)+b_n\sin(nk_1x)\bigr].
$$

要提取第 $m$ 个余弦的系数，可以用 $\cos(mk_1x)$ 分别乘 $f$ 和 $S_N$，再对一个周期积分．$S_N$ 中只有同波数的余弦项留下 $La_m$．让两个积分相等，就得到 $f$ 在这个余弦上的投影系数．同样地，用正弦可提取 $b_m$，用常函数可提取平均值．

$$
\begin{aligned}
a_n &= \dfrac{1}{L}\int_{-L}^L f(x)\cos(nk_1x)\,\mathrm{d}x
\qquad (n=0,1,2,\ldots),\\
b_n &= \dfrac{1}{L}\int_{-L}^L f(x)\sin(nk_1x)\,\mathrm{d}x
\qquad (n=1,2,\ldots).
\end{aligned}
$$

$a_0/2$ 就是 $f$ 在一周期内的平均值．每个系数公式只用到有限项的正交性，级数合成后的值由下文的[收敛条件](#fourier-series-convergence)给出．

<span id="22-复指数形式现代物理标准表述"></span>

### 复指数形式

按欧拉公式将每对正弦、余弦写成复指数，可把合成式写成对正、负波数求和．提取第 $n$ 个系数时须乘以对应基函数的复共轭 $\mathrm{e}^{-\mathrm{i}nk_1x}$．相乘后，只有同波数项的指数会变成零，所以在一个周期上的积分给出 $2Lc_n$．

$$
S_N(x)=\sum_{n=-N}^{N}c_n\mathrm{e}^{\mathrm{i}nk_1x},
\qquad
c_n=\dfrac{1}{2L}\int_{-L}^{L} f(x)\mathrm{e}^{-\mathrm{i}nk_1x}\,\mathrm{d}x.
$$

如果 $f$ 为实函数，$c_{-n}=\overline{c_n}$，所以正、负波数项合在一起就是实数．具体地，$c_n=(a_n-\mathrm{i}b_n)/2$（$n>0$），$c_0=a_0/2$．离散波数 $k_n=n\pi/L$ 之间的间隔在周期加长时会缩小，由此可过渡到[连续傅里叶变换](./fourier-transform.md#fourier-kernel)．

<span id="3-帕塞瓦尔定理能量守恒的几何化"></span>

### 帕塞瓦尔等式

如果 $f$ 在一个周期内平方可积，傅里叶级数在平方平均意义下收敛．因为各模态正交，有限和的均方值等于各模态均方值之和．取极限后，对实函数便有帕塞瓦尔等式．

$$
\dfrac{1}{2L}\int_{-L}^{L}|f(x)|^2\,\mathrm{d}x
=\sum_{n=-\infty}^{\infty}|c_n|^2
=\left(\dfrac{a_0}{2}\right)^2+\dfrac{1}{2}\sum_{n=1}^{\infty}(a_n^2+b_n^2).
$$

左端是波形的均方值．例如，当 $f$ 表示单位电阻两端的电压时，这个均方值就是平均功率．

<span id="4-狄利克雷条件与吉布斯现象gibbs-phenomenon"></span>
<span id="4-狄利克雷条件与吉布斯现象-gibbs-phenomenon"></span>
<span id="收敛定理"></span>

## 跳跃处的收敛值 {#fourier-series-convergence}

设周期函数在一周期内分为有限个光滑区间，各区间内的函数及其一阶导数都有有限的单侧端点极限．这时其傅里叶级数在 $x_0$ 处收敛到

$$
\dfrac{f(x_0^-)+f(x_0^+)}{2}.
$$

在连续点，这就是 $f(x_0)$．周期接缝也要按周期延拓取左右极限，所以单独重设接缝处的函数值不会改变级数的极限．

例如，取周期方波在 $0<x<L$ 上为 $A$，在 $-L<x<0$ 上为 $-A$，其中 $A>0$．因为方波为奇函数，余弦系数全为零．正弦的被积函数为偶函数，所以可以只在右半区间积分．

$$
b_n=\dfrac{2A}{L}\int_0^L\sin(nk_1x)\,\mathrm{d}x
=\dfrac{2A}{n\pi}\bigl[1-(-1)^n\bigr].
$$

方波只含奇数阶谐波，每个正弦项在 $x=0$ 处都为零，和式便在 $0$ 处给出两侧的平均值．

### 吉布斯现象

用有限项重建方波时，部分和会在跳跃附近出现过冲．增加截断阶数会让第一处过冲更靠近跳跃点，但它高出平台的幅度在极限中仍约为跳跃高度的 $8.95\%$．有限带宽仪器记录阶跃时可能出现类似的振铃．

<span id="5-奇偶延拓与偏微分方程边值匹配"></span>

## 有限长杆的热传导 {#fourier-series-boundary}

设均匀细杆长 $L$，两端始终保持在基准温度，杆侧绝热．用 $u(x,t)$ 表示相对基准的温差，热扩散系数 $D>0$ 为常量．初始时杆的中部较热，温差沿杆呈抛物线分布．

$$
\begin{aligned}
\partial_t u &= D\,\partial_x^2u \quad (0<x<L,\ t>0),\\
u(0,t)&=u(L,t)=0,\\
u(x,0)&=f(x)=4U\,\dfrac{x(L-x)}{L^2}.
\end{aligned}
$$

每一项 $\sin(n\pi x/L)$ 已经符合两端的零温差条件，二次求导又只会乘上 $-(n\pi/L)^2$，因此适合作为展开基．这相当于把 $f$ 奇延拓到 $[-L,L]$，再按周期 $2L$ 延拓．对初始曲线做投影时，只需计算上文的正弦系数，因被积函数为偶函数，可将 $[-L,L]$ 上的积分化为 $[0,L]$ 上的积分．

令 $y=x/L$、$\lambda_n=n\pi$．第一次分部积分的边界项因 $y(1-y)=0$ 消失，第二次的边界项因 $\sin(\lambda_n y)=0$ 消失，因此

$$
\begin{aligned}
b_n &= 8U\int_0^1 y(1-y)\sin(\lambda_n y)\,\mathrm{d}y\\
&= \dfrac{16U}{\lambda_n^2}\int_0^1\sin(\lambda_n y)\,\mathrm{d}y
= \dfrac{16U}{(n\pi)^3}\bigl[1-(-1)^n\bigr].
\end{aligned}
$$

将第 $n$ 项写成 $B_n(t)\sin(n\pi x/L)$，代入热方程后便有 $B_n'(t)=-D(n\pi/L)^2B_n(t)$．初始值 $B_n(0)=b_n$，所以温差为

$$
u(x,t)=\sum_{n=1}^\infty b_n\,\mathrm{e}^{-D(n\pi/L)^2t}\sin(n\pi x/L).
$$

正弦项逐项满足边界条件，故两端温差始终为零．在 $t=0$，级数还原连续的初始温差．$D$ 的量纲为长度平方除以时间，所以指数无量纲．高阶模态衰减得更快，长时间后主要剩下衰减最慢的 $n=1$ 模态．

如果边界规定了端点的温度梯度为零，就可以选 $\cos(n\pi x/L)$ 及常数项，因为这些函数在两个端点的导数都为零．求余弦系数时，可以把初始曲线作偶延拓，再沿用一周期上的投影公式．

<span id="fourier-series-exercise"></span>

如果改将两端绝热，边界条件就变为 $\partial_xu(0,t)=\partial_xu(L,t)=0$．取初始温差 $u(x,0)=U+B\cos(\pi x/L)$．求各模态随时间的变化．当 $t\to\infty$ 时，温差趋向什么值？

??? note "核对答案"
    余弦展开含有常数项 $U$，其二阶空间导数为零，所以它不随时间衰减．热方程给出 $u(x,t)=U+B\,\mathrm{e}^{-D(\pi/L)^2t}\cos(\pi x/L)$，长时间后温差处处趋于 $U$．回学时可重新对照[投影公式](#fourier-projection)中的 $a_0/2$ 与这里的常数项．

<span id="6-学习衔接"></span>

有限长杆的求解也可由[分离变量法](../differential-equations/separation-of-variables.md#第二步结合齐次边界求解空间本征值问题)从边界条件出发，导出允许的波数．无界空间的热扩散及平面边界可接着读[傅里叶变换的热方程例题](./fourier-transform.md#heat-initial-boundary)．
