---
title: 真空电磁波的辐射压
page_id: electromagnetism.chapter-10.radiation-pressure
status: draft
author: Physics Learning Wiki Team
description: 由横向场的动量守恒求真空平面波的动量通量，计算吸收板与反射板承受的辐射压．
prerequisites:
  - poynting-vector
  - momentum
learning_objectives:
  - id: electromagnetism.chapter-10.radiation-momentum
    title: 用真空电磁波的动量收支计算辐射压
    anchor: radiation-pressure
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 真空波的动量通量

<span id="radiation-pressure"></span>

真空中的电磁波能把动量传给受照物体．靶板上单位面积受到的平均法向力称为**辐射压**．求平面靶板的压力时，需要知道每秒有多少动量从入射波送到板上，以及有多少动量被反射波或透射波带走．

先取一个可用来处理垂直入射的模型．设场只随 $x$ 和 $t$ 变化，电场沿 $y$，磁场沿 $z$，再用总电流 $\boldsymbol J$ 表示电荷的运动，包括靶板中的响应电流．用 $\boldsymbol E,\boldsymbol B$ 和总源写成的旋度方程给出

$$
\partial_t B_z=-\partial_x E_y,\qquad
-\partial_x B_z=\mu_0 J_y+\mu_0\varepsilon_0\partial_t E_y.
$$

电磁场对单位体积内电荷的洛伦兹力为 $\boldsymbol f=\rho\boldsymbol E+\boldsymbol J\times\boldsymbol B$．给定的电场沿 $y$，所以力的 $x$ 分量来自磁场，等于 $J_yB_z$．先用第二个旋度方程消去 $J_y$，再将 $B_z\partial_t E_y$ 展开为 $\partial_t(E_yB_z)-E_y\partial_t B_z$．用第一个旋度方程代入 $\partial_t B_z$ 后，整个力密度可以写成两个偏导数．

$$
\begin{aligned}
f_x=J_yB_z
&=-\dfrac{B_z}{\mu_0}\partial_x B_z-\varepsilon_0 B_z\partial_t E_y\\
&=-\partial_x\!\left(\dfrac{B_z^2}{2\mu_0}
                    +\dfrac{\varepsilon_0E_y^2}{2}\right)
  -\partial_t(\varepsilon_0 E_yB_z).
\end{aligned}
$$

因此可以写成 $\partial_t g_x+\partial_x u=-f_x$，其中 $g_x=\varepsilon_0E_yB_z=S_x/c^2$．对一段固定的柱形区域积分，内部 $x$ 方向的场动量会在有动量通过两个端面、或者场对物体施加 $x$ 方向的力时改变．上式中 $g_x$ 是场的动量密度，$u$ 是 $x$ 方向动量通过垂直于轴线的端面时的通量密度．

对单个沿 $+x$ 行进的真空平面波，[平面波的能流](./electromagnetic-energy.md#wave-intensity)给出 $S_x=cu$．因此场动量密度为 $g_x=u/c$，平均动量通量密度为 $\mathcal I/c$，其中 $\mathcal I$ 是波的强度．同样的关系也可写成 $\Delta p=\Delta W/c$，其中 $\Delta W$ 是这段行波携带的能量，$\Delta p$ 是沿传播方向的动量大小．

## 垂直入射到平面靶板

设平面靶板在真空中固定不动，入射波垂直照射靶面，强度为 $\mathcal I$．周期稳态下，靶板周围固定体积内的场动量在一个周期后回到原值，所以用动量的平均流入量减去平均流出量就能算出靶板受的平均力．设靶板不透射，反射为镜面反射，取强度反射率 $\mathcal R=\mathcal I_{\rm r}/\mathcal I$，其中 $\mathcal I_{\rm r}$ 为反射波强度．

设面积 $A$ 的板面在 $\Delta t$ 内收到法向动量 $+\mathcal I A\Delta t/c$，反射波沿 $-x$ 离开时带走 $-\mathcal R\mathcal I A\Delta t/c$．因此板受到的压力沿入射方向，大小为

$$
p=\dfrac{1+\mathcal R}{c}\mathcal I .
$$

| 靶板 | 动量转移 | 辐射压 |
| --- | --- | --- |
| 完全吸收，$\mathcal R=0$ | 板得到全部入射动量 | $\mathcal I/c$ |
| 完全反射，$\mathcal R=1$ | 反射使波的法向动量反向，板得到两倍入射动量 | $2\mathcal I/c$ |

也可以在板的真空一侧用总场来核对动量通量．若入射、反射电场分量分别为 $E_{\rm i},E_{\rm r}$，总电场为 $E_y=E_{\rm i}+E_{\rm r}$．由于反射波沿 $-x$ 传播，总磁场为 $B_z=(E_{\rm i}-E_{\rm r})/c$．代入 $u$ 时，电场项和磁场项中的交叉项恰好抵消，因此 $u=\varepsilon_0(E_{\rm i}^2+E_{\rm r}^2)$ 的时间平均值等于 $(1+\mathcal R)\mathcal I/c$．完全反射时，入射和反射的功率相等，所以板面处的平均净能流为零．板仍受力，因为反射改变了波的动量．

### 反射镜上的平均力

一束强度 $\mathcal I=600\,\mathrm{W/m^2}$ 的平面波垂直照在面积 $1.5\,\mathrm{m^2}$ 的理想反射镜上，并覆盖整个镜面．代入 $\mathcal R=1$，得到 $p=4.0\times10^{-6}\,\mathrm{Pa}$．镜面所受平均力为 $pA=6.0\times10^{-6}\,\mathrm N$，指向镜面内侧．

## 斜入射时的法向压力

设入射方向与板面法线的夹角为 $\theta$，靶板无透射且反射为镜面反射．

![入射波通过与板法线成 θ 的方向照向靶板，镜面反射后，动量平行于板的分量保持，垂直于板的分量反向](./images/oblique-radiation-pressure.svg)

面积 $A$ 在垂直于入射方向的平面上的投影为 $A\cos\theta$，因此接收功率为 $\mathcal I A\cos\theta$．每单位能量携带的动量在法线上的投影为 $\cos\theta/c$．反射会把这一投影的方向倒转，所以法向压力为

$$
p_{\perp}=\dfrac{(1+\mathcal R)\mathcal I}{c}\cos^2\theta .
$$

### 迁移练习

保持入射强度不变，把完全吸收的板从垂直入射转到 $\theta=60^\circ$．整个板仍被照亮．法向压力变成原来的几分之几？

??? note "参考答案"
    法向压力变成原来的 $1/4$．板接收的功率变成一半，每单位能量给板的法向动量也变成一半．

平面波的能量、动量及吸收和反射的压力见 [OpenStax《University Physics Volume 2》§16.4](https://openstax.org/books/university-physics-volume-2/pages/16-4-momentum-and-radiation-pressure)．

[章末练习](./exercises.md)中有平面波能流和辐射压的综合计算．
