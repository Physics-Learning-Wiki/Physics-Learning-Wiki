---

status: review
description: "介绍 Nabla 算子，内容包括梯度（Gradient）、定义、物理意义．"
---

???+ note "注意"
    该页面有待完善．如果遇到错误或不完整的地方，欢迎提交 [Issue](https://github.com/Physics-Learning-Wiki/Physics-Learning-Wiki/issues)

梯度、散度和旋度是矢量分析中三个重要的微分算子，它们在物理学中，尤其是在电磁学和流体力学中，有着广泛的应用．这三个算子都与一个特殊的矢量微分算子——Nabla 算子（$\nabla$）有关．

<a id="nabla-算子-nabla"></a>

## Nabla 算子

在三维笛卡尔坐标系中，Nabla 算子定义为：

$$
\nabla = \hat{i} \dfrac{\partial}{\partial x} + \hat{j} \dfrac{\partial}{\partial y} + \hat{k} \dfrac{\partial}{\partial z}
$$

它本身不是一个矢量，而是一个矢量微分算子，可以作用于标量场或矢量场．

<a id="梯度-gradient"></a>

## 梯度（Gradient）

梯度作用于一个 **标量场**  $f(x, y, z)$，其结果是一个 **矢量场**．这个矢量场指向标量场 $f$ 增长最快的方向，其大小为该方向上的变化率．

### 定义

$$
\text{grad}(f) = \nabla f = \dfrac{\partial f}{\partial x}\hat{i} + \dfrac{\partial f}{\partial y}\hat{j} + \dfrac{\partial f}{\partial z}\hat{k}
$$

### 物理意义

-   **方向**：$\nabla f$ 的方向是函数 $f$ 在该点增加最快的方向．
-   **大小**：$|\nabla f|$ 是函数 $f$ 在该方向上的方向导数，也是其最大的方向导数．

**例题：** 在物理学中，静电势 $V$ 是一个标量场，电场 $\vec{E}$ 是一个矢量场．它们之间的关系是电场是电势的负梯度：$\vec{E} = -\nabla V$．

假设一个电势场由 $V(x, y, z) = 2x^2y - z^3$ 给出，求在点 $(1, 1, 1)$ 处的电场强度．

**解：** 首先计算电势 $V$ 的梯度：

$$
\nabla V = \dfrac{\partial}{\partial x}(2x^2y - z^3)\hat{i} + \dfrac{\partial}{\partial y}(2x^2y - z^3)\hat{j} + \dfrac{\partial}{\partial z}(2x^2y - z^3)\hat{k}
$$

$$
\nabla V = (4xy)\hat{i} + (2x^2)\hat{j} + (-3z^2)\hat{k}
$$

然后计算电场 $\vec{E} = -\nabla V$：

$$
\vec{E} = -4xy\hat{i} - 2x^2\hat{j} + 3z^2\hat{k}
$$

在点 $(1, 1, 1)$ 处，电场强度为：

$$
\vec{E}(1, 1, 1) = -4(1)(1)\hat{i} - 2(1)^2\hat{j} + 3(1)^2\hat{k} = -4\hat{i} - 2\hat{j} + 3\hat{k}
$$

<a id="散度-divergence"></a>

## 散度（Divergence）

散度作用于一个 **矢量场** $\vec{F}(x, y, z) = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$，其结果是一个 **标量场**．它描述了矢量场在某一点的「源」或「汇」的强度．

### 定义

散度可以看作是 $\nabla$ 算子与矢量场 $\vec{F}$ 的点积：

$$
\text{div}(\vec{F}) = \nabla \cdot \vec{F} = \dfrac{\partial F_x}{\partial x} + \dfrac{\partial F_y}{\partial y} + \dfrac{\partial F_z}{\partial z}
$$

### 物理意义

-   **$\nabla \cdot \vec{F} > 0$**：该点是一个 **源（source）**，矢量线从该点向外发散．
-   **$\nabla \cdot \vec{F} < 0$**：该点是一个 **汇（sink）**，矢量线向该点汇聚．
-   **$\nabla \cdot \vec{F} = 0$**：该点无源无汇，或者源和汇的强度相等．这样的矢量场称为 **无散场** 或 **螺线管场**．

**高斯散度定理** 将一个矢量场穿过一个闭合曲面的通量与该矢量场在曲面所围体积内的散度联系起来：

$$
\oint_S \vec{F} \cdot d\vec{A} = \int_V (\nabla \cdot \vec{F}) dV
$$

**例题：** 在电磁学中，高斯定律的微分形式为 $\nabla \cdot \vec{E} = \frac{\rho}{\epsilon_0}$，其中 $\rho$ 是电荷密度．这表明电荷是电场的「源」．

考虑一个矢量场 $\vec{F} = x\hat{i} + y\hat{j} + z\hat{k}$．计算其散度．**解：**

$$
\nabla \cdot \vec{F} = \dfrac{\partial}{\partial x}(x) + \dfrac{\partial}{\partial y}(y) + \dfrac{\partial}{\partial z}(z) = 1 + 1 + 1 = 3
$$

由于散度为正，这个场在每一点都是一个源．

<a id="旋度-curl"></a>

## 旋度（Curl）

旋度作用于一个 **矢量场** $\vec{F}$，其结果是另一个 **矢量场**．它描述了矢量场在某一点的旋转或涡旋的趋势．

### 定义

旋度可以看作是 $\nabla$ 算子与矢量场 $\vec{F}$ 的叉积：

$$
\text{curl}(\vec{F}) = \nabla \times \vec{F} = 
\begin{vmatrix}
\hat{i} & \hat{j} & \hat{k} \\
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\
F_x & F_y & F_z
\end{vmatrix}
= \left(\dfrac{\partial F_z}{\partial y} - \dfrac{\partial F_y}{\partial z}\right)\hat{i} + \left(\dfrac{\partial F_x}{\partial z} - \dfrac{\partial F_z}{\partial x}\right)\hat{j} + \left(\dfrac{\partial F_y}{\partial x} - \dfrac{\partial F_x}{\partial y}\right)\hat{k}
$$

### 物理意义

-   **方向**：$\nabla \times \vec{F}$ 的方向是矢量场在该点旋转最剧烈的旋转轴的方向（遵循右手定则）．
-   **大小**：$|\nabla \times \vec{F}|$ 的大小描述了旋转的快慢程度．
-   **无旋场**在定义域内处处满足 $\nabla\times\vec F=\vec 0$．若场连续可微，在域内任一点附近的小球中都可以找到标量势 $f$，使 $\vec F=\nabla f$．若整个区域单连通，即每条闭合回路都能在区域内连续收缩到一点，则在整个区域上都有单值的势函数，此时称该场为**保守场**．

对场的定义域内的一张定向曲面 $S$，沿右手定则规定其边界 $C$ 的绕行方向．**斯托克斯定理**给出沿边界的环量：

$$
\oint_C \vec{F} \cdot d\vec{l} = \int_S (\nabla \times \vec{F}) \cdot d\vec{A}
$$

在连通区域内，从同一起点沿两条路径到达同一终点，两次线积分之差就是沿这两条路径往返一圈的环量．因此，只要所有闭合回路的环量都为零，就可以把从固定起点到场点的线积分作为单值势函数．

例如，在去掉 $z$ 轴的空间中，场 $\vec F=(-y,x,0)/(x^2+y^2)$ 处处无旋．沿 $xy$ 平面内以原点为圆心的单位圆逆时针走一周，场始终沿切向，大小为 1，因此环量为 $2\pi$．若存在全域单值势，回到起点时势差应为零，所以这个场没有全域单值势．单位圆盘穿过场没有定义的 $z$ 轴，不能在这张圆盘上使用上式．

**例题：** 在电磁学中，法拉第电磁感应定律的微分形式为 $\nabla \times \vec{E} = -\frac{\partial \vec{B}}{\partial t}$．这表明变化的磁场会产生旋转的电场．

考虑一个流体速度场 $\vec{v} = -y\hat{i} + x\hat{j}$．计算其旋度并描述流体的运动．**解：**

$$
\nabla \times \vec{v} = \left(\dfrac{\partial (0)}{\partial y} - \dfrac{\partial (x)}{\partial z}\right)\hat{i} + \left(\dfrac{\partial (-y)}{\partial z} - \dfrac{\partial (0)}{\partial x}\right)\hat{j} + \left(\dfrac{\partial (x)}{\partial x} - \dfrac{\partial (-y)}{\partial y}\right)\hat{k}
$$

$$
\nabla \times \vec{v} = (0 - 0)\hat{i} + (0 - 0)\hat{j} + (1 - (-1))\hat{k} = 2\hat{k}
$$

旋度是一个指向 $+z$ 方向的常矢量．这意味着流体在 每一点都绕着 $z$ 轴作逆时针旋转，且旋转角速度处处相等．这描述了一个刚体旋转．

## 重要恒等式

以下是涉及梯度、散度和旋度的一些重要矢量恒等式：

-   **任意梯度的旋度为零**：

    $$
    \nabla \times (\nabla f) = \vec{0}
    $$

    对二阶连续可微的 $f$，计算旋度时，每个分量中的两个混合偏导数相等，因而相减得零．

-   **任意旋度的散度为零**：

    $$
    \nabla \cdot (\nabla \times \vec{F}) = 0
    $$

    对二阶连续可微的 $\vec F$，散度中的混合偏导数也两两抵消．例如，在一个球形区域内，连续可微且散度为零的磁场可以写成磁矢势的旋度 $\vec B=\nabla\times\vec A$．若整个定义域都有同一个光滑的磁矢势，则穿过域内任一闭合曲面的磁通量都应为零，因为斯托克斯定理把通量化成了边界环量，而闭合曲面没有边界．

-   **拉普拉斯算子（Laplacian）**：
    标量场的梯度的散度定义为拉普拉斯算子 $\nabla^2$ 或 $\Delta$：

    $$
    \nabla \cdot (\nabla f) = \nabla^2 f = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2} + \dfrac{\partial^2 f}{\partial z^2}
    $$

    拉普拉斯算子在许多物理方程中都非常重要，如拉普拉斯方程 $\nabla^2 f = 0$、泊松方程 $\nabla^2 f = \rho$ 和波动方程．
