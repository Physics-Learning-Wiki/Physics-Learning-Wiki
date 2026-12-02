---
title: 动生电动势与滑动杆
page_id: electromagnetism.induction.chapter-8.motional-emf
status: draft
author: Physics Learning Wiki Team
description: 从洛伦兹力和运动边界的磁通变化推导动生电动势，并用滑动杆的受力、机械功率和焦耳热核对符号．
prerequisites:
  - lorentz-force
  - faraday-induction
  - electric-field
  - derivative
learning_objectives:
  - id: electromagnetism.induction.motional-line-integral
    title: 逐段积分求运动回路的电动势
    anchor: motional-line-integral
  - id: electromagnetism.induction.mixed-induction
    title: 合计时变磁场与运动边界的电动势
    anchor: mixed-induction
---

<span id="motional-line-integral"></span>

## 运动导线中的洛伦兹力

设回路由运动或静止的细导线组成．在实验室参考系中，导线元的速度为 $\boldsymbol u$，电荷相对于导线的漂移速度沿局部切线．漂移速度对应的磁力垂直于切线，所以沿导线的驱动力只需把 $\boldsymbol E+\boldsymbol u\times\boldsymbol B$ 投影到切线上．沿瞬时闭合回路 $C(t)$ 积分，就得到总感应电动势．[^motion]

$$
\mathcal E=\oint_{C(t)}
\bigl(\boldsymbol E+\boldsymbol u\times\boldsymbol B\bigr)
\cdot\mathrm d\boldsymbol\ell .
$$

磁力项的积分称为**动生电动势**．回路各段可以有不同的 $\boldsymbol u$，所以计算前要逐段找出哪些导线在动，以及 $\boldsymbol u\times\boldsymbol B$ 沿相应回路正向的分量．

例如，若刚性回路在均匀磁场中平移，且始终完整地处在场中，所有导线元的 $\boldsymbol u\times\boldsymbol B$ 都相同，可以把这个矢量提出积分号．沿闭合回路绕行一周回到起点，所以 $\oint_C\mathrm d\boldsymbol\ell=\boldsymbol 0$，整圈的动生电动势也就为零．

## 运动边界与总磁通量

用与回路正向配对的曲面 $S(t)$ 计算磁通量．在时间 $\mathrm dt$ 内，回路元 $\mathrm d\boldsymbol\ell$ 随导线移动了 $\boldsymbol u\,\mathrm dt$，所以边界扫过的有向面积元为 $(\boldsymbol u\times\mathrm d\boldsymbol\ell)\,\mathrm dt$．可以用逆时针正向的平面矩形核对叉乘顺序．右边界沿 $\hat{\boldsymbol y}$ 绕行，向右移动时面积增大，而 $\hat{\boldsymbol x}\times\hat{\boldsymbol y}$ 恰好指向正法向．

磁通量的变化包括原曲面上磁场的变化和边界扫过面积带来的变化．可以用旧曲面和扫过的窄带拼出有新边界的曲面，因为同一边界的磁通量与所选积分曲面无关．窄带面积本身与 $\mathrm dt$ 成正比，所以求一阶变化量时，窄带上的磁场可取当前时刻的值．

$$
\begin{aligned}
\dfrac{\mathrm d\Phi_B}{\mathrm dt}
&=\int_{S(t)}\dfrac{\partial\boldsymbol B}{\partial t}
  \cdot\mathrm d\boldsymbol S
  +\oint_{C(t)}\boldsymbol B\cdot
  (\boldsymbol u\times\mathrm d\boldsymbol\ell)\\
&=\int_{S(t)}\dfrac{\partial\boldsymbol B}{\partial t}
  \cdot\mathrm d\boldsymbol S
  -\oint_{C(t)}(\boldsymbol u\times\boldsymbol B)
  \cdot\mathrm d\boldsymbol\ell .
\end{aligned}
$$

在任一时刻，把回路和积分曲面暂时固定在该时刻的位置，就可以用[固定回路的法拉第定律](./induced-electric-field.md#固定回路的电场环流)换掉第一项．这样便得到 $\mathcal E=-\mathrm d\Phi_B/\mathrm dt$．磁场既随时间变化、回路边界也移动时，这个总导数已经合计了感生项和动生项．

## 匀速滑动杆

两根平行导轨位于 $xy$ 平面，沿 $x$ 轴方向延伸，相距 $\ell=0.30\,\mathrm m$．左侧接一只 $R=0.60\,\Omega$ 的电阻，右侧用一根垂直导轨的滑动杆闭合回路．滑动杆的下端为 $A$，上端为 $B$．它以 $v=2.0\,\mathrm{m/s}$ 向右滑动，外磁场为 $B_0\hat{\boldsymbol z}$，其中 $B_0=0.50\,\mathrm T$，$\hat{\boldsymbol z}$ 指向读者．忽略摩擦、接触电阻、杆和导轨的电阻，以及回路的自感．

![电阻在导轨左侧，滑动杆在右侧并向右运动．点号表示外磁场朝向读者．逆时针正向沿杆向上，实际电流沿杆向下，杆受磁力向左](./images/sliding-rod.svg)

选面法向为 $\hat{\boldsymbol z}$，逆时针为回路正向．滑动杆因此沿 $A\to B$ 正向绕行．

### 由磁通量求电动势

设杆到左侧电阻的距离为 $x$．面积是 $\ell x$，磁场沿正法向，所以 $\Phi_B=B_0\ell x$．因为杆向右运动，$\mathrm dx/\mathrm dt=v$，电动势为

$$
\mathcal E=-B_0\ell v
=-(0.50\,\mathrm T)(0.30\,\mathrm m)(2.0\,\mathrm{m/s})
=-0.30\,\mathrm V .
$$

符号为负，所以实际电流顺时针，沿杆从 $B$ 流向 $A$．由楞次定律也可判断这一方向．随面积增大，朝向读者的外磁通量增加，顺时针电流产生的磁场会指入纸面．

### 由洛伦兹力求电动势

导轨和电阻都静止，动生项只来自滑动杆．静止的均匀外磁场在本题近似下给出的电场环流为零，所以只需沿杆积分．杆内正电荷受到的磁力每单位电荷为

$$
\boldsymbol u\times\boldsymbol B
=v\hat{\boldsymbol x}\times B_0\hat{\boldsymbol z}
=-vB_0\hat{\boldsymbol y}.
$$

磁力把正电荷推向下端 $A$．沿杆的正向微元为 $\mathrm dy\,\hat{\boldsymbol y}$，从 $A$ 到 $B$ 的积分因此等于 $-vB_0\ell=-0.30\,\mathrm V$．这与磁通量法给出的方向和大小一致．如果把杆单独拿出来运动，电荷会在两端重新分布，直到杆内电场抵消沿杆的磁力．此时 $\varphi_A-\varphi_B=B_0\ell v$，可以有端电势差，且杆内没有持续电流．[^motion]

### 受力和功率检验

滑动杆中电流的大小为 $I_{\mathrm m}=|\mathcal E|/R=0.50\,\mathrm A$．电流沿 $-\hat{\boldsymbol y}$，载流杆在外磁场中受到的磁力为

$$
\boldsymbol F_B
= I_{\mathrm m}(-\ell\hat{\boldsymbol y})\times
   (B_0\hat{\boldsymbol z})
=-0.075\,\mathrm N\,\hat{\boldsymbol x}.
$$

杆要保持匀速，外力就要向右抵消这项磁力．因为杆的动能不变，外力输入的功率应等于电阻耗散的功率．[^power]

$$
P_{\mathrm{外}}=(0.075\,\mathrm N)(2.0\,\mathrm{m/s})=0.15\,\mathrm W,
\qquad
P_R=I_{\mathrm m}^2 R=0.15\,\mathrm W .
$$

单个电荷受到的磁力始终垂直于它的速度，所以磁力对该电荷的瞬时功率为零．上式中的机械功率来自外力拉动整根杆．

<span id="mixed-induction"></span>

## 时变磁场中的滑动杆

设导轨间的磁场仍沿 $\hat{\boldsymbol z}$ 且在空间均匀，其大小 $B(t)$ 随时间变化．这时要对 $\Phi_B=B(t)\ell x(t)$ 用乘积法则．

$$
\mathcal E
=\underbrace{-\ell x\,\dfrac{\mathrm dB}{\mathrm dt}}_{\mathcal E_{\mathrm{感}}}
+\underbrace{\left(-\ell B\,\dfrac{\mathrm dx}{\mathrm dt}\right)}_{\mathcal E_{\mathrm{动}}}.
$$

取某一时刻 $B=0.50\,\mathrm T$、$x=0.40\,\mathrm m$、$\mathrm dx/\mathrm dt=2.0\,\mathrm{m/s}$．此时只要 $\mathrm dB/\mathrm dt=-2.5\,\mathrm{T/s}$，两项就大小相等、方向相反．面积增加带来的磁通量正好补上磁场减弱造成的损失，总电动势为零．如果磁场减弱得更快，感生项就占优势，电动势会沿逆时针方向．

## 接续阅读

[自感与互感](./inductance.md)将考虑回路自身电流产生的磁通量．回看电场环流可读[感生电场与固定回路](./induced-electric-field.md)，改变滑动杆的边界条件可做[章末练习](./exercises.md#mixed-emf-problem)．

## 参考资料与注释

[^motion]: MIT OpenCourseWare, 8.02, [第 10 章 §10.2 Motional EMF](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/ce1720fd4b21def8c2189ff4779f27f7_cha10faraday_law.pdf#page=7)．对照该节关于运动导体中的电荷分离、磁力积分和滑动杆的推导．
[^power]: OpenStax, *University Physics Volume 2*, [§13.3 Motional Emf](https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf)．该节把维持匀速的外力功率与电阻耗散功率相等作为检验．
