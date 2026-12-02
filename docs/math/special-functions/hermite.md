---
title: 厄米多项式与量子谐振子
status: review
author: Physics Learning Wiki Team
description: 从一维量子谐振子的薛定谔方程得到厄米多项式，解释波函数可归一化怎样限制能量，并用高斯权函数求态的归一化．
---

<span id="厄米多项式与量子谐振子"></span><span id="物理问题引入弹簧微振动的微观量子化"></span>

## 谐振子的定态方程

质量为 $m$ 的粒子在势能 $m\omega^2x^2/2$ 中运动，其中 $\omega$ 是谐振子的固有角频率．要找它的一维束缚态，定态薛定谔方程须在整条实轴上有平方可积的解．以谐振子的长度尺度 $a=\sqrt{\hbar/(m\omega)}$ 定义 $\xi=x/a$，再令 $\varepsilon=2E/(\hbar\omega)$，方程化为

$$
-\dfrac{\mathrm{d}^2\psi}{\mathrm{d}\xi^2}+\xi^2\psi
=\varepsilon\psi.
$$

当 $|\xi|$ 很大时，$\xi^2\psi$ 是方程中主要的势能项．这一步可先试探指数因子 $\mathrm{e}^{\pm \xi^2/2}$，因为它的二阶导数含 $\xi^2\mathrm{e}^{\pm\xi^2/2}$．平方可积的波函数在无穷远只能保留衰减的主指数因子．把 $\psi=\mathrm{e}^{-\xi^2/2}H(\xi)$ 精确代回方程，就得到

$$
H''-2\xi H'+2\nu H=0,\qquad \nu=\dfrac{\varepsilon-1}{2}.
$$

<span id="1-厄米微分方程与多项式解"></span>

## 幂级数与可归一化条件

令 $H(\xi)=\sum_{j=0}^{\infty}a_j\xi^j$．由于二阶导数每次把幂次降两阶，系数满足

$$
a_{j+2}=\dfrac{2(j-\nu)}{(j+1)(j+2)}a_j.
$$

这条式子分别确定了偶次支和奇次支．如果 $\nu=n$ 是非负整数，与 $n$ 同奇偶性的级数就会在第 $n$ 次截断，乘回高斯因子后可以归一化．

为了判断无穷级数给出的波函数，先把 $\psi$ 拆成偶函数和奇函数．如果 $\psi$ 平方可积，这两个分量也都必须平方可积．在任意一支非零且未截断的级数中，把系数依次记作 $b_k=a_{2k}$ 或 $b_k=a_{2k+1}$．递推式给出 $b_{k+1}/b_k\sim1/k$，所以 $k$ 足够大时，这个比值大于 $3/[4(k+1)]$．尾部的各系数可取同号，系数的下界正比于 $\mathrm{e}^{3\xi^2/4}$ 的展开系数．有限个低次项无法抵消这个指数增长，乘回 $\mathrm{e}^{-\xi^2/2}$ 也无法使它衰减．所以可归一化的态只能取恰好截断的一支．

<span id="11-罗德里格斯公式-rodrigues-formula"></span><span id="11-罗德里格斯公式rodrigues-formula"></span>

### 罗德里格斯公式

取首项系数为 $2^n$，截断得到的多项式称为物理学约定下的**厄米多项式** $H_n$．罗德里格斯公式给出

$$
H_n(\xi)=(-1)^n \mathrm{e}^{\xi^2}
\dfrac{\mathrm{d}^n}{\mathrm{d}\xi^n}\mathrm{e}^{-\xi^2}.
$$

从公式可算得 $H_0=1$、$H_1=2\xi$、$H_2=4\xi^2-2$ 和 $H_3=8\xi^3-12\xi$．再高一阶是 $H_4=16\xi^4-48\xi^2+12$．一般地，$H_n(-\xi)=(-1)^nH_n(\xi)$，而它的 $n$ 个实零点正是第 $n$ 个态的波函数节点，因为高斯因子在有限的 $\xi$ 处始终为正．

<span id="2-正交归一性与生成函数"></span><span id="21-高斯带权正交性"></span>

## 高斯带权正交性

把厄米方程乘以 $\mathrm{e}^{-\xi^2}$，左端的导数项可合成 $(\mathrm{e}^{-\xi^2}H_n')'$，特征值 $2n$ 则乘在 $\mathrm{e}^{-\xi^2}H_n$ 上．所以在整条实轴上取权函数 $w(\xi)=\mathrm{e}^{-\xi^2}$．两个归一化前的波函数相乘时，其高斯因子也正好相乘成这个权函数．

$$
\int_{-\infty}^\infty H_n(\xi)H_j(\xi)\mathrm{e}^{-\xi^2}\,\mathrm{d}\xi
=\sqrt{\pi}\,2^n n!\,\delta_{nj}.
$$

该式也可用罗德里格斯公式核对．将 $H_n(\xi)\mathrm{e}^{-\xi^2}$ 换成高斯函数的 $n$ 阶导数，再分部积分 $n$ 次．各边界项都含有高斯函数乘多项式，在无穷远消失．若 $j<n$，$H_j$ 的 $n$ 阶导数为零．当 $j=n$ 时，这个导数为 $2^n n!$，剩余积分就是 $\sqrt\pi$．交换 $n,j$ 可覆盖 $j>n$．

<span id="22-生成函数-generating-function"></span><span id="22-生成函数generating-function"></span>

### 生成函数与递推

把高斯函数 $\mathrm{e}^{-(\xi-t)^2}$ 对 $t$ 作泰勒展开，再乘 $\mathrm{e}^{\xi^2}$，每个系数都可由罗德里格斯公式认出，因此

$$
\mathrm{e}^{2\xi t-t^2}=\sum_{n=0}^\infty H_n(\xi)\dfrac{t^n}{n!}.
$$

对 $t$ 求导并对照同次幂，得到 $H_{n+1}=2\xi H_n-2nH_{n-1}$．用同样的方法对 $\xi$ 求导，得到 $H_n'=2nH_{n-1}$．这两条关系适用于 $n\ge1$，可以结合 $H_0=1$ 和 $H_1=2\xi$ 逐阶计算．

<span id="3-物理皇冠量子谐振子能级与零点能"></span>

## 能级与归一化波函数

在能量参数中取 $\nu=n$，并用 $\mathrm{d}x=a\,\mathrm{d}\xi$ 将高斯带权正交式换回 $x$，得到

$$
E_n=\left(n+\dfrac12\right)\hbar\omega,\qquad
\psi_n(x)=\dfrac{H_n(x/a)}{\sqrt{a\sqrt\pi\,2^n n!}}
\mathrm{e}^{-x^2/(2a^2)},\qquad n=0,1,2,\ldots .
$$

势能零点设在 $x=0$．基态在原点附近有有限宽度 $\Delta x=a/\sqrt2$，也有非零的动量展宽 $\Delta p=\hbar/(\sqrt2 a)$．基态的平均势能与平均动能各为 $\hbar\omega/4$，合起来就是零点能 $\hbar\omega/2$．

量子谐振子的产生算符 $(\xi-\mathrm{d}/\mathrm{d}\xi)/\sqrt{2}$ 作用于波函数时，导数也作用于高斯因子，留下的多项式组合为 $2\xi H_n-H_n'=H_{n+1}$．因此它把第 $n$ 个定态变成第 $n+1$ 个定态的倍数．

<span id="4-学习衔接"></span>

在[氢原子束缚态](./laguerre.md)中，波函数也要用可归一化条件筛选，但径向积分的微元变成 $r^2\mathrm{d}r$，原点行为也要单独判定．
