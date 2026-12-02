---
title: 磁矢势、磁标势与磁偶极远场
page_id: electromagnetism.magnetostatics.chapter-7.potentials
status: draft
author: Physics Learning Wiki Team
description: 从毕奥–萨伐尔积分构造磁矢势，推导稳恒磁场的局域方程、直导线外磁标势的绕行条件和小电流环的领先远场．
prerequisites:
  - magnetic-flux
  - gradient
  - poisson-equation
---

## 磁矢势

一个光滑矢量场的旋度总满足散度为零．因此可以用磁矢势 $\boldsymbol A$ 表示磁感应强度 $\boldsymbol B=\nabla\times\boldsymbol A$，这样写出的磁场自动满足磁通连续性．对真空中局域的稳恒电流分布，下面的源积分给出了一个磁矢势．

$$
\boldsymbol A(\boldsymbol r)=\dfrac{\mu_0}{4\pi}
\int_{\mathbb R^3}\dfrac{\boldsymbol J(\boldsymbol r')}{|\boldsymbol r-\boldsymbol r'|}\,\mathrm{d}V'
$$

取旋度时固定源点 $\boldsymbol r'$，所以微分只作用在 $1/R$ 上．因为 $\nabla(1/R)=-\boldsymbol R/R^3$，旋度的被积函数为 $(-\boldsymbol R/R^3)\times\boldsymbol J=\boldsymbol J\times\boldsymbol R/R^3$．积分就恢复了 [毕奥–萨伐尔定律](./magnetic-field-from-currents.md#毕奥萨伐尔定律)．

磁矢势的单位为 $\mathrm{T\,m}$．将 $\boldsymbol A$ 换成 $\boldsymbol A+\nabla\chi$，其中 $\chi$ 是单值且足够光滑的标量函数，磁场保持不变，因为梯度的旋度为零．这种改变叫规范变换．从所有能给出同一磁场的磁矢势中选取 $\nabla\cdot\boldsymbol A=0$，称为库仑规范．

## 稳恒磁场的局域方程

上式的源积分本身符合库仑规范．对积分取散度时，被积函数的微分项是 $\boldsymbol J(\boldsymbol r')\cdot\nabla(1/R)$．因为 $\nabla(1/R)=-\nabla'(1/R)$，可把导数移到源坐标，并在源区域上分部积分．无穷远的边界项因电流局域而消失，剩下的体积分含 $\nabla'\cdot\boldsymbol J=0$，所以 $\nabla\cdot\boldsymbol A=0$．

对源积分取拉普拉斯，用径向核在源点处的恒等式 $\nabla^2(1/R)=-4\pi\delta^{(3)}(\boldsymbol r-\boldsymbol r')$，三维狄拉克 $\delta$ 将积分取值于场点，就得到矢量 [泊松方程](concept:poisson-equation)．再取 $\boldsymbol B=\nabla\times\boldsymbol A$ 的散度与旋度，有

$$
\begin{aligned}
\nabla^2\boldsymbol A&=-\mu_0\boldsymbol J,\\
\nabla\cdot\boldsymbol B&=\nabla\cdot(\nabla\times\boldsymbol A)=0,\\
\nabla\times\boldsymbol B
&=\nabla(\nabla\cdot\boldsymbol A)-\nabla^2\boldsymbol A
=\mu_0\boldsymbol J .
\end{aligned}
$$

对最后两式使用散度定理和斯托克斯定理，就得到 [磁通连续性与安培环路定理](./magnetic-flux-and-ampere-law.md)．

## 螺线管外的磁矢势

斯托克斯定理使 $\boldsymbol A$ 的环流等于穿过同一边界的磁通．以理想无限长螺线管为例，设管半径为 $a$，内场为 $B_0\boldsymbol e_z$．按圆柱对称性可取 $\boldsymbol A=A_\varphi(\rho)\boldsymbol e_\varphi$，此时同心圆上的环流为 $2\pi\rho A_\varphi$．

若 $\rho>a$，所围圆盘包含整个有磁场的管截面，穿盘磁通为 $\pi a^2B_0$．于是管外的 $A_\varphi=B_0a^2/(2\rho)$．同样的做法给出 $\rho<a$ 时 $A_\varphi=B_0\rho/2$．两式在管壁接续，并在各自区域内给出正确的轴向磁场 $B_z=\rho^{-1}\mathrm{d}(\rho A_\varphi)/\mathrm{d}\rho$．

## 磁标势

在真空中定义 $\boldsymbol H=\boldsymbol B/\mu_0$，它的单位为 $\mathrm{A/m}$．选定一个不含电流的区域，安培定理给出 $\nabla\times\boldsymbol H=0$，所以局部可以写成 $\boldsymbol H=-\nabla\psi_m$，其中 $\psi_m$ 是磁标势，单位为安培．要使 $\psi_m$ 在整个区域内单值，从参考点积分到同一位置的结果必须与路径无关．等价的检验是区域内每条闭合曲线上的 $\oint\boldsymbol H\cdot\mathrm{d}\boldsymbol\ell$ 都为零．区域若单连通，每条闭合曲线都能在区域内缩成一点，就符合这个条件．在这样的真空区域，$\nabla\cdot\boldsymbol H=0$ 又给出 $\nabla^2\psi_m=0$．

无限长直导线的整个外部就是需要检查闭路的例子．绕导线一周的圆始终在导线外，但它所围的平面圆盘穿过了电流 $I$，所以 $\oint\boldsymbol H\cdot\mathrm{d}\boldsymbol\ell=I$．若用柱坐标方位角 $\varphi$ 写 $\psi_m=-I\varphi/(2\pi)+C$，它能在不跨越所选切面的区域内给出正确磁场．沿绕行方向把 $\varphi$ 连续增加 $2\pi$，这个表达式就减去 $I$，表明完整外部不存在单值磁标势．

在磁介质中，$\boldsymbol H$ 的完整定义见 [磁场强度](./magnetic-media.md#磁场强度)．稳恒情形下零自由电流给出它的局部无旋条件，全局单值仍由闭路积分检验．

## 磁偶极远场

对一个局域电流环，设全部导线位于距所选原点不超过 $a$ 的范围内．当场点满足 $r\gg a$ 时，可以保留磁矢势积分核按 $a/r$ 展开的前两项．

$$
\dfrac{1}{|\boldsymbol r-\boldsymbol r'|}
=\frac1r+\dfrac{\widehat{\boldsymbol r}\cdot\boldsymbol r'}{r^2}
+O\!\left(\dfrac{a^2}{r^3}\right)
$$

第一项乘上 $I\oint\mathrm{d}\boldsymbol\ell'$ 后消失，因为绕闭合曲线的总位移为零．第二项的积分可以沿用 [线圈力矩](./magnetic-forces-and-particle-motion.md#线圈的磁矩与力矩) 的恒等式，将其中的常矢量换成 $\widehat{\boldsymbol r}$，得到

$$
I\oint(\widehat{\boldsymbol r}\cdot\boldsymbol r')\,\mathrm{d}\boldsymbol\ell'
=\boldsymbol m\times\widehat{\boldsymbol r},
\qquad
\boldsymbol A_{\mathrm{dip}}(\boldsymbol r)
=\dfrac{\mu_0}{4\pi}\dfrac{\boldsymbol m\times\boldsymbol r}{r^3}
$$

因此，磁矩非零时，磁矢势的领先项只需要知道 $\boldsymbol m$．为了求它的旋度，令 $\boldsymbol f=\boldsymbol r/r^3$．在 $r>0$ 处 $\nabla\cdot\boldsymbol f=0$，且 $\boldsymbol m$ 为常矢量，所以 $\nabla\times(\boldsymbol m\times\boldsymbol f)=-(\boldsymbol m\cdot\nabla)\boldsymbol f$．沿 $\boldsymbol m$ 的方向求导时，分子 $\boldsymbol r$ 的导数给出 $\boldsymbol m$，分母的变化给出沿径向的一项．整理得到

$$
\boldsymbol B_{\mathrm{dip}}(\boldsymbol r)
=\dfrac{\mu_0}{4\pi r^3}
\left[3(\boldsymbol m\cdot\widehat{\boldsymbol r})\widehat{\boldsymbol r}
-\boldsymbol m\right]
$$

沿磁矩的轴线，方括号等于 $2\boldsymbol m$，与 [圆电流轴线精确解](./magnetic-field-from-currents.md#圆电流的轴线上) 在 $|z|\gg a$ 的极限一致．在通过圆心且垂直于磁矩的平面内，点积为零，因此远处的磁场指向 $-\boldsymbol m$．若总磁偶极矩恰好为零，就要继续保留展开式中更高阶的项才能近似磁场．

磁矢势、泊松方程及绕行磁标势的教材推导见 Haus 与 Melcher．[第 8.1 节](https://web.mit.edu/6.013_book/www/chapter8/8.1.html) · [第 8.2 节](https://web.mit.edu/6.013_book/www/chapter8/8.2.html) · [第 8.3 节](https://web.mit.edu/6.013_book/www/chapter8/8.3.html)
