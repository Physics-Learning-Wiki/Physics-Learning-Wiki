---
status: review
author: Physics Learning Wiki Team
description: 从线性振子出发求二阶常系数方程，使用初值选出运动，辨认位移共振条件与朗斯基行列式的用途．
---

## 二阶常系数线性微分方程

<a id="物理问题引入为什么物理学到处都是二阶微分方程"></a>

取位移为 $x(t)$ 的弹簧振子，令 $x=0$ 为平衡位置．如果回复力为 $-kx$，阻力为 $-b\dot{x}$，再施加周期驱动力 $F_0\cos(\omega t)$，牛顿第二定律给出

$$
\ddot{x}+2\gamma\dot{x}+\omega_0^2x=\dfrac{F_0}{m}\cos(\omega t),
\qquad
\gamma=\dfrac{b}{2m},\qquad
\omega_0=\sqrt{\dfrac{k}{m}}.
$$

取 $m>0$、$k>0$、$b\ge0$，其中 $\omega_0$ 是无阻尼振子的固有角频率．方程是二阶的，因为力给出的是位置的二阶时间导数．要确定这次运动，需给出某一时刻的位移和速度．

## 1. 齐次线性方程与解的结构理论

一般的二阶线性方程可写成

$$
y''+P(x)y'+Q(x)y=f(x).
$$

此处 $x$ 是通用自变量，方程的两边都定义在一个区间上，$P$、$Q$ 和 $f$ 连续．

### 1.1 叠加原理

设 $y_1,y_2$ 是齐次方程的两个线性无关解，则齐次通解是 $y_{\mathrm h}=C_1y_1+C_2y_2$．如果 $y_{\mathrm p}$ 是原非齐次方程的任一解，$y_{\mathrm p}+y_{\mathrm h}$ 就给出其通解．这是因为两个解的差满足齐次方程，任意一个非齐次解都可这样写．

<a id="12-朗斯基行列式-wronskian"></a><a id="12-朗斯基行列式wronskian"></a>

### 1.2 朗斯基行列式

两个齐次解的**朗斯基行列式**定义为

$$
W(y_1,y_2)(x)=
\begin{vmatrix}
y_1 & y_2\\
y_1' & y_2'
\end{vmatrix}
=y_1y_2'-y_1'y_2.
$$

用 $y_{\mathrm h}(x_0)$ 和 $y_{\mathrm h}'(x_0)$ 求 $C_1,C_2$ 时，$W(x_0)$ 正是这组二元线性方程的行列式．如果 $W(x_0)=0$，则有一组非全零的系数使组合解的值和导数都为零．由齐次初值问题的唯一性，这个组合解在区间上恒为零，所以原来的两个解线性相关．因此，只要 $W$ 在区间内某一点非零，两个解就线性无关，可以用来匹配任意的两项初值．

## 2. 二阶常系数齐次微分方程与特征方程法

撤去驱动力后，可以试探 $x(t)=\mathrm{e}^{rt}$．求导只会引入 $r$ 的幂次，因此原方程化为特征方程 $r^2+2\gamma r+\omega_0^2=0$．两根为

$$
r_{1,2}=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}.
$$

由根的形式可以直接写出一组齐次解．

<a id="21-欠阻尼-underdampinggamma--omega_0gamma-"></a>
<a id="21-欠阻尼-underdampinggamma--omega_0"></a><a id="21-欠阻尼underdampinggamma--omega_0"></a>

### 2.1 欠阻尼

当 $0\le\gamma<\omega_0$ 时，特征根为 $-\gamma\pm\mathrm{i}\omega_{\mathrm d}$，其中 $\omega_{\mathrm d}=\sqrt{\omega_0^2-\gamma^2}$．将两个复指数解组合成实解，可得

$$
x(t)=\mathrm{e}^{-\gamma t}
\big[A\cos(\omega_{\mathrm d}t)+B\sin(\omega_{\mathrm d}t)\big].
$$

在有阻尼的情形，振荡的振幅包络按 $\mathrm{e}^{-\gamma t}$ 衰减．

<a id="22-过阻尼-overdampinggamma--omega_0gamma--omega_0"></a>
<a id="22-过阻尼-overdampinggamma--omega_0"></a><a id="22-过阻尼overdampinggamma--omega_0"></a>

### 2.2 过阻尼

当 $\gamma>\omega_0$ 时，设 $\beta=\sqrt{\gamma^2-\omega_0^2}$．两个特征根为互异的负实数，所以

$$
x(t)=C_1\mathrm{e}^{-(\gamma-\beta)t}+C_2\mathrm{e}^{-(\gamma+\beta)t}.
$$

解由两个衰减指数相加．若 $C_1,C_2$ 异号，解可以穿过平衡位置一次，因为把 $x(t)=0$ 除以衰减较慢的指数后，方程只剩一个单调指数和一个常数．

<a id="23-临界阻尼-critical-dampinggamma--omega_0gamma--omega_0"></a>
<a id="23-临界阻尼-critical-dampinggamma--omega_0"></a><a id="23-临界阻尼critical-dampinggamma--omega_0"></a>

### 2.3 临界阻尼

当 $\gamma=\omega_0$ 时，$-\gamma$ 是重根．取 $x(t)=\mathrm e^{-\gamma t}v(t)$ 代回齐次方程，含 $v$ 与 $v'$ 的项正好抵消，得到 $v''=0$．因此

$$
x(t)=(C_1+C_2t)\mathrm{e}^{-\gamma t}.
$$

从 $x(0)=x_0$、$\dot x(0)=0$ 出发，此式给出 $C_1=x_0$、$C_2=\gamma x_0$．若 $x_0>0$，随后速度为 $-\gamma^2x_0t\mathrm e^{-\gamma t}$，也就是从初始位置单调趋向零．

???+ tip "临界阻尼的物理工程意义"
    对固定的 $\omega_0$，过阻尼解中较慢的指数衰减率为 $\gamma-\sqrt{\gamma^2-\omega_0^2}$，小于 $\omega_0$．所以对含有这种慢衰减项的运动，改用临界阻尼可以减弱长时间的拖尾．

**练习**　仍取临界阻尼，从 $x(0)=x_0>0$ 出发，初速度改为 $\dot x(0)=-2\omega_0x_0$．何时经过平衡位置？

??? note "核对解答"
    由 $\dot x(0)=C_2-\omega_0C_1$ 得 $C_2=-\omega_0x_0$．因此 $x(t)=x_0(1-\omega_0t)\mathrm{e}^{-\omega_0t}$，在 $t=1/\omega_0$ 穿过平衡位置．

## 3. 非齐次受迫振动与共振现象

在 $\gamma>0$ 的周期驱动问题中，齐次部分会随时间衰减．长期保留下来的稳态响应具有外力的角频率 $\omega$．把外力写成复指数的实部，试取特解为 $\mathrm{Re}(\tilde A\mathrm{e}^{\mathrm{i}\omega t})$，便得到

$$
\tilde A=\dfrac{F_0/m}{\omega_0^2-\omega^2+2\mathrm{i}\gamma\omega},
\qquad
A(\omega)=|\tilde A|=\dfrac{F_0/m}
{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}.
$$

这里 $F_0>0$，$A(\omega)$ 为位移振幅．如果知道初始位移和速度，可以再用它们选出齐次部分的两个系数．

<a id="位移共振-amplitude-resonance"></a><a id="位移共振amplitude-resonance"></a>

### 位移共振

对 $\omega$ 求振幅平方的分母的导数，得到 $4\omega(\omega^2-\omega_0^2+2\gamma^2)$．只有 $0<\gamma<\omega_0/\sqrt{2}$ 才存在正的峰值角频率

$$
\omega_{\mathrm r}=\sqrt{\omega_0^2-2\gamma^2}.
$$

若 $\gamma$ 达到或超过 $\omega_0/\sqrt{2}$，振幅的最大值出现在 $\omega=0$，也就是恒力对应的静态位移．当 $\gamma\ll\omega_0$ 时，峰位接近 $\omega_0$，峰高近似为 $F_0/(2m\gamma\omega_0)$．若把阻尼完全去掉并取 $\omega=\omega_0$，直接代入可验证特解为 $(F_0/2m\omega_0)t\sin(\omega_0t)$，振幅随时间增长．

## 4. 学习衔接

[经典力学中的线性振动](../../mechanics/oscillation-wave/linear-oscillation.md)进一步解释了阻尼、能量衰减和不同的共振峰．[幂级数解法](./series-solution.md)处理一些系数随自变量变化的方程．在[分离变量法](./separation-of-variables.md)中，固定弦的空间函数和时间函数也分别满足二阶常系数方程．
