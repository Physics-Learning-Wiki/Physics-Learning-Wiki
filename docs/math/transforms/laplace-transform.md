---
status: review
author: Physics Learning Wiki Team
title: 拉普拉斯变换
description: 从单边拉普拉斯变换的收敛半平面和初值项出发，沿 Bromwich 线用留数反演，并求解 RLC 电路的放电和受迫响应．
page_id: math.transforms.laplace-transform
prerequisites:
  - differential-equation
learning_objectives:
  - id: math.transforms.laplace-transform.laplace-inversion
    title: 由反演积分求时域响应
    anchor: laplace-inversion
assessments:
  - set: math.mathematical-methods.practice-transforms
    placement: footer
---

<span id="拉普拉斯变换"></span>
<span id="物理问题引入为什么初值动力学问题需要拉普拉斯变换"></span>

电容器带电时合上回路开关，电荷随后怎样变化？列出电路方程后，求解时需要用到开关刚合上时的电荷与电流．单边拉普拉斯变换对开关合上后的时间积分，导数的变换就会在积分下限留下初始值．

<span id="1-单边拉普拉斯变换定义"></span>
<span id="收敛域region-of-convergence-roc"></span>
<span id="收敛域-region-of-convergence-roc"></span>

## 单边变换与收敛半平面 {#laplace-definition}

把研究的起始时刻选为 $t=0$．固定复变量 $s=\sigma+\mathrm{i}\omega$，单边拉普拉斯变换对 $t\ge0$ 的波形积分．

$$
F(s)=\mathcal{L}[f](s)
=\int_0^\infty f(t)\,\mathrm{e}^{-st}\,\mathrm{d}t.
$$

设 $f$ 在有限区间上分段连续，且当 $t$ 足够大时 $|f(t)|\le M\mathrm{e}^{\alpha t}$，其中 $M>0$、$\alpha$ 为常数．如果 $\operatorname{Re}s>\alpha$，核中的 $\mathrm{e}^{-\sigma t}$ 会使乘积绝对可积．这给出了一个可用的收敛半平面．例如阶跃信号在 $t>0$ 时恒等于 $1$，取 $\sigma>0$ 后，就可以直接积出 $F(s)=1/s$．在给定的竖线上，$F(\sigma+\mathrm{i}\omega)$ 也就是用 $\mathrm{e}^{-\sigma t}$ 加权后的因果信号的[时间傅里叶变换](./fourier-transform.md#temporal-fourier)．

<span id="2-皇冠性质初始条件自动代入"></span>
<span id="一阶导数变换"></span>
<span id="二阶导数变换"></span>

## 导数变换中的初值 {#laplace-initial-values}

设 $f$ 在 $t>0$ 连续可导，$f$ 和 $f'$ 在 $0^+$ 有有限的极限，在无穷远至多指数增长．这样，两个积分可在同一右半平面内收敛．对一阶导数分部积分时，无穷远的边界项因指数衰减为零，下边界给出 $-f(0^+)$．

$$
\begin{aligned}
\mathcal{L}[f'](s)
&=\bigl[f(t)\,\mathrm{e}^{-st}\bigr]_{0^+}^{\infty}
  +s\int_0^\infty f(t)\,\mathrm{e}^{-st}\,\mathrm{d}t\\
&=sF(s)-f(0^+).
\end{aligned}
$$

如果 $f'$ 也满足上述条件，对它再使用一次这条公式，便有

$$
\mathcal{L}[f''](s)=s^2F(s)-s f(0^+)-f'(0^+).
$$

如果要从开关动作之前跟踪到之后，可以把开关产生的冲激写进方程．例如，给 $f$ 乘上单位阶跃 $\Theta(t)$ 后再取分布导数，会从[阶跃的导数](./delta-function.md#delta-scaling)得到额外的 $f(0^+)\delta(t)$．表中的单边冲激变换把 $t=0$ 的冲激全计入，等价于分布积分从 $0^-$ 开始．

<span id="3-常见物理函数的拉普拉斯变换对"></span>

## 常用变换对

表中以 $a>0$、$\Omega>0$ 为常量．阶跃函数 $\Theta(t)$ 在 $t>0$ 时为 $1$，在 $t<0$ 时为 $0$．

| 时域信号 | $F(s)$ | 绝对收敛范围 |
| --- | --- | --- |
| $\delta(t-\tau)$，$\tau\ge0$ | $\mathrm{e}^{-s\tau}$ | 全复平面 |
| $\Theta(t)$ | $\dfrac{1}{s}$ | $\operatorname{Re}s>0$ |
| $\mathrm{e}^{-at}\Theta(t)$ | $\dfrac{1}{s+a}$ | $\operatorname{Re}s>-a$ |
| $\sin(\Omega t)\Theta(t)$ | $\dfrac{\Omega}{s^2+\Omega^2}$ | $\operatorname{Re}s>0$ |
| $\cos(\Omega t)\Theta(t)$ | $\dfrac{s}{s^2+\Omega^2}$ | $\operatorname{Re}s>0$ |
| $\mathrm{e}^{-at}\sin(\Omega t)\Theta(t)$ | $\dfrac{\Omega}{(s+a)^2+\Omega^2}$ | $\operatorname{Re}s>-a$ |

冲激一行由[筛选性](./delta-function.md#delta-sifting)直接给出．如果把一个因果波形整体延后 $\tau\ge0$，用 $u=t-\tau$ 换元后，指数核会多出 $\mathrm{e}^{-s\tau}$，其余积分保持为原来的变换．

<span id="laplace-inversion"></span>

## Bromwich 反演与留数

要从 $F(s)$ 还原 $f(t)$，先在线 $\operatorname{Re}s=c$ 上取 $c$ 使 $\mathrm{e}^{-ct}f(t)$ 在 $t\ge0$ 绝对可积．将这个加权信号在 $t<0$ 延拓为零，并对它作时间傅里叶反演，其频谱就是 $F(c+\mathrm{i}\omega)$．乘回 $\mathrm{e}^{ct}$，再用 $\mathrm{d}s=\mathrm{i}\,\mathrm{d}\omega$ 换变量，可在分段光滑信号的连续点得到 **Bromwich 反演积分**．

$$
f(t)=\lim_{T\to\infty}\dfrac{1}{2\pi\mathrm{i}}
 \int_{c-\mathrm{i}T}^{c+\mathrm{i}T}\mathrm{e}^{st}F(s)\,\mathrm{d}s.
$$

积分直线从下往上走．对以下有理变换，直线放在所有极点的右侧．如果 $F(s)$ 的解析延拓出现分支点，所用分支要与收敛半平面内的积分一致，变形时应计入绕过割线的路径积分．沿割线两侧积分的示范见[锁孔围道积分](../complex-analysis/analytic-continuation-and-branches.md#branch-cut-integral)．

考虑 $F(s)=1/[(s+a)(s+b)]$，其中 $0<a<b$．在 $t>0$ 时，取 $c>0$，把竖线截成从 $c-\mathrm{i}T$ 到 $c+\mathrm{i}T$ 的线段，再从上端沿左半圆弧回到下端．这个逆时针围道包括 $s=-a$、$s=-b$．

![Bromwich 线从下往上，沿左半圆从上端回到下端，逆时针围住两个实轴极点](./images/bromwich-contour.svg)

左半圆上满足 $\operatorname{Re}s\le c$，所以 $\lvert\mathrm{e}^{st}\rvert\le\mathrm{e}^{ct}$．当 $T$ 增大时，两个分母因子都随 $T$ 线性增大，故 $F(s)=O(T^{-2})$ 在弧上成立．弧长为 $\pi T$，弧上的积分便趋于零，只剩直线积分．因此反演积分等于两个极点的留数和．参见[留数定理](../complex-analysis/residue-calculus.md#2-留数定理-residue-theorem)．

$$
\begin{aligned}
\operatorname{Res}_{s=-a}\!\bigl(\mathrm{e}^{st}F(s)\bigr)
&=\left.\dfrac{\mathrm{e}^{st}}{s+b}\right|_{s=-a}
=\dfrac{\mathrm{e}^{-at}}{b-a},\\
\operatorname{Res}_{s=-b}\!\bigl(\mathrm{e}^{st}F(s)\bigr)
&=\left.\dfrac{\mathrm{e}^{st}}{s+a}\right|_{s=-b}
=-\dfrac{\mathrm{e}^{-bt}}{b-a}.
\end{aligned}
$$

当 $t<0$ 时改从右边闭合，弧上的指数同样有界，围道内没有极点，所以响应为零．合并可得

$$
f(t)=\Theta(t)\dfrac{\mathrm{e}^{-at}-\mathrm{e}^{-bt}}{b-a}.
$$

用表中的两个指数变换核对，所得差值除以 $b-a$ 后正好恢复 $1/[(s+a)(s+b)]$．因为 $\mathrm{e}^{-at}$ 衰减得较慢，反演所得信号的绝对收敛域为 $\operatorname{Re}s>-a$．

<span id="laplace-inversion-exercise"></span>

如果让 $b$ 与 $a$ 重合，两个简单极点会合成一个二阶极点．沿同一条反演线求 $1/(s+a)^2$ 的逆变换，并用 $b\to a$ 核对．

??? note "核对答案"
    在 $s=-a$ 处对 $\mathrm{e}^{st}$ 求一次 $s$ 导数，留数就是 $t\mathrm{e}^{-at}$，即 $t>0$ 时的结果．将 $\mathrm{e}^{-bt}$ 对 $b$ 作一阶展开后，原来结果也趋于它．回到[Bromwich 反演](#laplace-inversion)时，可沿用弧积分的衰减估计，重新计算合并后的留数．

<span id="4-物理实战rlc-暂态放电响应求解"></span>

## RLC 电路的放电 {#rlc-transient}

考虑一个由电感 $L>0$、电阻 $R>0$ 和电容 $C>0$ 串联的闭合回路．取电流的正方向为流入电容器所选极板的方向，以 $q(t)$ 表示这块极板的电荷，所以电流 $i(t)=\dot q(t)$．开关闭合后无外加电压．设 $q(0^+)=q_0$、$i(0^+)=0$，按基尔霍夫电压定律有

$$
L\ddot q+R\dot q+\dfrac{q}{C}=0.
$$

记电荷的拉普拉斯变换为 $Q(s)$．对两边变换并保留初值项后，可以解出

$$
\begin{aligned}
L(s^2Q-s q_0)+R(sQ-q_0)+\dfrac{Q}{C}&=0,\\
Q(s)&=q_0\,\dfrac{s+2\gamma}{s^2+2\gamma s+\omega_0^2},
\end{aligned}
$$

其中 $\gamma=R/(2L)$、$\omega_0=1/\sqrt{LC}$，两者的量纲都是时间的倒数．分母的根是 $-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$．欠阻尼的条件为 $0<\gamma<\omega_0$，这时两个根有共同的负实部，并且有一正一负的虚部．在临界阻尼 $\gamma=\omega_0$ 处根合为一个二重根．若继续增大 $\gamma$，根分成两个负实数，进入过阻尼情形．

下面求欠阻尼情况下的时域解．记 $\Omega=\sqrt{\omega_0^2-\gamma^2}$，将分母配方成 $(s+\gamma)^2+\Omega^2$，再把分子拆成 $s+\gamma$ 与常数 $\gamma$．这样可以分别认出带指数因子的余弦和正弦，得到

$$
q(t)=q_0\,\mathrm{e}^{-\gamma t}
 \left[\cos(\Omega t)+\dfrac{\gamma}{\Omega}\sin(\Omega t)\right],
 \qquad t\ge0.
$$

代入 $t=0$ 得到 $q_0$．求导后，来自指数和正弦的余弦项相消，电流为

$$
i(t)=-\dfrac{q_0\omega_0^2}{\Omega}\,\mathrm{e}^{-\gamma t}\sin(\Omega t).
$$

因此初始电流为零，并且 $\dot i(0^+)=-q_0/(LC)$．这符合初始时刻的回路方程，因为这时电阻压降为零，$L\dot i(0^+)$ 与 $q_0/C$ 正好相消．由于 $\gamma>0$，电荷和电流都随时间衰减到零．

<span id="5-传递函数与复平面极点稳定性"></span>

## 受迫响应与因果格林函数 {#causal-green-function}

现在给同一欠阻尼回路施加电压 $V(t)$．微分方程的右端便为 $V(t)$．先取零初值，解变换后的方程可得 $Q(s)=H(s)\mathcal{L}[V](s)$，其中

$$
H(s)=\dfrac{1}{Ls^2+Rs+1/C}.
$$

$H(s)$ 称为电压到电荷的传递函数．若电压为单位冲激 $\delta(t)$，它的变换等于 $1$，所以求 $H(s)$ 的逆变换就得到电路的单位冲激响应．由指数因子的正弦变换对可得

$$
h(t)=\dfrac{\Theta(t)}{L\Omega}\,\mathrm{e}^{-\gamma t}\sin(\Omega t).
$$

这个波形在 $t=0$ 连续，但其导数从 $0$ 跳到 $1/L$．因此对它求二阶分布导数会产生 $\delta(t)/L$，乘上电感 $L$ 就恢复单位冲激．在 $t>0$，波形满足自由方程，所以在分布意义下 $Lh''+Rh'+h/C=\delta(t)$．给电路施加冲激电压 $V(t)=J\delta(t-\tau)$ 时，系数 $J$ 就是电压的时间积分，量纲为伏秒．输入延后到 $\tau>0$ 时，响应成为 $J h(t-\tau)$，电流便在该时刻跳变 $J/L$．

由于电路的参数不随时间改变，时刻 $\tau$ 的单位冲激给出 $G(t,\tau)=h(t-\tau)$．这就是该初值问题的因果格林函数，因为它在源时刻之前为零．用 $\delta$ 的筛选性可把一般电压写成冲激的叠加．以下式子中 $t>0$，$\tau$ 扫过所有可能的源时刻．

$$
V(t)=\int_0^\infty V(\tau)\delta(t-\tau)\,\mathrm{d}\tau.
$$

将每个单位冲激替换成它产生的响应 $h(t-\tau)$，再加回初始电荷引起的自由响应 $q_{\mathrm{free}}$，便得到

$$
q(t)=q_{\mathrm{free}}(t)+\int_0^t h(t-\tau)V(\tau)\,\mathrm{d}\tau.
$$

对这个时间卷积作单边拉普拉斯变换时，令 $u=t-\tau$．在 $H$ 与 $\mathcal{L}[V]$ 都绝对收敛的半平面内，可以交换积分顺序，分别对 $\tau\ge0$ 和 $u\ge0$ 积分．指数因子随之拆成 $\mathrm{e}^{-s\tau}\mathrm{e}^{-su}$，所以卷积的变换是 $H(s)\mathcal{L}[V](s)$．这与变换域的零初值代数解一致．空间点源的同类叠加见[格林函数方法](../eigenfunction-methods/greens-function.md#12-积分卷积直接给出通解)．

由于这个电路的 $H(s)$ 的极点都在左半平面，因果响应 $h(t)$ 的指数衰减使其绝对可积．所以如果输入电压有界，零初值电荷响应也有界，其绝对值上限为电压大小的上限乘上 $\int_0^\infty|h(t)|\,\mathrm{d}t$．

<span id="6-学习衔接"></span>

从[常微分方程的初值](../differential-equations/ode-intro.md)出发，也可将同一个受迫响应写成齐次解与满足零初值的特解之和．
