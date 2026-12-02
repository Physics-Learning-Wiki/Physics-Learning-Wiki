---
title: 电磁场的能量与能流
page_id: electromagnetism.chapter-10.electromagnetic-energy
status: draft
author: Physics Learning Wiki Team
description: 由麦克斯韦方程推导坡印廷定理，求平面波的强度，并计算充电电容器的侧向能流．
prerequisites:
  - electrostatic-energy
learning_objectives:
  - id: electromagnetism.chapter-10.energy-conservation
    title: 用坡印廷定理计算固定体积的能量收支
    anchor: poynting-vector
  - id: electromagnetism.chapter-10.plane-wave-intensity
    title: 由平面波的电场求平均强度
    anchor: wave-intensity
  - id: electromagnetism.chapter-10.capacitor-side-flux
    title: 由板间的电场和磁场求电容器的侧向能流
    anchor: capacitor-energy-flow
---

[第 10 章 麦克斯韦方程组与电磁波](../maxwell.md)

## 坡印廷定理

<span id="poynting-vector"></span>

要追踪充电电容器的能量从哪里进来，需要算出通过某一片表面的功率．电磁场会储存能量，也会对电荷做功．**坡印廷定理**把某个区域内场能的变化、边界上的能流和场对电荷的功率联系起来．

设介质静止、线性、各向同性且无色散，$\varepsilon$ 和 $\mu$ 是正的实常数．自由电荷受电场力和磁场力，其中磁场力垂直于电荷速度，所以场对自由电荷的功率密度为 $\boldsymbol J_{\rm f}\cdot\boldsymbol E$．为了从场方程得到这个点积，用 $\boldsymbol E$ 点乘安培–麦克斯韦方程，再用 $\boldsymbol H$ 点乘法拉第方程．两个旋度点积放在一起时，可用下面的恒等式写成散度．

$$
\begin{aligned}
\nabla\cdot(\boldsymbol E\times\boldsymbol H)
&=\boldsymbol H\cdot(\nabla\times\boldsymbol E)
  -\boldsymbol E\cdot(\nabla\times\boldsymbol H)\\
&=-\boldsymbol H\cdot\partial_t\boldsymbol B
  -\boldsymbol E\cdot\partial_t\boldsymbol D
  -\boldsymbol J_{\rm f}\cdot\boldsymbol E .
\end{aligned}
$$

由于材料常数在充能过程中保持不变，$\boldsymbol E\cdot\partial_t\boldsymbol D=\varepsilon\boldsymbol E\cdot\partial_t\boldsymbol E$，这就是 $\varepsilon|\boldsymbol E|^2/2$ 的时间偏导．对磁场作同样的展开，就有

$$
\begin{gathered}
u=u_E+u_B
=\dfrac{\varepsilon|\boldsymbol E|^2}{2}
 +\dfrac{|\boldsymbol B|^2}{2\mu},\\
\boldsymbol S=\boldsymbol E\times\boldsymbol H,\\
\partial_t u+\nabla\cdot\boldsymbol S=-\boldsymbol J_{\rm f}\cdot\boldsymbol E .
\end{gathered}
$$

$u$ 是单位体积储存的电磁能量，单位为 $\mathrm{J/m^3}$．$\boldsymbol S$ 是**坡印廷矢量**，单位为 $\mathrm{W/m^2}$，它在面法向上的分量就是单位面积上的能流．在真空中取 $\varepsilon=\varepsilon_0$、$\mu=\mu_0$，所以 $\boldsymbol S=\boldsymbol E\times\boldsymbol B/\mu_0$．

对固定体积 $V$ 积分，并用高斯散度定理把 $\nabla\cdot\boldsymbol S$ 的体积分改写成沿外法向 $\boldsymbol n$ 的通量，可以得到坡印廷定理的积分形式．

$$
-\oiint_{\partial V}(\boldsymbol S\cdot\boldsymbol n)\,\mathrm dA
=\dfrac{\mathrm d}{\mathrm dt}\iiint_V u\,\mathrm dV
+\iiint_V\boldsymbol J_{\rm f}\cdot\boldsymbol E\,\mathrm dV .
$$

左边加负号后是流入体积的净功率．流入的功率会增加体积里的场能，也可用于对电荷做功．例如在静止欧姆导体中，$\boldsymbol J_{\rm f}=\sigma\boldsymbol E$，所以 $\boldsymbol J_{\rm f}\cdot\boldsymbol E=\sigma|\boldsymbol E|^2$ 是正的焦耳热功率密度．

## 平面波中的场能与强度

<span id="wave-intensity"></span>

单个行进平面波满足 $|\boldsymbol B|=|\boldsymbol E|/v$，而 $1/(\mu v^2)=\varepsilon$．代入能量密度便得到

$$
u_E=u_B=\dfrac{\varepsilon|\boldsymbol E|^2}{2},\qquad
u=\varepsilon|\boldsymbol E|^2 .
$$

用 $\boldsymbol H=\hat{\boldsymbol k}\times\boldsymbol E/\eta$ 求 $\boldsymbol E\times\boldsymbol H$，因为 $\boldsymbol E\cdot\hat{\boldsymbol k}=0$，能流沿传播方向．

$$
\boldsymbol S=\dfrac{|\boldsymbol E|^2}{\eta}\hat{\boldsymbol k}
=vu\,\hat{\boldsymbol k} .
$$

波在一小段时间 $\mathrm dt$ 内把厚为 $v\,\mathrm dt$ 的一层空间所含场能送过垂直于传播方向的面元，这就给出 $\boldsymbol S$ 大小的单位 $\mathrm{W/m^2}$．对线偏振简谐行波，若电场峰值为 $E_0$，则一个周期内 $\cos^2\theta$ 的平均值为 $1/2$．波的**强度** $\mathcal I$ 是垂直于传播方向的单位面积上的平均功率，可以写为

$$
\mathcal I=\dfrac{E_0^2}{2\eta}.
$$

圆偏振波也可直接用 $|\boldsymbol E|^2/\eta$ 求平均值．例如两个横向分量的峰值均为 $E_0$，相差四分之一周期时，它们的平方和恒为 $E_0^2$，所以 $\mathcal I=E_0^2/\eta$．

## 充电电容器的侧向能流

<span id="capacitor-energy-flow"></span>

沿用[位移电流](./displacement-current.md)一节中的圆形平行板电容器．极板半径 $a$、间距 $d$，且 $d\ll a$．用 $+\boldsymbol e_z$ 表示从正极板指向负极板的方向．慢充电时，正极板上 $Q>0$、$I=\mathrm dQ/\mathrm dt>0$，板间电场近似为 $E_z\boldsymbol e_z$，磁场近似为 $B_\phi\boldsymbol e_\phi$．电流沿轴线送到极板，板间的能流方向可以由这两个场确定．

![平行板电容器的板间圆柱侧壁上，电场沿正 z，磁场沿正方位角，坡印廷矢量穿过侧壁指向轴线](./images/capacitor-energy-flow.svg)

取板间半径为 $r$、高度为 $d$ 的同轴圆柱为积分体积，先令其侧壁离极板边缘足够远．$\boldsymbol e_z\times\boldsymbol e_\phi=-\boldsymbol e_r$，所以坡印廷矢量沿径向指向轴线．圆柱两端面的法向沿轴线，通量为零．在侧面上，$B_\phi\simeq\mu_0 I r/(2\pi a^2)$、外法向为 $\boldsymbol e_r$，因此

$$
\boldsymbol S(r)\simeq-\dfrac{E_z I r}{2\pi a^2}\boldsymbol e_r,\qquad
P_{\rm in}(r)\simeq
\dfrac{E_z I r}{2\pi a^2}\,2\pi r d
= E_z d I\,\dfrac{r^2}{a^2}.
$$

这个圆柱中的真空没有传导电流．近似均匀的电场以同样的速率增加其静电能，因为

$$
\dfrac{\mathrm d}{\mathrm dt}
\left(\dfrac{\varepsilon_0 E_z^2}{2}\,\pi r^2d\right)
=\varepsilon_0E_z\dfrac{\mathrm dE_z}{\mathrm dt}\pi r^2d
\simeq E_zd I\,\dfrac{r^2}{a^2}.
$$

以场的典型量级计，若充电时间尺度为 $T$，板间磁场满足 $B\sim aE/(c^2T)$，因此磁能密度与电场能量密度之比约为 $(a/(cT))^2$ 量级．慢充电近似保留电场储能的主项．在忽略边缘区的模型中把积分体积扩到整个板间，取 $r=a$ 与 $U\simeq E_z d$，便有

$$
P_{\rm in}\simeq UI
=\dfrac{\mathrm d}{\mathrm dt}\left(\dfrac12 C U^2\right),
\qquad C\simeq\dfrac{\varepsilon_0\pi a^2}{d}.
$$

最后一个等号用了固定电容下的 $I=C\,\mathrm dU/\mathrm dt$．这就是电路上算得的电容器功率，场的计算还给出了这股功率穿过板间圆柱侧面的方向．

### 迁移练习

保持电场沿 $+\boldsymbol e_z$，让电容器缓慢放电．判断穿过板间圆柱侧面的能流方向，并检查电路功率 $UI$ 的符号．

??? note "参考答案"
    $I<0$ 使 $\boldsymbol B$ 沿 $-\boldsymbol e_\phi$，所以 $\boldsymbol S$ 指向轴外，场能通过侧面流出．此时 $U>0$ 且 $I<0$，按流入为正约定有 $UI<0$．

- 坡印廷定理及其局域推导见 [MIT 6.013《Electromagnetics and Applications》第 2 章 §2.7](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/5d9f5c06b6e82844f59979eeb093388c_MIT6_013S09_chap02.pdf#page=35)．
- 平面波强度见 [OpenStax《University Physics Volume 2》§16.3](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves)．
- 充电电容器的能流见 [MIT 8.02《Maxwell’s Equations and Electromagnetic Waves》§13.12.3](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/2d2f227e6fd26ee25f366759e02f03dc_chapte13em_waves.pdf#page=43)．

下一页用同一波的强度计算[辐射压](./radiation-pressure.md)．
