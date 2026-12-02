---
title: 稳恒电流的磁场
page_id: electromagnetism.magnetostatics.chapter-7.field-from-currents
status: draft
author: Physics Learning Wiki Team
description: 用毕奥–萨伐尔定律判断电流元的磁场方向，并推导直导线、圆电流和有限长密绕螺线管的典型结果．
prerequisites:
  - current-density
---

## 磁感应强度

稳恒电流的电流密度在各点都不随时间变化．如果导体内的电荷分布也恒定，流进任意体积的电流就等于流出的电流，即 $\nabla\cdot\boldsymbol J=0$．有限的稳恒电路须有回流通路．计算某一段导线的贡献时，可以先对这段积分，再与回路其余各段的结果叠加．

磁针附近的通电导线会使磁针偏转．描述这种磁作用的场量叫磁感应强度，记作 $\boldsymbol B$，也常简称磁场．它在 SI 中的单位是特斯拉，$1\,\mathrm T=1\,\mathrm{N/(A\,m)}$．磁场作用在带电粒子上的力垂直于速度和磁场，判向方法见 [洛伦兹力](./magnetic-forces-and-particle-motion.md#洛伦兹力)．

<span id="毕奥萨伐尔定律"></span>

## 毕奥–萨伐尔定律

要求某点的磁场，可以把回路分成短线段，把各段贡献当作矢量相加．在真空中，细导线上的电流为 $I$，源点的位置为 $\boldsymbol r'$，场点的位置为 $\boldsymbol r$．令 $\boldsymbol R=\boldsymbol r-\boldsymbol r'$，电流元 $I\,\mathrm{d}\boldsymbol\ell'$ 沿约定电流的方向，则毕奥–萨伐尔定律给出

$$
\mathrm{d}\boldsymbol B(\boldsymbol r)
=\dfrac{\mu_0 I}{4\pi}\dfrac{\mathrm{d}\boldsymbol\ell'\times\boldsymbol R}{R^3},
\qquad R=|\boldsymbol R|
$$

叉积要从电流微元转向指向场点的 $\boldsymbol R$．拇指给出 $\mathrm{d}\boldsymbol B$ 的方向，它垂直于这两个矢量．把 $\boldsymbol R$ 写成 $R\widehat{\boldsymbol R}$，就可看出电流元贡献的大小按 $1/R^2$ 衰减，并带有两矢量夹角的正弦因子．其中 $\mu_0$ 是真空磁导率，估算可用 $4\pi\times 10^{-7}\,\mathrm{T\,m/A}$．

对于在截面内分布的电流，源处小体积 $\mathrm{d}V'$ 的等效电流元是 $\boldsymbol J(\boldsymbol r')\,\mathrm{d}V'$．因此已知完整的稳恒电流分布时，可以直接计算

$$
\boldsymbol B(\boldsymbol r)
=\dfrac{\mu_0}{4\pi}\int
\dfrac{\boldsymbol J(\boldsymbol r')\times(\boldsymbol r-\boldsymbol r')}
{|\boldsymbol r-\boldsymbol r'|^3}\,\mathrm{d}V'
$$

## 直导线

取一段沿 $+z$ 方向通有电流的直导线，端点坐标分别为 $z_1$ 和 $z_2$，其中 $z_1<z_2$．场点 $P=(a,0,0)$ 到导线轴的距离为 $a$．这段导线的电流微元为 $\boldsymbol e_z\,\mathrm{d}z'$，因而叉积中的 $-z'\boldsymbol e_z$ 分量消失．每个源点对 $P$ 的贡献都沿 $+\boldsymbol e_y$，可以直接积分该分量．

[![直导线的几何图．场点在导线右侧，位移由导线微元指向场点，磁场指向纸内．](./images/biot-savart-wire.svg)](./images/biot-savart-wire.svg)

$$
\begin{aligned}
\mathrm{d}\boldsymbol\ell'\times\boldsymbol R
&=\boldsymbol e_z\,\mathrm{d}z'\times(a\boldsymbol e_x-z'\boldsymbol e_z)
=a\boldsymbol e_y\,\mathrm{d}z',\\
\boldsymbol B_{\mathrm{seg}}
&=\dfrac{\mu_0 I\boldsymbol e_y}{4\pi}
\int_{z_1}^{z_2}\dfrac{a\,\mathrm{d}z'}{(a^2+z'^2)^{3/2}}
=\dfrac{\mu_0 I\boldsymbol e_y}{4\pi a}
\left[\dfrac{z'}{\sqrt{a^2+z'^2}}\right]_{z_1}^{z_2}
\end{aligned}
$$

让两个端点分别趋向负无穷和正无穷，方括号就趋于 $2$，因而得到无限长直导线的磁场 $B=\mu_0I/(2\pi a)$．右手拇指指向电流，弯曲四指就沿磁场绕导线的方向．若场点位于导线的轴向延长线上，这段导线的贡献为零，因为所有 $\boldsymbol R$ 都与电流元共线．如果还有位置不同的回流导线，它也会在场点产生磁场．

## 圆电流的轴线上

令半径为 $a$ 的圆电流位于 $xy$ 平面，从 $+z$ 一侧看电流沿逆时针方向．场点 $P$ 在轴线上，坐标为 $z$．用柱坐标的径向和切向单位矢量 $\boldsymbol e_{\rho'}$ 与 $\boldsymbol e_{\varphi'}$ 表示源点处的几何关系，就有

$$
\begin{aligned}
\boldsymbol R&=z\boldsymbol e_z-a\boldsymbol e_{\rho'},&
\mathrm{d}\boldsymbol\ell'&=a\boldsymbol e_{\varphi'}\,\mathrm{d}\varphi',\\
\mathrm{d}\boldsymbol\ell'\times\boldsymbol R
&=a(z\boldsymbol e_{\rho'}+a\boldsymbol e_z)\,\mathrm{d}\varphi'
\end{aligned}
$$

处在直径两端的电流微元给出大小相等、方向相反的径向分量．所有源点到场点的距离都等于 $\sqrt{a^2+z^2}$，所以积分时只剩相同方向的轴向分量．

$$
B_z(z)=\dfrac{\mu_0 I}{4\pi}
\int_0^{2\pi}\dfrac{a^2\,\mathrm{d}\varphi'}{(a^2+z^2)^{3/2}}
=\dfrac{\mu_0 I a^2}{2(a^2+z^2)^{3/2}}
$$

在圆心，$B_z(0)=\mu_0 I/(2a)$．轴线两侧的场都沿 $+z$，因为上式中的轴向分量不随 $z$ 的符号变化．离圆心很远时，场强按 $1/|z|^3$ 衰减．[磁偶极远场](./magnetic-potentials.md#磁偶极远场) 会给出轴线以外的领先项．

## 有限长密绕螺线管

对于半径为 $a$、每单位长度有 $n$ 匝的密绕螺线管，可以忽略每匝的螺距，把绕组近似成沿轴排布的平面圆环．在从 $z_a$ 到 $z_b$ 的绕组上，轴坐标 $z'$ 附近宽 $\mathrm{d}z'$ 的一小条含有 $n\,\mathrm{d}z'$ 匝，每匝在场点 $z$ 的贡献由上式把 $z$ 换成 $z-z'$ 得到．假定各匝的磁矩沿 $+z$，积分得

$$
\begin{aligned}
B_z(z)
&=\dfrac{\mu_0 n I}{2}\int_{z_a}^{z_b}
\dfrac{a^2\,\mathrm{d}z'}{[a^2+(z-z')^2]^{3/2}}\\
&=\dfrac{\mu_0 n I}{2}
\left[
\dfrac{z-z_a}{\sqrt{a^2+(z-z_a)^2}}
-\dfrac{z-z_b}{\sqrt{a^2+(z-z_b)^2}}
\right]
\end{aligned}
$$

若管内轴线上的场点到两端的距离都远大于 $a$，两个分式就接近 $+1$ 和 $-1$，给出管内中央值 $B_z\simeq\mu_0nI$．长管端面上有一个分式为零，所以轴线端点的场约为中央值的一半．[安培环路的无限长模型](./magnetic-flux-and-ampere-law.md#无限长密绕螺线管) 将从对称性直接求管内整片截面上的场．
