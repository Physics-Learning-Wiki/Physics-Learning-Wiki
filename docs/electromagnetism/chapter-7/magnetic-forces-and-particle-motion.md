---
title: 磁力与带电粒子运动
page_id: electromagnetism.magnetostatics.chapter-7.forces-and-particle-motion
status: draft
author: Physics Learning Wiki Team
description: 从洛伦兹力求导线受力、线圈力矩与粒子回旋，并用交叉电磁场推导漂移和速度选择条件．
prerequisites:
  - electric-charge
  - electric-field
---

## 洛伦兹力

在同一惯性参考系中，电荷量为 $q$ 的粒子以速度 $\boldsymbol v$ 运动时，电场 $\boldsymbol E$ 与磁场 $\boldsymbol B$ 共同产生洛伦兹力

$$
\boldsymbol F=q(\boldsymbol E+\boldsymbol v\times\boldsymbol B)
$$

$q$ 包含电荷的正负号．判断磁力时，先用右手从速度转向磁场得到叉积方向，再对负电荷反向．例如，当速度沿 $+x$、磁场沿 $+z$ 时，$\boldsymbol v\times\boldsymbol B$ 沿 $-y$，电子的磁力沿 $+y$．

磁力在每个时刻都与瞬时速度垂直．力与速度点积给出功率，所以磁力不改变动能，合力给粒子的瞬时功率为 $q\boldsymbol E\cdot\boldsymbol v$．磁力改变的是速度方向，由此就能解释匀强磁场中的回旋．

## 载流导线的安培力

外磁场 $\boldsymbol B_{\mathrm{ext}}$ 作用在载流子上，载流子又与导体相互作用，因而整段导线会受到力．设载流子的数密度为 $n_c$、平均漂移速度为 $\boldsymbol v_d$．短导线段的截面积为 $S$、长度为 $\mathrm{d}\ell$，其内载流子数为 $n_c S\,\mathrm{d}\ell$．把这些载流子的磁力相加就得到 $\boldsymbol J\times\boldsymbol B_{\mathrm{ext}}\,S\,\mathrm{d}\ell$，因为 $\boldsymbol J=n_cq\boldsymbol v_d$．对于载流细导线，这就是安培力

$$
\mathrm{d}\boldsymbol F=I\,\mathrm{d}\boldsymbol\ell\times\boldsymbol B_{\mathrm{ext}}
$$

其中 $\mathrm{d}\boldsymbol\ell$ 沿约定电流方向．当外场在整段导线上均匀时，可以先对 $\mathrm{d}\boldsymbol\ell$ 积分．它的积分是从电流入口指向出口的位移 $\boldsymbol r_b-\boldsymbol r_a$，所以

$$
\boldsymbol F_{a\to b}=I(\boldsymbol r_b-\boldsymbol r_a)\times\boldsymbol B_{\mathrm{ext}}
$$

例如，电流 $3.0\,\mathrm A$ 沿一段弧形导线从原点流到 $(0.20\,\mathrm m,0,0)$，整段弧线处在沿 $+z$ 的 $0.50\,\mathrm T$ 匀强磁场中．端点位移沿 $+x$，故合力为 $0.30\,\mathrm N$，沿 $-y$．闭合回路的端点位移为零，因此匀强磁场对整个回路的合力为零．

平行长直导线的相互作用也可以用同一式求出．设两导线沿 $+z$ 通有电流，第二根位于第一根的 $+x$ 一侧，相距 $d$．第一根产生的磁场在第二根处沿 $+y$，所以第二根每单位长度所受的力沿 $-x$，大小是 $\mu_0 I_1 I_2/(2\pi d)$．将一根导线的电流反向，力也反向，故两根导线相斥．

## 线圈的磁矩与力矩

在匀强场中，闭合回路的合力为零，但它可能受到力矩．例如，一个线圈的两条相对边可以受到大小相同、方向相反的力，力的作用线错开就会形成力矩．对面积为 $S$ 的平面电流环，用右手四指沿电流绕行，拇指所指为面积法向 $\boldsymbol n$．磁偶极矩为 $\boldsymbol m=IS\boldsymbol n$，单位为 $\mathrm{A\,m^2}$．若 $N$ 匝共面、面积相同且电流同向，磁矩为 $NIS\boldsymbol n$．

磁矩也可以用沿回路的积分表示．取任意原点，$\tfrac12\boldsymbol r\times\mathrm{d}\boldsymbol r$ 是由原点和短线段构成的有向三角形面积．绕一周的有向面积相加就得到 $\boldsymbol m=\tfrac I2\oint\boldsymbol r\times\mathrm{d}\boldsymbol r$．计算匀强场中的力矩时，矢量三重积给出

$$
\boldsymbol\tau
=I\oint\boldsymbol r\times(\mathrm{d}\boldsymbol r\times\boldsymbol B)
=I\oint(\boldsymbol r\cdot\boldsymbol B)\,\mathrm{d}\boldsymbol r
$$

展开三重积后，含 $\oint\boldsymbol r\cdot\mathrm{d}\boldsymbol r=\tfrac12\oint\mathrm{d}(r^2)$ 的项为零．对磁矩与场的叉积应用三重积，再利用 $\oint\mathrm{d}[(\boldsymbol r\cdot\boldsymbol B)\boldsymbol r]=0$，可得

$$
\begin{aligned}
\boldsymbol m\times\boldsymbol B
&=\frac I2\oint\big[
(\boldsymbol r\cdot\boldsymbol B)\,\mathrm{d}\boldsymbol r
-(\mathrm{d}\boldsymbol r\cdot\boldsymbol B)\boldsymbol r
\big]\\
&=I\oint(\boldsymbol r\cdot\boldsymbol B)\,\mathrm{d}\boldsymbol r
=\boldsymbol\tau
\end{aligned}
$$

所以力矩大小为 $mB\sin\theta$，其中 $\theta$ 是磁矩与磁场的夹角．固定大小的磁矩在给定外场中转动时，力矩随 $\theta$ 的变化可用转动势能 $U=-\boldsymbol m\cdot\boldsymbol B$ 表示．$\theta=0$ 是势能最低的取向．

## 匀强磁场中的回旋

在无电场的匀强磁场中，取 $\boldsymbol B=B\boldsymbol e_z$，其中 $B>0$，并用非相对论运动方程．速度沿场的分量记为 $v_\parallel$，垂直于场的速度大小记为 $v_\perp$．由磁力方向可知，$v_\parallel$ 保持不变，粒子以恒定的 $v_\perp$ 在垂直于场的平面内做圆周运动．若 $v_\perp>0$，垂直平面上的向心力等于 $|q|v_\perp B$，故

$$
|q|v_\perp B=\dfrac{mv_\perp^2}{r_{\mathrm L}},
\qquad
r_{\mathrm L}=\dfrac{mv_\perp}{|q|B},
\qquad
T=\dfrac{2\pi m}{|q|B}
$$

从 $+z$ 一侧看，速度起初沿 $+x$ 的正电荷先向 $-y$ 偏转，轨迹为顺时针．加入平行速度后，圆周运动每完成一周，粒子就沿轴移动 $v_\parallel T$，因而形成螺旋线．该位移可以为负，螺距是其绝对值．初速度若完全平行于磁场，磁力为零，轨迹就是直线．

[![从正 z 方向看正电荷的回旋．初速度指向正 x，磁力指向负 y，回旋沿顺时针．](./images/positive-charge-orbit.svg)](./images/positive-charge-orbit.svg)

## 交叉电磁场中的漂移

当匀强电场与匀强磁场垂直时，可以先找出一个能使电场力和磁场力相消的速度

$$
\boldsymbol v_{\mathrm D}=\dfrac{\boldsymbol E\times\boldsymbol B}{B^2}
$$

对它与 $\boldsymbol B$ 做叉积，三重积公式给出 $\boldsymbol v_{\mathrm D}\times\boldsymbol B=-\boldsymbol E$．将速度写成 $\boldsymbol v=\boldsymbol v_{\mathrm D}+\boldsymbol u$，运动方程就化为 $m\,\mathrm{d}\boldsymbol u/\mathrm{d}t=q\boldsymbol u\times\boldsymbol B$．因此 $\boldsymbol u$ 的垂直分量按纯磁场的规律回旋，原来的回旋中心会以 $\boldsymbol v_{\mathrm D}$ 匀速横移．这个漂移速度与电荷量和质量无关，因为选取它时抵消的是同乘 $q$ 的电场项和磁场项．如果电场还有平行于 $\boldsymbol B$ 的分量，漂移公式仍适用，且粒子会受到沿轴的电场力．

例如，电场 $2.0\times10^3\,\mathrm{V/m}$ 沿 $+y$，磁场 $0.10\,\mathrm T$ 沿 $+z$．一束沿 $+x$ 射入的粒子只有在速度为 $2.0\times10^4\,\mathrm{m/s}$ 时才保持入射直线．较快的正电荷所受的磁力沿 $-y$ 且大于电场力，进入场区就会先向 $-y$ 偏转．让直线通过的粒子进入另一个纯磁场区域，就可以根据弯曲半径求它的质荷比．

漂移推导可参阅 MIT 的交叉场运动讲义，速度选择器和质谱的连续应用见 OpenStax．[MIT 16.55 讲义第 2 讲](https://ocw.mit.edu/courses/16-55-ionized-gases-fall-2014/5a4978b63c5462ae7c7233a631f5490f_MIT16_55F14_Lecture2.pdf) · [OpenStax 第 11.7 节](https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields)
