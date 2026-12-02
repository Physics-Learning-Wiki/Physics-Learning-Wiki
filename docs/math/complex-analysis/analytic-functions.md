---
title: 解析函数与柯西–黎曼条件
assessments:
  - placement: footer
    set: math.complex-analysis.foundations
status: review
author: Physics Learning Wiki Team
description: 区分单点复可导与解析，用柯西–黎曼条件判定复导数，重构共轭调和函数，并解释二维复势的等值线．
page_id: math.complex-analysis.analytic-functions
---

<a id="解析函数与柯西-黎曼条件"></a>

<a id="解析函数与柯西---黎曼条件"></a>

## 二维静电势与解析函数 {#物理问题引入为什么复可微会自动导出拉普拉斯方程}

在二维无源区域内，静电势满足拉普拉斯方程．如果在这片区域里把电势写成解析函数的实部，就可以用同一个函数的虚部标记电力线．下面从复导数的定义出发，解释为何这种方法能同时给出拉普拉斯方程和等势线的方向．

***

## 1. 复导数 {#1-复导数严格定义与严苛性}

设 $f$ 定义在复平面的开集 $D$ 上．对 $z_0\in D$，如果差商有极限

$$
f'(z_0)=\lim_{\Delta z\to0}\dfrac{f(z_0+\Delta z)-f(z_0)}{\Delta z}
$$

就称 $f$ 在 $z_0$ **复可导**，或称复可微．因为 $\Delta z$ 可以从复平面上的任意方向趋于零，所以沿实轴和虚轴算出的差商极限必须相等．这两条路径足以导出必要条件，但确立复导数还需要控制所有趋近方式．

***

<a id="2-柯西-黎曼条件-cauchy-riemann-conditions"></a>

<a id="2-柯西---黎曼条件&#99;auchy-riemann-conditions"></a>

## 2. 柯西–黎曼条件

### 2.1 直角坐标下的推导

设 $f(z) = u(x, y) + iv(x, y)$ 在点 $z$ 处复可导．根据定义，极限与趋向路径无关：

1.  **沿平行于实轴方向逼近**（令 $\Delta y = 0, \Delta z = \Delta x \to 0$）：

    $$
    f'(z) = \lim_{\Delta x \to 0} \dfrac{[u(x+\Delta x, y) - u(x, y)] + i[v(x+\Delta x, y) - v(x, y)]}{\Delta x} = \dfrac{\partial u}{\partial x} + i\dfrac{\partial v}{\partial x}
    $$

2.  **沿平行于虚轴方向逼近**（令 $\Delta x = 0, \Delta z = i\Delta y \to 0$）：

    $$
    f'(z) = \lim_{\Delta y \to 0} \dfrac{[u(x, y+\Delta y) - u(x, y)] + i[v(x, y+\Delta y) - v(x, y)]}{i\Delta y} = \dfrac{1}{i}\left(\dfrac{\partial u}{\partial y} + i\dfrac{\partial v}{\partial y}\right) = \dfrac{\partial v}{\partial y} - i\dfrac{\partial u}{\partial y}
    $$

如果复导数存在，上面两式的实部和虚部就要分别相等．这给出**柯西–黎曼条件**（Cauchy–Riemann conditions，记作 C–R 条件）．

$$
\begin{cases}
\dfrac{\partial u}{\partial x} = \dfrac{\partial v}{\partial y} \\[8pt]
\dfrac{\partial u}{\partial y} = -\dfrac{\partial v}{\partial x}
\end{cases}
$$

在复导数存在的点，可以用任意一组相应的偏导数计算它．

$$
f'(z) = \dfrac{\partial u}{\partial x} + i\dfrac{\partial v}{\partial x} = \dfrac{\partial v}{\partial y} - i\dfrac{\partial u}{\partial y} = \dfrac{\partial u}{\partial x} - i\dfrac{\partial u}{\partial y} = \dfrac{\partial v}{\partial y} + i\dfrac{\partial v}{\partial x}
$$

代入柯西–黎曼条件后，映射 $(x,y)\mapsto(u,v)$ 的雅可比行列式等于复导数模长的平方．

$$
|f'(z)|^2 = \left(\dfrac{\partial u}{\partial x}\right)^2 + \left(\dfrac{\partial v}{\partial x}\right)^2 = \left(\dfrac{\partial u}{\partial y}\right)^2 + \left(\dfrac{\partial v}{\partial y}\right)^2 = \left(\dfrac{\partial u}{\partial x}\right)^2 + \left(\dfrac{\partial u}{\partial y}\right)^2 = \det \mathbf{J}_f
$$

当 $f'(z)\ne0$ 时，一阶近似相当于乘以复数 $f'(z)$．长度放大 $|f'(z)|$ 倍，面积放大 $|f'(z)|^2$ 倍．

***

### 2.2 极坐标下的推导

如果问题具有圆形边界，例如圆柱截面的静电场，就可以用极坐标求偏导．设 $z=re^{i\theta}$ 且 $r>0$，把 $u,v$ 写成 $r,\theta$ 的函数．由 $x=r\cos\theta$ 与 $y=r\sin\theta$，链式法则给出

$$
\dfrac{\partial u}{\partial r} = \cos\theta \dfrac{\partial u}{\partial x} + \sin\theta \dfrac{\partial u}{\partial y}, \quad \dfrac{\partial u}{\partial \theta} = -r\sin\theta \dfrac{\partial u}{\partial x} + r\cos\theta \dfrac{\partial u}{\partial y}
$$

$$
\dfrac{\partial v}{\partial r} = \cos\theta \dfrac{\partial v}{\partial x} + \sin\theta \dfrac{\partial v}{\partial y}, \quad \dfrac{\partial v}{\partial \theta} = -r\sin\theta \dfrac{\partial v}{\partial x} + r\cos\theta \dfrac{\partial v}{\partial y}
$$

代入直角坐标下的 C-R 条件 $u_x = v_y, u_y = -v_x$，消去直角偏导数，整理即得 **极坐标下的柯西 - 黎曼条件**：

$$
\begin{cases}
\dfrac{\partial u}{\partial r} = \dfrac{1}{r} \dfrac{\partial v}{\partial \theta} \\[8pt]
\dfrac{\partial v}{\partial r} = -\dfrac{1}{r} \dfrac{\partial u}{\partial \theta}
\end{cases}
$$

在此坐标下，复导数可直接计算为：

$$
f'(z) = e^{-i\theta}\left(\dfrac{\partial u}{\partial r} + i\dfrac{\partial v}{\partial r}\right) = \dfrac{e^{-i\theta}}{r}\left(\dfrac{\partial v}{\partial \theta} - i\dfrac{\partial u}{\partial \theta}\right)
$$

***

<a id="3-算子视角&#119;irtinger-微积分与-partial-fpartial-z--0"></a>

## 3. Wirtinger 算子

写成 $z=x+iy$ 和 $\bar z=x-iy$ 后，可以把两个实偏导数组合成 Wirtinger 算子．

$$
\dfrac{\partial}{\partial z}=\dfrac{1}{2}\left(\dfrac{\partial}{\partial x}-i\dfrac{\partial}{\partial y}\right),\qquad
\dfrac{\partial}{\partial\bar z}=\dfrac{1}{2}\left(\dfrac{\partial}{\partial x}+i\dfrac{\partial}{\partial y}\right)
$$

用于 $f=u+iv$ 时，第二个算子把柯西–黎曼条件的两组偏导之差合在一个式子里．

$$
\dfrac{\partial f}{\partial\bar z}
=\dfrac{1}{2}\big[(u_x-v_y)+i(v_x+u_y)\big]
$$

因此 $\partial f/\partial\bar z=0$ 等价于柯西–黎曼条件．如果 $f$ 作为 $(x,y)$ 的函数在该点全可微，这个等式也等价于复可导．

### 共轭函数的解析性辨析

设 $f$ 在连通开集 $D$ 上解析．对函数值取共轭得到 $\overline{f(z)}=u-iv$．代入柯西–黎曼条件，可见它只在 $f'(z)=0$ 的点复可导．如果它在某个开圆盘内处处复可导，$f'$ 就在该圆盘内恒为零，由[恒等定理](analytic-continuation-and-branches.md#identity-theorem)可知 $f$ 在 $D$ 上为常数．

把自变量也取共轭后，可以在共轭区域 $\{\bar z:z\in D\}$ 上定义 $g(z)=\overline{f(\bar z)}$．它的差商是 $f$ 在 $\bar z$ 处相应差商的共轭，所以极限存在，并且 $g'(z)=\overline{f'(\bar z)}$．这是施瓦茨反射原理（Schwarz reflection principle）中构造镜像函数的步骤．

***

## 4. 单点复可导与解析 {#4-可导可微与解析的深度辨析与经典反例体系}

如果 $f$ 在 $z_0$ 的某个开邻域内处处复可导，就称 $f$ 在 $z_0$ **解析**．函数在开集上处处解析也称为**全纯**．一个点上的差商极限只给出这个点的复导数．例如 $f(z)=|z|^2$ 的差商在原点趋于零，但无论把邻域取得多小，其中都有不可导的点．

把 $f=u+iv$ 当作平面上的二元函数时，可以用全可微性检查差商．如果 $u,v$ 在该点全可微，则有线性近似

$$
\Delta f=(u_x+iv_x)\Delta x+(u_y+iv_y)\Delta y+o(|\Delta z|)
$$

代入柯西–黎曼条件 $u_y+iv_y=i(u_x+iv_x)$，这两个线性项就能合为 $(u_x+iv_x)\Delta z$．除以 $\Delta z$ 后，误差趋于零，复导数就是 $u_x+iv_x$．反之，如果复导数存在，由差商极限可直接写出 $\Delta f=f'(z_0)\Delta z+o(|\Delta z|)$，所以 $u,v$ 都全可微且满足柯西–黎曼条件．一阶偏导数在邻域内存在并在该点连续，是全可微的一种充分条件．

<a id="经典反例-&#49;满足-c-r-方程但在该点不可导"></a>

### 经典反例 1：只在原点检查两条轴线

令 $f(0)=0$，对 $z\ne0$ 令 $f(z)=\bar z^2/z$．沿实轴有 $f(x)=x$，沿虚轴有 $f(iy)=iy$．这给出 $u_x=v_y=1$ 和 $u_y=v_x=0$，所以函数在原点满足柯西–黎曼条件．但差商为 $(\bar z/z)^2$，沿实轴等于 $1$，沿直线 $y=x$ 等于 $-1$．因此原点的差商没有极限．

<a id="经典反例-&#50;在单点严格可导但在该点不解析"></a>

### 经典反例 2：仅在原点复可导

对 $f(z)=|z|^2$，原点的差商为 $\bar z$，所以 $f'(0)=0$．但 $u=x^2+y^2$ 的梯度 $(2x,2y)$ 在原点以外不为零，无法与恒为零的 $v$ 满足柯西–黎曼条件．这个函数在原点的任意开邻域内都含有不可导的点，所以它在原点也不解析．

<a id="经典反例-&#51;在一条直线上可导但在全复平面处处不解析"></a>

### 经典反例 3：可导点构成一条直线

对 $f(z)=x^2+y+i(y^2-x)$，一阶偏导数连续，且 $u_y=-v_x=1$．剩下的条件 $u_x=v_y$ 化为 $2x=2y$，所以复可导点恰好构成直线 $y=x$．这条直线容不下任何开圆盘，因此函数在任何点都不解析．

<a id="经典反例-&#52;全平面满足-c-r-方程但在原点甚至不连续"></a>

### 经典反例 4：满足条件却在原点不连续

令 $f(0)=0$，对 $z\ne0$ 令 $f(z)=\exp(-1/z^4)$．原点以外，$f$ 是解析函数的复合．沿实轴或虚轴趋于原点时，$f$ 的值为 $e^{-1/|z|^4}$，它比 $|z|$ 更快趋于零，因此原点的四个一阶偏导都为零，柯西–黎曼条件也成立．但沿 $z=re^{i\pi/4}$ 趋于原点时，$z^4=-r^4$，于是 $f(z)=e^{1/r^4}$，随 $r\to0^+$ 发散．

***

## 5. 调和函数与共轭调和函数的重构实战

### 5.1 调和性与拉普拉斯方程

如果实函数 $\Phi(x,y)$ 有连续二阶偏导数，并且满足拉普拉斯方程 $\nabla^2\Phi=\Phi_{xx}+\Phi_{yy}=0$，就称它为**调和函数**．

设 $f=u+iv$ 在开集上解析．[柯西积分公式](contour-integrals.md#32-柯西积分高阶导数推广公式)会给出各阶导数的存在性，因此这里可以对柯西–黎曼条件再求偏导．

$$
u_{xx} = (v_y)_x = v_{xy}, \quad u_{yy} = (-v_x)_y = -v_{yx}
$$

因偏导数连续，混合偏导与求导顺序无关 $v_{xy} = v_{yx}$，两式相加得：

$$
u_{xx} + u_{yy} = 0, \quad \text{同理可得 } v_{xx} + v_{yy} = 0
$$

若调和函数 $u$ 与 $v$ 满足 C-R 条件，则称 $v$ 是 $u$ 的 **共轭调和函数（Harmonic Conjugate）**．

### 5.2 共轭调和函数的重构 {#52-反求解析函数的三大实用法宝}

知道实部 $u$ 后，可以用柯西–黎曼条件求虚部 $v$ 的偏导数．在连通区域上，如果这样的 $v$ 存在，就只差一个实常数，因为它的两个偏导数都已确定．

<a id="法宝-&#49;全微分积分法"></a>

#### 全微分积分法

先把 $v$ 的偏导数写进它的全微分．

$$
\mathrm dv=-u_y\,\mathrm dx+u_x\,\mathrm dy
$$

若 $u$ 调和，则 $(-u_y)_y=(u_x)_x$．在单连通区域上，这保证了右侧从固定点到 $(x,y)$ 的曲线积分与路径无关，你可以用方便的路径计算 $v$．区域有洞时，沿包围洞的闭路积分若不为零，积分所得的 $v$ 就会随所选路径改变．

<a id="法宝-&#50;实轴代换技巧全纯延拓法极速技巧"></a>

#### 实轴代换法

设 $f$ 在连通开集 $D$ 上解析，且 $D$ 包含一段实区间 $I$．如果已经知道整个复值 $f(x)=u(x,0)+iv(x,0)$，可以把右侧写成只含 $x$ 的表达式，再尝试以 $z$ 代入．只要得到的候选函数在 $D$ 上解析，并且在 $I$ 上与 $f$ 相等，[恒等定理](analytic-continuation-and-branches.md#identity-theorem)就保证它等于 $f$．如果代换引入了极点或分支，等式只能先在包含 $I$ 的共同解析区域内使用．

如果只知道实部在整个 $D$ 上的表达式，可以先用柯西–黎曼条件计算 $f'(x)=u_x(x,0)-iu_y(x,0)$．接着代换得到 $f'$ 的候选解析式，确认它与 $f'$ 在同一个连通域内解析后，再求原函数．用已知的 $u$ 来固定积分常数的实部，虚部则可由额外给出的一个函数值确定．

例如，已知 $u(x,y)=e^x(x\cos y-y\sin y)$，在 $y=0$ 时有 $u_x=e^x(x+1)$ 和 $u_y=0$．由此得到 $f'(z)=e^z(z+1)$，积分得 $f(z)=ze^z+iC$，其中 $C$ 为实数．展开 $ze^z$ 的实部，确实得到给定的 $u$．

如果 $D$ 不与实轴相交，也可选取域内的一段水平线 $y=y_0$，把沿该线算出的表达式中的 $x$ 换成 $z-iy_0$．

???+ example "例题 1：已知虚部求解析函数"
    已知 $f$ 在 $\mathbb C\setminus\{0\}$ 上解析，其虚部为 $v(x,y)=y/(x^2+y^2)$．由柯西–黎曼条件可以求出实部的偏导数．
    
    $$
    u_x = v_y = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}, \quad u_y = -v_x = \dfrac{2xy}{(x^2 + y^2)^2}
    $$
    
    $$
    \mathrm{d}u = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}\mathrm{d}x + \dfrac{2xy}{(x^2 + y^2)^2}\mathrm{d}y = \mathrm{d}\left(-\dfrac{x}{x^2 + y^2}\right) \implies u = -\dfrac{x}{x^2 + y^2} + C
    $$
    
    因此：
    
    $$
    f(z) = u + iv = \dfrac{-x + iy}{x^2 + y^2} + C = \dfrac{-z^*}{|z|^2} + C = -\dfrac{1}{z} + C \quad (C \in \mathbb{R})
    $$

???+ example "例题 2：已知实部与虚部之和求解析函数"
    直角坐标系中解析函数实部与虚部满足：$u(x, y) + v(x, y) = -(x + y)(x^2 - 4xy + y^2)$，求 $f(z)$．  
    **解**：展开多项式：$u + v = -x^3 + 3x^2 y + 3xy^2 - y^3$．  
    分别对 $x, y$ 求偏导并代入 C-R 条件（$v_x = -u_y, v_y = u_x$）：
    
    $$
    u_x - u_y = -3x^2 + 6xy + 3y^2
    $$
    
    $$
    u_y + u_x = 3x^2 + 6xy - 3y^2
    $$
    
    两式联立相加除以 2 得 $u_x = 6xy$，相减得 $u_y = 3x^2 - 3y^2$．全微分积分得 $u(x, y) = 3x^2 y - y^3 + C_1$．  
    虚部为 $v = (u+v) - u = -x^3 + 3xy^2 - C_1$．组合得：
    
    $$
    f(z) = -i z^3 + (1-i)C_1,qquad C_1inmathbb R
    $$

???+ note "例题 3　含根式的虚部"
    设 $D=\mathbb C\setminus[0,\infty)$，已知 $f$ 的虚部为 $v(x,y)=\sqrt{-x+\sqrt{x^2+y^2}}$，求 $D$ 上的解析函数 $f$．
    
    在 $D$ 上取 $0<\theta<2\pi$．因为 $\sin(\theta/2)>0$，有 $v=\sqrt{2r}\sin(\theta/2)$．用极坐标下的柯西–黎曼条件计算 $u_r$，再对 $r$ 积分．
    
    $$
    u_r=\dfrac{1}{r}v_\theta=\dfrac{\cos(\theta/2)}{\sqrt{2r}},
    \qquad u=\sqrt{2r}\cos(\theta/2)+C(\theta)
    $$
    
    将这个表达式代入 $u_\theta=-rv_r$，得到 $C'(\theta)=0$．因此 $f(z)=\sqrt{2r}\,e^{i\theta/2}+C$，其中 $C$ 为实数．这个平方根使用了正实轴作为割线．例如在负实轴上有 $\theta=\pi$，所以虚部等于 $\sqrt{2r}$，与题设相符．

***

## 6. 静电场与流体中的复势 {#6-物理模型静电复势与流体正交网格}

在二维无源静电区域内，电势 $\phi(x,y)$ 满足 $\nabla^2\phi=0$．求得共轭调和函数 $\psi$ 后，就可以写成**复势** $W(z)=\phi+i\psi$．例如，在单连通的无源区域内，可用上面的全微分积分法构造 $\psi$．

由柯西–黎曼条件，$\nabla\psi=(-\phi_y,\phi_x)$，所以 $\nabla\phi\cdot\nabla\psi=0$．电场 $\mathbf E=-\nabla\phi$ 垂直于 $\nabla\psi$，因此在电场非零的地方，$\psi$ 的等值线沿电场方向，正好是电力线．

在 $W'(z)\ne0$ 的正则点，$\nabla\phi$ 和 $\nabla\psi$ 都非零，两条等值线有确定的切线，并且相互垂直．在 $W'(z)=0$ 的点，等值线可能没有唯一切向．例如 $W(z)=z^2$ 时，$\phi=0$ 由两条对角线组成，它们在原点相交．

对复势求导即可得到电场分量．同样的计算也适用于二维无旋、不可压缩流体．用 $\phi$ 表示速度势、$\psi$ 表示流函数，流速 $\mathbf V=\nabla\phi$，因此

$$
E_x-iE_y=-W'(z),\qquad V_x-iV_y=W'(z)
$$

两式各自使用相应的静电复势或流体复势．

***

## 7. 学习衔接

-   [复数与几何表示](complex-numbers.md)介绍复平面的坐标、复指数和辐角．
-   [复变积分与柯西定理](contour-integrals.md)从解析函数在闭合路径上的积分出发，给出函数值和导数的计算公式．
-   [解析延拓与分支](analytic-continuation-and-branches.md)证明了实轴代换所用的恒等定理，并计算了不同割线上的对数和平方根．

***

## 知识小测与巩固练习 {#practice}

1.  设 $f$ 在连通开集上解析，并且 $|f(z)|$ 为常数．证明 $f$ 为常函数．
2.  函数 $f(z)=\bar z^2$ 在哪些点满足柯西–黎曼条件？这些点是否都存在复导数？
3.  已知解析函数的实部 $u(x,y)=e^x\cos y+2xy$，在包含原点的连通开集上，求满足 $f(0)=1$ 的 $f$．

??? note "第 3 题核对"
    沿实轴有 $u_x=e^x$ 与 $u_y=2x$，所以 $f'(z)=e^z-2iz$．由 $f(0)=1$ 得 $f(z)=e^z-iz^2$．
