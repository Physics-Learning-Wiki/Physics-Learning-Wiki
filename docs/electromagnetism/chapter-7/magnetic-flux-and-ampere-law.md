---
title: 磁通与安培环路定理
page_id: electromagnetism.magnetostatics.chapter-7.flux-and-ampere-law
status: draft
author: Physics Learning Wiki Team
description: 用定向曲面计算磁通和穿面电流，从对称性选取环路，并由安培环路定理求圆柱导线、螺线管和螺绕环的磁场．
prerequisites:
  - electric-flux
---

## 磁通量

磁场穿过曲面一小块的贡献来自法向分量．选定单位法向 $\boldsymbol n$ 后，曲面 $S$ 上的磁通量定义为

$$
\Phi_B(S)=\int_S\boldsymbol B\cdot\mathrm{d}\boldsymbol S
=\int_S\boldsymbol B\cdot\boldsymbol n\,\mathrm{d}S
$$

它的单位是韦伯，$1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}$．匀强场通过面积为 $S$ 的平面时，若 $\theta$ 是磁场与所选法向的夹角，就有 $\Phi_B=BS\cos\theta$．例如，把同一线圈转到磁场平行于线圈平面的位置，线圈处的场没有改变，但穿过它的磁通降为零．

闭合面取外法向时，磁通连续性给出

$$
\oiint_{\partial V}\boldsymbol B\cdot\mathrm{d}\boldsymbol S=0,
\qquad
\nabla\cdot\boldsymbol B=0
$$

第一式也叫磁场的高斯定理．将散度定理用于任意小体积就能得到第二式．例如，一个细管的侧壁沿磁场方向，磁通全部从端面进出，因此两端穿越的磁通大小相同．如果两个同向曲面张在同一个边界上，将其中一个反向就能拼成闭合面，于是两个曲面的磁通相等．计算线圈磁通时，可以据此选择较好积分的曲面．

## 安培环路定理

设 $C$ 是闭合曲线，$S$ 是以 $C$ 为边界的一张定向曲面．右手四指沿 $C$ 的正方向绕行，拇指就指向 $S$ 的正法向．在稳恒情形下，安培环路定理为

$$
\oint_C\boldsymbol B\cdot\mathrm{d}\boldsymbol\ell
=\mu_0\int_S\boldsymbol J\cdot\mathrm{d}\boldsymbol S
=\mu_0 I_{\mathrm{enc}}
$$

同向穿过曲面的电流为正，反向穿过为负．一根导线若从曲面一处穿进、又从另一处穿出，两次贡献就抵消．稳恒电流没有在任何体积内积累电荷，所以把 $S$ 换成同一边界上的另一张曲面，代数和 $I_{\mathrm{enc}}$ 不变．根据斯托克斯定理，环路等式的局域形式是 $\nabla\times\boldsymbol B=\mu_0\boldsymbol J$．这里的 $\boldsymbol J$ 是总电流密度，包含 [磁化产生的束缚电流](./magnetic-media.md#束缚电流)．[磁矢势的推导](./magnetic-potentials.md#稳恒磁场的局域方程) 会从毕奥–萨伐尔定律恢复散度和旋度两个方程．

环路定理约束的是沿环路的切向分量积分．如果匀强场在矩形的一边与绕行方向相同，它在对边就与绕行方向相反，两个积分会抵消．在求某点的磁场前，应先从源的对称性确定场的方向，并找出场强相等的一段路径，才能把未知量从积分中提出．

## 均匀载流的圆柱导线

设无限长导线的半径为 $a$，总电流 $I$ 沿 $+z$ 方向均匀分布在截面上，外部无其他磁场．可把截面分成平行的长直电流元．由 [直导线的磁场](./magnetic-field-from-currents.md#直导线)，每个电流元只在横截面内产生场．以轴和场点确定一个纵剖面，源点关于该面对称的电流元所产生的径向分量相消，切向分量相加．源绕轴旋转后保持不变，所以在离轴距离为 $\rho$ 的圆周上，$\boldsymbol B=B_\varphi(\rho)\boldsymbol e_\varphi$ 的大小恒定．

取沿 $+\boldsymbol e_\varphi$ 绕行的同心圆，其定向圆盘的法向为 $+z$．若 $\rho<a$，均匀的电流密度使穿面电流等于 $I\rho^2/a^2$．当圆盘覆盖整个导线截面时，穿面电流就是 $I$．因此

$$
2\pi\rho B_\varphi=\mu_0 I_{\mathrm{enc}},
\qquad
B_\varphi(\rho)=
\begin{cases}
\dfrac{\mu_0I\rho}{2\pi a^2}, & 0\leq\rho\leq a,\\[6pt]
\dfrac{\mu_0I}{2\pi\rho}, & \rho\geq a .
\end{cases}
$$

轴上的场趋于零，导线表面的场值由内外两式得到相同的结果．把内部环路也代入总电流 $I$ 会得到随 $\rho$ 缩小而发散的错误结果．

## 无限长密绕螺线管

把螺线管视为无限长圆柱面上的电流，单位轴长的匝数为 $n$，各匝电流为 $I$，磁矩沿 $+z$．取经过场点和管轴的纵剖面，根据毕奥–萨伐尔定律，一个圆环上关于该面对称的电流元会产生互相抵消的切向分量．再将位于场点轴向两侧等距离的圆环配对，两环的径向分量也会抵消，因为场点到圆环平面的轴向位移反号．这样求出的磁场沿轴线方向，沿轴平移时大小不变．

取一个跨过管壁的矩形，令长度为 $L$ 的内侧边沿 $+z$ 绕行．两个径向短边与磁场垂直．外侧长边沿 $-z$，对环路的贡献为 $-B_{\mathrm{out}}L$．图中矩形逆时针绕行，正法向指向纸外，共有 $nL$ 匝沿这个方向穿过矩形．

[![穿过螺线管壁的矩形环路．管内长边沿正 z，管壁上出纸面的匝电流穿过矩形．](./images/solenoid-ampere-loop.svg)](./images/solenoid-ampere-loop.svg)

$$
(B_{\mathrm{in}}-B_{\mathrm{out}})L=\mu_0 nLI
$$

将矩形整个放在管外时，它不穿过电流，因而两个外部半径处的轴向场相等．无外加均匀场时，外场取远处趋零的解．将 $B_{\mathrm{out}}=0$ 代回跨过管壁的环路方程，就得到 $B_{\mathrm{in}}=\mu_0 nI$．有限长螺线管的端部场可以用 [轴线积分](./magnetic-field-from-currents.md#有限长密绕螺线管) 估算．

## 理想密绕螺绕环

把密绕螺线管弯成闭合圆环，忽略绕线在环周方向上的小螺距．当 $N$ 匝均匀分布时，理想电流片关于任意过环轴的平面镜像对称．对于该平面上的场点，镜像电流元的毕奥–萨伐尔叉积在平面内分量相消，磁场就沿绕环轴的切向．绕环轴旋转不改变电流片，所以同心圆上 $B_\varphi$ 恒定．

在穿过绕组的一张横截面上，取半径 $\rho$ 介于绕组内缘与外缘之间的同心圆．它的定向圆盘穿过 $N$ 匝各一次，所以 $B_\varphi=\mu_0 NI/(2\pi\rho)$．取环孔或环外的圆时，所张圆盘上的净电流为零，因为圆盘要么碰不到绕组，要么把每匝的进出都算进去．因此理想模型的磁场局限在绕组包围的区域．

例如，一只理想螺绕环有 $200$ 匝，每匝通 $0.50\,\mathrm A$．在绕组内取一条半径为 $5.0\,\mathrm{cm}$ 的同心圆，代入得 $B\simeq0.40\,\mathrm{mT}$．右手拇指指向穿面电流，弯曲四指就给出磁场的切向方向．同一截面上靠内缘的场更强，因为相同的穿面电流所对应的环路较短．
