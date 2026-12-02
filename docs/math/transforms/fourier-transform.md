---
status: review
author: Physics Learning Wiki Team
title: 傅里叶变换
description: 核对傅里叶变换的正负号和归一化，计算卷积与高斯波包的宽度，并求解平面边界上的热扩散初边值问题．
---

<span id="傅里叶变换"></span>
<span id="物理问题引入当周期无限大时如何分析非周期单次脉冲"></span>

[傅里叶级数](./fourier-series.md#fourier-projection)用离散的波数来合成周期波形．要分析整条直线上的孤立脉冲，可以先截取长度为 $2L$ 的区间．区间越长，级数允许的波数就排得越密，间距 $\Delta k=\pi/L$ 会趋于零．对光滑且迅速衰减的脉冲，合成波形的求和就可过渡到对连续波数的积分．

<span id="1-傅里叶变换的数学定义"></span>
<span id="11-空间---波数对标形式物理对称约定"></span>

## 空间变量与波数 {#fourier-kernel}

本文对空间变量 $x$ 作正变换时使用负号，逆变换使用正号，两次积分各带一个 $1/\sqrt{2\pi}$．

$$
\begin{aligned}
\hat f(k)&=\dfrac{1}{\sqrt{2\pi}}\int_{\mathbb R} f(x)\,\mathrm{e}^{-\mathrm{i}kx}\,\mathrm{d}x,\\
f(x)&=\dfrac{1}{\sqrt{2\pi}}\int_{\mathbb R}\hat f(k)\,\mathrm{e}^{\mathrm{i}kx}\,\mathrm{d}k.
\end{aligned}
$$

在正变换里，给定一个波数 $k$ 后对 $x$ 积分，算出该平面波的复振幅．如果 $x$ 是长度，$k$ 就以弧度每单位长度计量，因此 $kx$ 是无量纲相位．正变换对绝对可积的 $f$ 有定义．如果 $\hat f$ 也绝对可积，逆积分可在 $f$ 的连续点还原 $f(x)$．

正变换的系数可以从复指数级数认出来．把 $f$ 截在 $[-L,L]$ 上并在区间外置零，记其空间变换为 $\hat f_L$．将截取区间里的波形作周期延拓，所得级数的系数为

$$
c_n=\dfrac{\Delta k}{\sqrt{2\pi}}\,\hat f_L(k_n),
\qquad k_n=n\Delta k.
$$

因此在级数合成式 $\sum_n c_n\mathrm{e}^{\mathrm{i}k_nx}$ 中，每项已经带有宽度 $\Delta k$．把这项宽度认作积分的步长，就能看到逆积分的归一化从哪里来．

<span id="12-时间---角频率对标形式"></span>

### 时间变量与角频率 {#temporal-fourier}

本文对时间 $t$ 作变换时沿用同一组正负号，并把归一化因子集中在逆变换中．固定角频率 $\omega$ 对 $t$ 积分，得到 $F(\omega)$．

$$
F(\omega)=\int_{\mathbb R} f(t)\,\mathrm{e}^{-\mathrm{i}\omega t}\,\mathrm{d}t,
\qquad
f(t)=\dfrac{1}{2\pi}\int_{\mathbb R} F(\omega)\,\mathrm{e}^{\mathrm{i}\omega t}\,\mathrm{d}\omega.
$$

角频率以弧度每秒计量．若另一份资料用 $\mathrm{e}^{-\mathrm{i}\omega t}$ 合成时域波形，其角频率变量与本文相差一个负号．套用微分公式或卷积公式前，应先核对所用的核和归一化，否则会改变导数乘子的符号或卷积的系数．

<span id="2-傅里叶变换的核心运算性质"></span>

## 导数、平移与尺度 {#fourier-transform-properties}

设 $f$ 光滑且衰减得足够快，使积分收敛且边界项为零．对 $f'$ 作空间傅里叶变换时，分部积分把导数移到指数核上．指数核的导数给出 $-\mathrm{i}k$，分部积分再添一个负号，所以

$$
\widehat{f'}(k)=\mathrm{i}k\,\hat f(k),
\qquad
\widehat{f^{(n)}}(k)=(\mathrm{i}k)^n\,\hat f(k).
$$

时间变换的正向核也带负号，因此时间导数的乘子是 $\mathrm{i}\omega$．如果要把非零初值保留为代数方程的边界项，可以使用[单边拉普拉斯变换](./laplace-transform.md#laplace-initial-values)．

在空间积分中换元 $u=x-x_0$，平移就变成相位因子．换元 $u=ax$ 时，积分元带来 $1/|a|$，绝对值来自把积分方向重新排成从负无穷到正无穷．

$$
\widehat{f(x-x_0)}(k)=\mathrm{e}^{-\mathrm{i}kx_0}\hat f(k),\qquad
\widehat{f(ax)}(k)=\dfrac{1}{|a|}\hat f(k/a)\quad (a\ne0).
$$

对平方可积的函数，傅里叶变换可按平方平均意义定义．在空间的对称归一化下，普朗歇尔等式给出

$$
\int_{\mathbb R}|f(x)|^2\,\mathrm{d}x=\int_{\mathbb R}|\hat f(k)|^2\,\mathrm{d}k.
$$

<span id="3-卷积定理convolution-theorem"></span>
<span id="3-卷积定理-convolution-theorem"></span>
<span id="定理陈述"></span>

## 卷积定理 {#fourier-convolution}

设 $f$ 和 $g$ 都绝对可积．卷积把每个源点 $\xi$ 的权重 $f(\xi)$ 乘上平移到该源点的波形 $g(x-\xi)$，再对 $\xi$ 积分．

$$
(f*g)(x)=\int_{\mathbb R} f(\xi)g(x-\xi)\,\mathrm{d}\xi.
$$

对卷积作傅里叶变换时，可以交换积分顺序．内层以 $y=x-\xi$ 换元后，指数核的相位拆成 $k\xi$ 和 $ky$，积分就分成了两个因子．

$$
\begin{aligned}
\widehat{f*g}(k)
&=\dfrac{1}{\sqrt{2\pi}}
\left[\int_{\mathbb R}f(\xi)\,\mathrm{e}^{-\mathrm{i}k\xi}\,\mathrm{d}\xi\right]
\left[\int_{\mathbb R}g(y)\,\mathrm{e}^{-\mathrm{i}ky}\,\mathrm{d}y\right]\\
&=\sqrt{2\pi}\,\hat f(k)\hat g(k).
\end{aligned}
$$

在函数及其变换均光滑且迅速衰减的情形，逆用该式可得 $\widehat{fg}=(\hat f*\hat g)/\sqrt{2\pi}$．

对线性且性质不随起始时刻改变的系统，给定输入 $x(t)$ 和系统的单位冲激响应 $h(t)$，零初始状态的输出为 $y=h*x$．本文的时间正变换没有归一化系数，所以在相应变换存在时 $Y(\omega)=H(\omega)X(\omega)$．如果要用实测的输入和输出计算 $H$，只有 $X(\omega)\ne0$ 的频率才能作除法．[受迫 RLC 电路](./laplace-transform.md#causal-green-function)展示了如何先求单位冲激响应，再叠加出任意输入的响应．

<span id="4-高斯波包与海森堡heisenberg不确定性原理"></span>
<span id="4-高斯波包与海森堡不确定性原理"></span>

## 高斯振幅与概率宽度 {#gaussian-uncertainty}

用 $f_a(x)=\exp[-x^2/(2a^2)]$ 描述一个居中的高斯振幅，其中 $a>0$ 是长度．为求它的变换，可以先对 $\hat f_a(k)$ 求导．对核求导会在积分中带出 $-\mathrm{i}x$，而 $x f_a(x)=-a^2 f_a'(x)$，所以

$$
\dfrac{\mathrm{d}\hat f_a}{\mathrm{d}k}
=-\mathrm{i}\,\widehat{xf_a}
=\mathrm{i}a^2\widehat{f_a'}
=-a^2 k\hat f_a.
$$

由高斯积分可知 $\hat f_a(0)=a$，解这个一阶方程便得 $\hat f_a(k)=a\exp(-a^2k^2/2)$．如果把振幅写成 $\exp[-k^2/(2b^2)]$ 的形状，波数宽度参数就是 $b=1/a$．

要算位置和波数的标准差，应先把波函数归一化，再对振幅取模平方．取 $\psi(x)=(\pi a^2)^{-1/4}f_a(x)$，则两种表象的概率密度为

$$
|\psi(x)|^2=\dfrac{\mathrm{e}^{-x^2/a^2}}{\sqrt{\pi}\,a},
\qquad
|\hat\psi(k)|^2=\dfrac{a}{\sqrt{\pi}}\,\mathrm{e}^{-a^2 k^2}.
$$

把概率密度的指数和标准高斯形式 $\exp[-x^2/(2\sigma^2)]$ 比较，可读出 $\Delta x=a/\sqrt{2}$、$\Delta k=1/(\sqrt{2}\,a)$．所以概率标准差的乘积为 $1/2$．如果直接拿振幅宽度 $a$、$b$ 相乘，结果会大一倍．

如果归一化波包的位置和波数标准差都有限，海森堡不等式也给出这个下限．以光滑且迅速衰减的波包为例，可以先平移位置坐标，再乘一个线性相位，使两个均值都为零．由分部积分和柯西–施瓦茨不等式，

$$
1=-2\operatorname{Re}\int_{\mathbb R} x\,\overline{\psi(x)}\,\psi'(x)\,\mathrm{d}x
\le 2\|x\psi\|_2\|\psi'\|_2.
$$

第一项范数就是 $\Delta x$．由导数的傅里叶乘子与普朗歇尔等式，$\|\psi'\|_2=\|k\hat\psi\|_2=\Delta k$，于是 $\Delta x\,\Delta k\ge1/2$．

<span id="52-量子力学坐标表象与动量表象"></span>

### 坐标表象与动量表象

按动量 $p=\hbar k$ 换变量时，概率应满足 $|\phi(p)|^2\,\mathrm{d}p=|\hat\psi(k)|^2\,\mathrm{d}k$．因为 $\mathrm{d}p=\hbar\,\mathrm{d}k$，动量波函数还须带上因子 $1/\sqrt{\hbar}$．

$$
\phi(p)=\dfrac{1}{\sqrt{\hbar}}\hat\psi(p/\hbar)
=\dfrac{1}{\sqrt{2\pi\hbar}}\int_{\mathbb R}\psi(x)\,\mathrm{e}^{-\mathrm{i}px/\hbar}\,\mathrm{d}x.
$$

标准差也按 $\Delta p=\hbar\,\Delta k$ 变换，所以 $\Delta x\,\Delta p\ge\hbar/2$，上述高斯波包恰好取等号．

在动量表象中，动量算符的作用是将波函数乘以 $p$．按傅里叶变换的导数性质，这相当于对坐标波函数施加 $-\mathrm{i}\hbar\,\mathrm{d}/\mathrm{d}x$．将它与位置算符 $\hat x$ 依次作用并交换次序，由乘积求导可得对易关系 $[\hat x,\hat p]=\mathrm{i}\hbar$．

## 多维空间的傅里叶变换 {#multi-dimensional-fourier}

在 $d$ 维空间中，用 $\boldsymbol r$ 表示位置矢量，用 $\boldsymbol k$ 表示波矢．每个坐标贡献一个指数因子和一个 $1/\sqrt{2\pi}$，乘起来得到

$$
\begin{aligned}
\hat f(\boldsymbol k)&=\dfrac{1}{(2\pi)^{d/2}}
\int_{\mathbb R^d} f(\boldsymbol r)\,\mathrm{e}^{-\mathrm{i}\boldsymbol k\cdot\boldsymbol r}\,\mathrm{d}^d r,\\
f(\boldsymbol r)&=\dfrac{1}{(2\pi)^{d/2}}
\int_{\mathbb R^d} \hat f(\boldsymbol k)\,\mathrm{e}^{\mathrm{i}\boldsymbol k\cdot\boldsymbol r}\,\mathrm{d}^d k.
\end{aligned}
$$

对任意一个位置分量求导，频域就乘上该方向的 $\mathrm{i}k_j$．把各方向的二阶导数相加可得 $\widehat{\nabla^2 f}=-|\boldsymbol k|^2\hat f$．卷积的证明也可沿用一维换元，归一化因子变为 $(2\pi)^{d/2}$．

<span id="5-跨模块物理应用"></span>
<span id="51-夫琅禾费单缝衍射"></span>

### 夫琅禾费单缝衍射

在夫琅禾费近似下，孔径平面的复振幅经过二维空间傅里叶变换，就给出远场复振幅的角分布，整体相位与传播因子可另行乘上．均匀照亮宽为 $w$ 的长直单缝时，可以沿垂直于缝的方向 $x$ 积分，得到与 $w\,\operatorname{sinc}(k_xw/2)$ 成正比的振幅，其中 $\operatorname{sinc} z=\sin z/z$．屏上测得的光强与这个振幅的模平方成正比．

## 半平面热扩散的初边值问题 {#heat-initial-boundary}

设薄板覆盖半平面 $y>0$，边缘 $y=0$ 始终维持在零温差，板内的热扩散系数 $D>0$ 为常量．初始温差 $u_0(x,y)$ 连续且有紧支撑，并在边缘取零．要用空间傅里叶积分求解，可以先把初始温差延拓到整个平面，再让全空间解在边缘自动取零．

先考虑 $d$ 维全空间中给定初值的热方程 $\partial_t u=D\nabla^2 u$．在每个固定的 $t$ 对 $\boldsymbol r$ 作变换，$t$ 保留为待求响应的参数．空间的拉普拉斯算子化成乘子，于是每个波矢对应的振幅满足一阶时间方程．

$$
\partial_t\hat u(\boldsymbol k,t)=-D|\boldsymbol k|^2\hat u(\boldsymbol k,t),
\qquad
\hat u(\boldsymbol k,t)=\hat u_0(\boldsymbol k)\,\mathrm{e}^{-D|\boldsymbol k|^2t}.
$$

由高斯变换逐个坐标求积，变换为 $(2\pi)^{-d/2}\mathrm{e}^{-D|\boldsymbol k|^2t}$ 的函数是

$$
K_d(\boldsymbol r,t)=\dfrac{1}{(4\pi Dt)^{d/2}}
\exp\!\left(-\dfrac{|\boldsymbol r|^2}{4Dt}\right),\qquad t>0.
$$

$K_d$ 称为热核．它的总积分为 $1$，当 $t$ 趋于零时会缩成位于原点的[狄拉克点源](./delta-function.md#delta-sifting)．乘上多维卷积的归一化因子后，$u=K_d*u_0$ 的变换恰好就是上面求得的 $\hat u$．

回到半平面，把 $u_0$ 关于 $y=0$ 作奇延拓．记 $\boldsymbol r'=(x',y')$ 为原半平面内的源点，$\boldsymbol r'_\ast=(x',-y')$ 为其镜像点．把全平面的卷积分成上下两半后，可把两半都写成对 $y'>0$ 的积分．

$$
u(\boldsymbol r,t)=\int_{y'>0}
\bigl[K_2(\boldsymbol r-\boldsymbol r',t)-K_2(\boldsymbol r-\boldsymbol r'_\ast,t)\bigr]
u_0(\boldsymbol r')\,\mathrm{d}^2r'.
$$

当 $y=0$ 时，观察点到一对镜像源点的距离相等，热核只依赖距离，所以括号内恰好相消．当 $t\to0^+$ 时，热核的卷积趋于延拓后的初始值，因此在 $y>0$ 上还原 $u_0$．如果是一根两端保持零温差的杆，允许的波数是离散的，可直接用[有限长杆的正弦展开](./fourier-series.md#fourier-series-boundary)．

<span id="heat-boundary-exercise"></span>

如果边缘改为绝热，即 $\partial_y u(x,0,t)=0$，应如何改动镜像项的符号？用热核的法向导数核对这个条件．

??? note "核对答案"
    应把减号改为加号，相当于把初始温差偶延拓．热核的 $y$ 导数为 $-(y-y')K_2/(2Dt)$，镜像项中则把 $y'$ 换为 $-y'$．代入 $y=0$ 后两个热核相等，两个系数互为相反数，所以总法向导数为零．可回到[半平面的热核积分](#heat-initial-boundary)，用相同的源点记号逐项求导．

<span id="6-学习衔接"></span>

如果要只对 $t\ge0$ 的演化作变换，并把初值显式写进变换后的方程，可继续读[单边拉普拉斯变换与初值](./laplace-transform.md#laplace-initial-values)．
