---
status: review
author: Physics Learning Wiki Team
title: 狄拉克 Delta 函数
description: 用筛选性定义狄拉克 Delta 函数，计算变量变换和点源的归一化，并推导三维点电荷的泊松方程．
---

<span id="狄拉克-delta-函数"></span>
<span id="物理问题引入如何用数学描述没有体积的点电荷"></span>

如果把正电荷 $q$ 均匀分布在一个很小的球内，缩小球的半径时，球内的密度会升高，但体积分始终等于 $q$．点电荷模型把这个体积缩到一个点，同时保留积分所测得的总电荷．狄拉克 $\delta$ 函数就用来表示这样集中的源，也可用来描述历时很短、总冲量固定的力．

<span id="1-狄拉克-delta-函数的定义与极限表示"></span>
<span id="11-算子定义筛选性定义"></span>

## 筛选性 {#delta-sifting}

设 $\varphi(x)$ 是光滑且只在有限区间内非零的测试函数．狄拉克 $\delta(x-a)$ 的定义是积分取出 $\varphi$ 在源点 $a$ 的值．

$$
\bigl\langle\delta(x-a),\varphi\bigr\rangle
=\int_{\mathbb R}\varphi(x)\delta(x-a)\,\mathrm{d}x
=\varphi(a).
$$

尖括号表示 $\delta$ 作用在测试函数上．等号中间的积分记号方便把 $\delta$ 与其他源一起写进方程．比如在包含 $a$ 的邻域内令 $\varphi=1$，积分就给出单位权重．如果 $x$ 的量纲是长度，$\delta(x-a)$ 的量纲就是长度的倒数，因为与 $\mathrm{d}x$ 相乘后应给出无量纲的权重．

<span id="12-物理近似序列弱收敛极限"></span>

### 窄峰的极限

取宽度参数 $\epsilon>0$，用下列归一化高斯峰逼近位于原点的 $\delta$．

$$
g_\epsilon(x)=\dfrac{1}{\sqrt{2\pi}\epsilon}
  \exp\!\left(-\dfrac{x^2}{2\epsilon^2}\right).
$$

在测试积分中作代换 $x=\epsilon y$，可把不断变窄的高斯峰换成宽度固定的权函数．

$$
\int_{\mathbb R}\varphi(x)g_\epsilon(x)\,\mathrm{d}x
=\int_{\mathbb R}\varphi(\epsilon y)
  \dfrac{\mathrm{e}^{-y^2/2}}{\sqrt{2\pi}}\,\mathrm{d}y
\longrightarrow\varphi(0).
$$

$\varphi$ 有界，右边被积函数可由它的上界乘上可积的高斯函数控制，所以可以将极限移入积分．这样得到的极限称为分布意义下的极限．归一化的洛伦兹峰 $\epsilon/[\pi(x^2+\epsilon^2)]$ 也可用同一变量替换求极限，权函数变为 $1/[\pi(1+y^2)]$．

另一个常用表示来自[傅里叶变换的平面波](./fourier-transform.md#fourier-kernel)．先让积分覆盖有限的波数区间 $[-K,K]$，再令 $K\to\infty$，便有

$$
\delta(x)=\lim_{K\to\infty}\dfrac{\sin(Kx)}{\pi x}
=\dfrac{1}{2\pi}\int_{\mathbb R}\mathrm{e}^{\mathrm{i}kx}\,\mathrm{d}k.
$$

这个式子也须先和测试函数相乘并积分再取极限，因为截断波数得到的振荡函数在固定 $x\ne0$ 处并无点态极限．系数 $1/(2\pi)$ 来自空间正、逆变换各自的 $1/\sqrt{2\pi}$．

<span id="2-核心代数与微积分性质"></span>

## 换变量与求导 {#delta-scaling}

考虑 $\delta(g(x))$．设 $g$ 光滑，在积分区间内有有限个孤立零点 $x_i$，且 $g'(x_i)\ne0$．在每个零点附近都可用 $u=g(x)$ 作变量．按 $u$ 递增的方向写积分时，长度元变为 $\mathrm{d}u/|g'(x)|$．筛选性会在 $u=0$ 处取这个因子，因此

$$
\delta(g(x))=\sum_i\dfrac{\delta(x-x_i)}{|g'(x_i)|}.
$$

取 $g(x)=cx$（$c\ne0$），就有 $\delta(cx)=\delta(x)/|c|$．例如，$x^2-a^2$ 在 $a>0$ 时有两个单根，两个导数的绝对值均为 $2a$．

$$
\int_{\mathbb R}\varphi(x)\delta(x^2-a^2)\,\mathrm{d}x
=\dfrac{\varphi(a)+\varphi(-a)}{2a}.
$$

若令 $a=0$，上述变量替换在零点处失效，因为 $g'(0)=0$，式中的权重也失去定义．

对分布求导时，可以借用普通函数的分部积分，把导数移到测试函数上并加一个负号．由定义得到

$$
\bigl\langle\delta'(x-a),\varphi\bigr\rangle=-\varphi'(a).
$$

单位阶跃 $\Theta(x)$ 在 $x<0$ 时取 $0$，从 $x>0$ 起取 $1$．它的分布导数对 $\varphi$ 的作用为 $-\int_0^\infty\varphi'(x)\,\mathrm{d}x=\varphi(0)$，所以 $\Theta'(x)=\delta(x)$．同一关系可用于求[受冲激电路的电流跳变](./laplace-transform.md#causal-green-function)．

<span id="3-三维空间形式与正交坐标系表达"></span>
<span id="曲线正交坐标系中的展开"></span>

## 三维点源的归一化 {#delta-coordinates}

在笛卡尔坐标中，可以逐个坐标使用筛选性．设源点 $\boldsymbol r_0=(x_0,y_0,z_0)$，则

$$
\delta^{(3)}(\boldsymbol r-\boldsymbol r_0)
=\delta(x-x_0)\delta(y-y_0)\delta(z-z_0),
\qquad
\int_{\mathbb R^3}\delta^{(3)}(\boldsymbol r-\boldsymbol r_0)\,\mathrm{d}^3r=1.
$$

换成曲线坐标后，体积元会带上雅可比因子 $J$．只要源点落在坐标变换可逆且 $J\ne0$ 的区域内，三个坐标方向的 $\delta$ 的乘积就须除以源点的 $J$．例如，柱坐标 $(\varrho,\phi,z)$ 和球坐标 $(r,\theta,\phi)$ 分别给出

$$
\begin{aligned}
\delta^{(3)}(\boldsymbol r-\boldsymbol r_0)
&=\dfrac{\delta(\varrho-\varrho_0)\delta(\phi-\phi_0)\delta(z-z_0)}
{\varrho_0},\\
\delta^{(3)}(\boldsymbol r-\boldsymbol r_0)
&=\dfrac{\delta(r-r_0)\delta(\theta-\theta_0)\delta(\phi-\phi_0)}
{r_0^2\sin\theta_0}.
\end{aligned}
$$

例如，对柱坐标式乘上体积元 $\varrho\,\mathrm{d}\varrho\,\mathrm{d}\phi\,\mathrm{d}z$ 后，筛选性将来自体积元的 $\varrho$ 取成 $\varrho_0$，于是体积分仍为 $1$．如果源点落在 $J=0$ 的位置，例如柱轴或球坐标的极轴，可直接使用笛卡尔形式．

<span id="delta-shell-exercise"></span>

把同样的总电荷 $q$ 均匀分布在半径 $a>0$ 的球壳上．电荷只在径向集中．如果用体电荷密度 $\rho(r)=A\delta(r-a)$ 来描述，常数 $A$ 应取多少？

??? note "核对答案"
    对球面积分给出 $4\pi$，径向积分再取出 $A a^2$，所以 $A=q/(4\pi a^2)$．它与球壳的面电荷密度相等，乘上量纲为长度倒数的 $\delta(r-a)$ 后才得到体电荷密度．可回看[三维点源的归一化](#delta-coordinates)，重新核对体积元如何贡献 $a^2$．

<span id="4-物理皇冠公式泊松方程与基本解"></span>

## 点电荷的泊松方程 {#delta-point-source}

位于原点的点电荷可写成 $\rho(\boldsymbol r)=q\delta^{(3)}(\boldsymbol r)$．它的库仑势为 $q/(4\pi\varepsilon_0r)$，其中 $r=|\boldsymbol r|$．当 $r>0$ 时，径向拉普拉斯算子给出 $\nabla^2(1/r)=r^{-2}\,\mathrm{d}[r^2\,\mathrm{d}(1/r)/\mathrm{d}r]/\mathrm{d}r=0$．为求原点的贡献，先挖去半径为 $\epsilon$ 的小球，再把拉普拉斯算子作用到测试函数上．

取一光滑测试函数 $\varphi(\boldsymbol r)$，并令它在一个足够大的球面附近及以外为零．在两球面间使用格林第二恒等式，外球面的项为零，内球面的法向朝向原点，因此在内球面 $\partial_n(1/r)=1/\epsilon^2$．因为 $\nabla^2\varphi$ 有界，$1/r$ 乘上体积元中的 $r^2$ 后在原点可积，所以去掉的小球对积分的贡献会随 $\epsilon$ 消失．由此得到

$$
\begin{aligned}
\bigl\langle\nabla^2(1/r),\varphi\bigr\rangle
&=\lim_{\epsilon\to0^+}\int_{r>\epsilon}\dfrac{1}{r}\nabla^2\varphi\,\mathrm{d}^3r\\
&=\lim_{\epsilon\to0^+}\oint_{r=\epsilon}
 \left(\dfrac{1}{\epsilon}\partial_n\varphi
      -\dfrac{\varphi}{\epsilon^2}\right)\,\mathrm{d}S
=-4\pi\varphi(\boldsymbol 0).
\end{aligned}
$$

第一个边界项随 $\epsilon$ 消失，因为球面的面积是 $4\pi\epsilon^2$，而 $\partial_n\varphi$ 有界．第二个边界项恰好除掉面积中的 $\epsilon^2$，只留下 $-4\pi\varphi(\boldsymbol 0)$．将源点平移到 $\boldsymbol r'$ 就有

$$
\nabla^2\dfrac{1}{|\boldsymbol r-\boldsymbol r'|}
=-4\pi\delta^{(3)}(\boldsymbol r-\boldsymbol r').
$$

乘上 $q/(4\pi\varepsilon_0)$，便得到点电荷满足的泊松方程 $\nabla^2\phi=-\rho/\varepsilon_0$．因此 $1/(4\pi|\boldsymbol r-\boldsymbol r'|)$ 是算子 $-\nabla^2$ 在三维自由空间的格林函数，取衰减到零的远处条件．在[格林函数的点源响应方程](../eigenfunction-methods/greens-function.md#11-点源响应方程)中，可以继续追踪如何叠加不同源点的响应．

<span id="5-学习衔接"></span>

在[傅里叶级数的投影](./fourier-series.md#fourier-projection)中，展开系数由沿不同基函数的积分给出．把 $\delta(x-a)$ 用作被展开的源时，投影积分会直接取出基函数在 $a$ 处的值．
