---
title: 连带拉盖尔多项式与氢原子束缚态
status: review
author: Physics Learning Wiki Team
description: 用原点和无穷远的条件筛选库仑径向方程的解，推导氢原子的束缚态能级并区分多项式权函数与波函数归一化测度．
---

<span id="连带拉盖尔多项式与氢原子束缚态"></span><span id="物理问题引入为什么氢原子的能级严格正比于--1n2"></span>

## 库仑势中的径向方程

设氢原子的电子和质子只通过库仑势相互作用，并采用非相对论薛定谔方程．在质心系中，相对运动的质量为约化质量 $\mu$，势能为 $-g/r$，其中 $g=\mathrm{e}^2/(4\pi\varepsilon_0)$，$r$ 是电子到质子的距离．将定态波函数写成 $R(r)Y_\ell^m(\theta,\phi)$，角向部分由[球谐函数](./spherical-harmonics.md)给出．

<span id="1-径向薛定谔方程与物理渐近剥离"></span>

束缚态的能量 $E<0$．令 $\kappa=\sqrt{-2\mu E}/\hbar$、$\rho=2\kappa r$ 和 $\lambda=\mu g/(\hbar^2\kappa)$，径向方程化为

$$
R''+\dfrac{2}{\rho}R'
+\left[\dfrac{\lambda}{\rho}-\dfrac14-\dfrac{\ell(\ell+1)}{\rho^2}\right]R=0,
$$

其中撇号对 $\rho$ 求导．在原点附近，代入 $R\sim \rho^s$ 可得到 $s(s+1)=\ell(\ell+1)$．通常的三维库仑哈密顿算符要求原点处 $rR(r)\to0$，因此选取 $s=\ell$．

当 $\ell=0$ 时，$R\sim1/r$ 的解在原点附近也能平方积分，但对 $1/r$ 取拉普拉斯会在原点产生点源．方程中的库仑势项无法抵消这个点源，所以平方可积的条件要和原点的边界条件同时使用．

在 $\rho$ 很大时，常数项 $-1/4$ 给出指数因子 $\mathrm{e}^{\pm \rho/2}$．束缚态需要在无穷远衰减，因此可以先提出 $\mathrm{e}^{-\rho/2}$ 以及原点行为的因子 $\rho^\ell$．令 $R=\rho^\ell \mathrm{e}^{-\rho/2}v(\rho)$ 并精确代入径向方程，得到

$$
\rho v''+(\alpha+1-\rho)v'+pv=0,\qquad
\alpha=2\ell+1,\quad p=\lambda-\ell-1.
$$

<span id="2-连带拉盖尔微分方程与级数截断"></span>

## 连带拉盖尔方程与级数截断

上式称为连带拉盖尔方程．原点正则支可以取 $v(\rho)=\sum_{j=0}^\infty a_j\rho^j$，代回得到

$$
a_{j+1}=\dfrac{j-p}{(j+1)(j+\alpha+1)}\,a_j.
$$

递推式只有在 $p=0,1,2,\ldots$ 时才会截断．如果级数不截断，$(j-p)/(j+\alpha+1)$ 趋于 $1$ 会使足够大的 $j$ 满足 $a_{j+1}/a_j>3/[4(j+1)]$．此时尾部各系数同号，且它们的绝对值有下界，此下界正比于 $\mathrm{e}^{3\rho/4}$ 的展开系数．有限个低次项无法抵消这个指数增长，乘回 $\mathrm{e}^{-\rho/2}$ 后也无法归一化．因此 $p$ 必须取非负整数，正则支随之成为多项式．

在标准归一化下，这个多项式写成 $L_p^{(\alpha)}$．它有 $p$ 个正零点，因此 $p$ 也等于径向节点数 $n_r$．令主量子数 $n=p+\ell+1$，则 $n=1,2,\ldots$ 且 $\ell=0,1,\ldots,n-1$．给定 $n$ 后，每取高一阶的 $\ell$，径向节点就少一个．

<span id="3-罗德里格斯公式与正交性质"></span><span id="31-罗德里格斯表示式"></span>

## 罗德里格斯公式

将连带拉盖尔方程的正自变量记为 $x$．对 $\alpha>-1$ 和非负整数 $p$，标准的**连带拉盖尔多项式**定义为

$$
L_p^{(\alpha)}(x)=\dfrac{x^{-\alpha}\mathrm{e}^x}{p!}
\dfrac{\mathrm{d}^p}{\mathrm{d}x^p}\left(x^{p+\alpha}\mathrm{e}^{-x}\right).
$$

普通拉盖尔多项式 $L_p(x)$ 对应 $\alpha=0$．当 $\alpha=k$ 是非负整数时，可由更高阶的普通拉盖尔多项式求导，得到 $L_p^{(k)}=(-1)^k\mathrm{d}^kL_{p+k}/\mathrm{d}x^k$．

<span id="32-带权正交性"></span>

## 多项式的带权正交性

将连带拉盖尔方程乘以 $x^\alpha \mathrm{e}^{-x}$ 后，导数项可合成 $(x^{\alpha+1}\mathrm{e}^{-x}v')'$．因此固定 $\alpha$ 时，多项式在 $[0,\infty)$ 上的正交权函数是 $x^\alpha \mathrm{e}^{-x}$．分部积分时，边界项在零点由 $\alpha+1>0$ 保证消失，在无穷远则由指数因子消去．平方范数为

$$
\int_0^\infty L_p^{(\alpha)}(x)L_q^{(\alpha)}(x)
\,x^\alpha \mathrm{e}^{-x}\,\mathrm{d}x
=\dfrac{\Gamma(p+\alpha+1)}{p!}\,\delta_{pq}.
$$

这个积分将用于波函数归一化．由于三维体积微元中另有径向因子 $r^2$，归一化会在多项式的权函数之外多乘一个无量纲半径．

<span id="4-物理皇冠玻尔能级与电子轨道云"></span>

## 能级与径向节点

级数截断要求 $\lambda=p+\ell+1=n$．定义约化质量所对应的长度 $a_\mu=\hbar^2/(\mu g)$，便有 $\kappa=1/(na_\mu)$，因此

$$
E_n=-\dfrac{\hbar^2\kappa^2}{2\mu}
=-\dfrac{\mu g^2}{2\hbar^2 n^2}.
$$

当 $n$ 增大时，能量从下方趋近于电离阈值 $E=0$．在这个库仑模型中，$E_n$ 只含 $n$，因此同一个 $n$ 下具有不同 $\ell,m$ 的态有相同的能量．

<span id="氢原子的完整三维归一化定态波函数"></span>

### 归一化径向波函数

设 $\rho=2r/(na_\mu)$．三维归一化要求 $\int_0^\infty |R_{n\ell}(r)|^2 r^2\,\mathrm{d}r=1$，因为球谐函数的平方积分已经等于 $1$．把 $R_{n\ell}\propto\rho^\ell \mathrm{e}^{-\rho/2}L_p^{(\alpha)}(\rho)$ 代入后，积分中的权函数是 $\rho^{2\ell+2}\mathrm{e}^{-\rho}=\rho\cdot \rho^\alpha \mathrm{e}^{-\rho}$．利用递推式

$$
xL_p^{(\alpha)}=(2p+\alpha+1)L_p^{(\alpha)}
-(p+1)L_{p+1}^{(\alpha)}-(p+\alpha)L_{p-1}^{(\alpha)}
$$

可把多出的 $\rho$ 乘入其中一个多项式，其中 $L_{-1}^{(\alpha)}=0$．正交性使不同阶的两项消失，积分因此为 $(2p+\alpha+1)\Gamma(p+\alpha+1)/p!=2n(n+\ell)!/(n-\ell-1)!$．再加上变换 $r^2\,\mathrm{d}r=(na_\mu/2)^3\rho^2\,\mathrm{d}\rho$ 的比例，取正的实归一化因子后，得到

$$
R_{n\ell}(r)=
\left(\dfrac{2}{na_\mu}\right)^{3/2}
\sqrt{\dfrac{(n-\ell-1)!}{2n(n+\ell)!}}
\,\rho^\ell \mathrm{e}^{-\rho/2}L_{n-\ell-1}^{(2\ell+1)}(\rho).
$$

完整空间波函数是 $\psi_{n\ell m}=R_{n\ell}Y_\ell^m$．在 $r$ 到 $r+\mathrm{d}r$ 的球壳内找到电子的概率为 $r^2|R_{n\ell}(r)|^2\,\mathrm{d}r$．$R_{n\ell}$ 在正半径上的 $n-\ell-1$ 个零点对应概率为零的节点球面．

<span id="5-学习衔接"></span>

对基态 $n=1,\ell=0$，$L_0^{(1)}=1$．核对归一化常数后，求哪个半径对应最大的径向概率密度．

??? note "核对基态的径向概率"
    代入公式得到 $R_{10}(r)=2a_\mu^{-3/2}\mathrm{e}^{-r/a_\mu}$．径向概率密度为 $4r^2a_\mu^{-3}\mathrm{e}^{-2r/a_\mu}$，在 $r=a_\mu$ 处最大．靠近原点时，球壳的面积随 $r^2$ 趋于零，所以径向概率密度也趋于零．
