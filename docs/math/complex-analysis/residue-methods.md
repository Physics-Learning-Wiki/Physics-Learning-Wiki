---
title: 求留数：方法选择与计算
status: review
author: Physics Learning Wiki Team
description: 从奇点分类和极点阶数出发，选择洛朗展开、单极点极限、商式、高阶导数、泰勒系数或无穷远点方法计算留数．
page_id: math.complex-analysis.residue-methods
---

<a id="求留数方法选择与计算"></a>

计算留数时，可以先检查函数在待求点附近是否存在洛朗级数，再确定奇点的类型．例如，如果分母的零点被分子抵消，待求点的实际极点阶数就会降低．熟悉[洛朗展开与奇点分类](series-expansion.md)后，可用下表选择公式．

## 1. 留数究竟是哪一个系数？

若 $f$ 在 $0<|z-z_0|<r$ 内解析，则

$$
f(z)=\sum_{n=-\infty}^{\infty}a_n(z-z_0)^n,
\qquad \operatorname{Res}(f,z_0)=a_{-1}.
$$

绕 $z_0$ 一周的正向小圆积分满足

$$
\oint_C(z-z_0)^n\,\mathrm dz=
\begin{cases}2\pi i,&n=-1,\\0,&n\ne-1.\end{cases}
$$

所以计算圆周积分时，只须找负一次幂的系数 $a_{-1}$．

留数是负一次幂的系数，即使它为零，主部仍可能有其他负幂项．例如 $1/z^2$ 在原点是二阶极点，$e^{1/z^2}$ 的展开有无穷多个负偶次幂，因此原点是本性奇点．这两个函数在原点的留数都是零．

## 2. 先分类、定阶，再选方法

对商式 $P/Q$，先比较分子与分母在 $z_0$ 的零点阶数．若分别为 $p,q$，局部写成

$$
P(z)=(z-z_0)^p u(z),\quad Q(z)=(z-z_0)^q v(z),
\qquad u(z_0)v(z_0)\ne0.
$$

当 $q>p$ 时，实际极点阶数是 $q-p$；当 $q\le p$ 时可解析延拓．分母的幂次不一定等于实际极点阶数．

| 看到的结构 | 首选方法 | 使用前检查 | 专项训练 |
| --- | --- | --- | --- |
| $e^{1/z}$、$\sin(1/z)$ 等本性奇点 | 洛朗展开，匹配 $-1$ 次幂 | 必须有解析的去心邻域 | [洛朗展开](residue-exercises/laurent.md) |
| 已知一阶极点，因子容易消去 | $\lim_{z\to z_0}(z-z_0)f(z)$ | 约分后确为一阶极点 | [极限法](residue-exercises/simple-pole.md) |
| $P/Q$，且 $Q(z_0)=0,Q'(z_0)\ne0$ | $P(z_0)/Q'(z_0)$ | $P,Q$ 在该点解析；$P(z_0)=0$ 时点可去 | [商式法](residue-exercises/quotient.md) |
| 实际 $m$ 阶极点 | 求 $m-1$ 阶导数，除以 $(m-1)!$ | 消去极点后的函数解析 | [高阶极点公式](residue-exercises/higher-pole.md) |
| $g(z)/(z-z_0)^m$，$g$ 易展开 | 取 $g$ 的 $m-1$ 次泰勒系数 | $g$ 在该点解析；即使 $g(z_0)=0$ 也能取系数 | [泰勒系数法](residue-exercises/taylor.md) |
| 有理函数的全部有限留数之和 | 无穷远展开与总和定理 | 求「和」还是求「每一个」必须分清 | [无穷远点与总和](residue-exercises/infinity.md) |

高阶极点与泰勒系数两种方法都在求消去极点后的同一个系数．如果两种计算都简便，可以用它们互相核对．

对于 $1/\sin(1/z)$，极点 $1/(n\pi)$（$n\ne0$）聚于原点．任意小的去心圆盘内都有极点，所以原点没有可用于定义留数的洛朗展开．

## 3. 洛朗展开中的留数 {#3-洛朗展开只追踪能产生--1-次幂的项}

对 $z^2e^{2/z}$，有

$$
z^2e^{2/z}=\sum_{n=0}^{\infty}\dfrac{2^n}{n!}z^{2-n}.
$$

令 $2-n=-1$ 得 $n=3$，所以留数为 $2^3/3!=4/3$．无需写完全部主部，本性奇点也有确定的留数．

乘积展开时，要考虑所有能组成 $-1$ 次幂的组合．例如在 $0<|z|<1$ 内，

$$
\dfrac{e^{1/z}}{1-z}
=\left(\sum_{n=0}^{\infty}\dfrac{z^{-n}}{n!}\right)
 \left(\sum_{k=0}^{\infty}z^k\right).
$$

$k-n=-1$ 给出 $n=k+1$，因此

$$
\operatorname{Res}\left(\dfrac{e^{1/z}}{1-z},0\right)
=\sum_{k=0}^{\infty}\dfrac1{(k+1)!}=e-1.
$$

两级数在该圆环内的紧子集上一致绝对收敛，可以相乘取系数．这里有无穷多项共同贡献，不能只取 $e^{1/z}$ 中的 $1/z$ 项．

## 4. 单极点极限与商式法

对于一阶极点，写 $f(z)=h(z)/(z-z_0)$，其中 $h$ 在 $z_0$ 解析，则

$$
\operatorname{Res}(f,z_0)=h(z_0)=\lim_{z\to z_0}(z-z_0)f(z).
$$

例如

$$
\operatorname{Res}\left(\dfrac{z+2}{(z-1)(z+3)},1\right)
=\left.\dfrac{z+2}{z+3}\right|_{z=1}=\dfrac34.
$$

若 $Q(z_0)=0,Q'(z_0)\ne0$，由 $Q(z)=Q'(z_0)(z-z_0)+O((z-z_0)^2)$，得到

$$
\operatorname{Res}\left(\dfrac P Q,z_0\right)=\dfrac{P(z_0)}{Q'(z_0)}.
$$

例如 $f(z)=2z/(z^4+1)$ 的极点是 $z_k=e^{i(\pi/4+k\pi/2)}$（$k=0,1,2,3$），均为一阶极点，且

$$
\operatorname{Res}(f,z_k)=\dfrac{2z_k}{4z_k^3}=\dfrac1{2z_k^2}.
$$

$Q'(z_0)=0$ 时不能使用这个商式公式，应重新定阶．$Q'(z_0)\ne0$ 但 $P(z_0)=0$ 时，该公式仍给出留数零，不过该点是可去点而非单极点．

## 5. 高阶极点公式与泰勒系数法

若 $g(z)=(z-z_0)^m f(z)$ 在 $z_0$ 解析，将它展开为

$$
g(z)=\sum_{n=0}^{\infty}\dfrac{g^{(n)}(z_0)}{n!}(z-z_0)^n,
\qquad f(z)=\sum_{n=0}^{\infty}\dfrac{g^{(n)}(z_0)}{n!}(z-z_0)^{n-m}.
$$

因此

$$
\operatorname{Res}(f,z_0)=\dfrac{g^{(m-1)}(z_0)}{(m-1)!}
=\dfrac1{(m-1)!}\left.\dfrac{\mathrm d^{m-1}}{\mathrm dz^{m-1}}
\left[(z-z_0)^m f(z)\right]\right|_{z=z_0}.
$$

用高阶极点公式时，$m$ 通常取实际极点阶数；用系数法时，只需保证 $g$ 解析，即使 $g(z_0)=0$，取其 $m-1$ 次系数仍正确．

对 $f(z)=z^2/(z^2+1)^2$ 在 $z=i$ 的二阶极点，先消去 $(z-i)^2$：

$$
\operatorname{Res}(f,i)
=\left.\dfrac{\mathrm d}{\mathrm dz}\dfrac{z^2}{(z+i)^2}\right|_{z=i}
=\left.\dfrac{2iz}{(z+i)^3}\right|_{z=i}=-\dfrac i4.
$$

若分子更容易展开，则直接取系数．例如

$$
\dfrac{e^z}{1+z}
=\left(1+z+\dfrac{z^2}2+O(z^3)\right)
 \left(1-z+z^2+O(z^3)\right)
=1+\dfrac{z^2}2+O(z^3).
$$

所以 $e^z/[z^3(1+z)]$ 在原点的留数是 $1/2$．只展开到二次项即可．

## 6. 无穷远点：记住微分带来的负号

无穷远点的**奇点分类**看 $f(1/w)$ 在 $w=0$ 的行为；无穷远点的**留数**则必须连同微分变换，因为 $\mathrm dz=-w^{-2}\mathrm dw$：

$$
\operatorname{Res}(f,\infty)
=-\operatorname{Res}\left(\dfrac{f(1/w)}{w^2},0\right).
$$

若充分大的 $|z|$ 上的展开为 $f(z)=\cdots+c_{-1}/z+c_{-2}/z^2+\cdots$，则

$$
\operatorname{Res}(f,\infty)=-c_{-1},\qquad
\sum_{\text{有限奇点 }z_k}\operatorname{Res}(f,z_k)=c_{-1}.
$$

有理函数只有有限个有限极点，上式总可用．例如

$$
\dfrac{3z+1}{z^2-1}=\dfrac3z+\dfrac1{z^2}+O(z^{-3}),
$$

所以有限留数之和为 $3$，无穷远点留数为 $-3$．逐点计算也得 $z=1,-1$ 处分别为 $2,1$．

当 $f(z)=O(1/z)$ 时，可以用 $-\lim_{z\to\infty}zf(z)$ 求无穷远点留数，因为展开中除 $1/z$ 外的各项乘以 $z$ 后都趋于零．例如，当函数含有多项式项时，须读出展开系数．对

$$
\dfrac{z^3}{z^2+1}=z-\dfrac1z+O(z^{-3}),
$$

虽然 $zf(z)$ 发散，无穷远点留数仍是 $1$，有限留数之和为 $-1$．多项式部分不贡献 $1/z$ 系数．

如果只剩一个点的留数未知，可以用总和减去其余各点的留数．

## 7. 从求留数到求积分

先标出被积函数的奇点，再确定哪些奇点被围道包住．如果曲线是避开所有奇点的逆时针简单闭曲线，且内部除有限个孤立奇点外解析，那么

$$
\oint_C f(z)\,\mathrm dz=2\pi i\sum_{z_k\text{ 在 }C\text{ 内}}\operatorname{Res}(f,z_k)
$$

如果反向走同一围道，积分变号．对于自交或重复绕行的闭路，则用各奇点的绕数加权．把实积分补成闭路时，要估计补上的大圆弧．如果实轴上有极点，可用[凹陷围道例题](residue-calculus.md#范式四实轴奇点与凹陷围道法-indented-contours)检查小弧方向与原实积分是否收敛．

对 $e^{ipz}$，半圆的选择应让 $|e^{ip(x+iy)}|=e^{-py}$ 衰减．当 $p$ 为正数时可以在上半平面闭合，换成负参数就需要绕向下半平面并改变围道的方向．若 $p=0$，指数因子等于 $1$，大圆弧的估计只用到有理函数本身．

## 8. 自检与后续练习

- 是否先约分并确定实际阶数？例如 $\sin z/z^4$ 在原点是三阶极点．
- 是否求了 $m-1$ 阶导数，并除以 $(m-1)!$？
- 取乘积的 $a_{-1}$ 时，是否漏了其他配对项？
- 无穷远点留数是否取了 $1/z$ 系数的负值？
- 留数为零时，是否仍保留了正确的奇点分类？

先用[专项习题](residue-exercises/index.md)核对各公式的适用条件，再在[44 题综合卷](residue-exercises/comprehensive.md)中独立选方法．
