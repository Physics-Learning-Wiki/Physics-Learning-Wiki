---

status: review
description: "介绍转动惯量（Moment of Inertia），内容包括转动惯量的定义、常见刚体的转动惯量推导、均匀细棒绕中心轴转动．"
---

<a id="转动惯量-moment-of-inertia"></a>

## 转动惯量（Moment of Inertia）

转动惯量是描述刚体绕某一转轴转动时惯性大小的物理量．它是刚体力学中的一个重要概念，与直线运动中的质量有着密切的对应关系．转动惯量不仅取决于刚体的质量，还与质量分布及转轴的位置密切相关．

***

## 1. 转动惯量的定义

转动惯量的数学定义为：

$$
I = \int r^2 \, \mathrm{d}m
$$

其中：

-   $I$ 是转动惯量，单位为 $\mathrm{kg \cdot m^2}$；
-   $r$ 是刚体中质量元 $\mathrm{d}m$ 到转轴的垂直距离；
-   $\mathrm{d}m$ 是刚体中微小质量元．

转动惯量在转动运动中对应于直线运动中的质量．质量描述物体对线性加速度的抗性，而转动惯量描述物体对角加速度的抗性．

***

## 2. 常见刚体的转动惯量推导

以下是几种常见刚体的转动惯量及其推导过程：

### 2.1 均匀细棒绕中心轴转动

**刚体描述**：一根长度为 $L$、质量为 $M$ 的均匀细棒，绕其中心垂直于棒的轴转动．

**推导过程**：

1.  取细棒的微小质量元 $\mathrm{d}m$，其长度为 $\mathrm{d}x$，质量为：

$$
\mathrm{d}m = \dfrac{M}{L} \mathrm{d}x
$$

2.  到转轴的距离为 $r = x$，转动惯量为：

$$
I = \int_{-L/2}^{L/2} x^2 \mathrm{d}m = \int_{-L/2}^{L/2} x^2 \dfrac{M}{L} \mathrm{d}x
$$

3.  计算积分：

$$
I = \dfrac{M}{L} \int_{-L/2}^{L/2} x^2 \mathrm{d}x = \dfrac{M}{L} \cdot \dfrac{1}{3} \left[ x^3 \right]_{-L/2}^{L/2} = \dfrac{1}{12}ML^2
$$

**结果**：

$$
I = \dfrac{1}{12}ML^2
$$

***

### 2.2 均匀圆盘绕中心轴转动

**刚体描述**：一质量为 $M$、半径为 $R$ 的均匀圆盘，绕其中心垂直于圆盘平面的轴转动．

**推导过程**：

1.  取圆盘上的微小质量元 $\mathrm{d}m$，其面积为 $\mathrm{d}A = 2\pi r \, \mathrm{d}r$，质量为：

$$
\mathrm{d}m = \dfrac{M}{\pi R^2} \cdot 2\pi r \, \mathrm{d}r = \dfrac{2M}{R^2} r \, \mathrm{d}r
$$

2.  到转轴的距离为 $r$，转动惯量为：

$$
I = \int_0^R r^2 \mathrm{d}m = \int_0^R r^2 \cdot \dfrac{2M}{R^2} r \, \mathrm{d}r
$$

3.  计算积分：

$$
I = \dfrac{2M}{R^2} \int_0^R r^3 \, \mathrm{d}r = \dfrac{2M}{R^2} \cdot \dfrac{1}{4}r^4 \Big|_0^R = \dfrac{1}{2}MR^2
$$

**结果**：

$$
I = \dfrac{1}{2}MR^2
$$

***

### 2.3 均匀实心球绕直径转动

**刚体描述**：一质量为 $M$、半径为 $R$ 的均匀实心球，绕其直径转动．

**推导过程**：

取球心为原点，以转轴为极轴．把球分成半径为 $r$、厚度为 $\mathrm{d}r$ 的薄球壳．同一球壳上，靠近两极的质量离转轴很近，赤道上的质量离转轴最远，因此还要沿纬圈把球壳分成细带．

设 $\theta$ 是从球心指向细带的半径与极轴的夹角，则细带到转轴的距离为 $r\sin\theta$．用纬圈周长 $2\pi r\sin\theta$ 乘以带宽 $r\,\mathrm{d}\theta$ 得到细带的面积．再乘以壳厚 $\mathrm{d}r$ 和球的密度 $\rho=3M/(4\pi R^3)$，即可得到细带的质量

$$
\mathrm{d}m=\rho\,(2\pi r\sin\theta)(r\,\mathrm{d}\theta)\,\mathrm{d}r.
$$

每条细带对转动惯量的贡献为 $(r\sin\theta)^2\,\mathrm{d}m$．沿极角从北极积到南极，再沿半径从球心积到球面，得到

$$
I=2\pi\rho\int_0^R r^4\,\mathrm{d}r\int_0^\pi \sin^3\theta\,\mathrm{d}\theta
=2\pi\rho\,\dfrac{R^5}{5}\cdot\dfrac{4}{3}
=\dfrac{2}{5}MR^2.
$$

***

## 3. 常见刚体的转动惯量表

| 刚体类型  | 转轴位置        | 转动惯量 $I$           | 图示                                                   |
| ----- | ----------- | ------------------ | ---------------------------------------------------- |
| 均匀细棒  | 通过中心垂直于棒的轴  | $\frac{1}{12}ML^2$ | ![细棒中心轴](../images/rod_center_axis.png)              |
| 均匀细棒  | 通过一端垂直于棒的轴  | $\frac{1}{3}ML^2$  | ![细棒端轴](../images/rod_end_axis.png)                  |
| 均匀圆盘  | 通过中心垂直于圆盘的轴 | $\frac{1}{2}MR^2$  | ![圆盘中心轴](../images/disk_center_axis.png)             |
| 均匀圆盘  | 通过直径        | $\frac{1}{4}MR^2$  | ![圆盘直径轴](../images/disk_diameter_axis.png)           |
| 均匀圆环  | 通过中心垂直于圆环的轴 | $MR^2$             | ![圆环中心轴](../images/ring_center_axis.png)             |
| 均匀实心球 | 通过直径        | $\frac{2}{5}MR^2$  | ![实心球直径轴](../images/solid_sphere_diameter_axis.png)  |
| 均匀薄球壳 | 通过直径        | $\frac{2}{3}MR^2$  | ![空心球直径轴](../images/hollow_sphere_diameter_axis.png) |
| 均匀正方体 | 通过中心垂直于某一面  | $\frac{1}{6}Ma^2$  | ![正方体中心轴](../images/cube_center_axis.png)            |
| 均匀正方体 | 通过一条边       | $\frac{2}{3}Ma^2$  | ![正方体边轴](../images/cube_edge_axis.png)               |

***

<a id="4-平行轴定理-parallel-axis-theorem"></a>

## 4. 平行轴定理（Parallel Axis Theorem）

平行轴定理用于计算刚体绕平行于其质心轴的任意轴的转动惯量．它的数学表达式为：

$$
I = I_c + Md^2
$$

其中：

-   $I$ 是刚体绕新轴的转动惯量；
-   $I_c$ 是刚体绕质心轴的转动惯量；
-   $M$ 是刚体的总质量；
-   $d$ 是新轴与质心轴之间的距离．

**应用场景**：
平行轴定理在计算非质心轴转动惯量时非常有用．例如，计算一根均匀细棒绕一端转动的转动惯量时，可以利用平行轴定理：

$$
I = I_c + Md^2 = \dfrac{1}{12}ML^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3}ML^2
$$

再看表中棱长为 $a$ 的均匀正方体．沿棱的方向看，棱轴和平行的质心轴分别投影在正方形的顶点和中心．两轴相距半条面对角线，即 $d=a/\sqrt{2}$，所以绕棱的转动惯量为 $Ma^2/6+M(a/\sqrt{2})^2=2Ma^2/3$．

***

<a id="5-正交轴定理-perpendicular-axis-theorem"></a>

## 5. 垂直轴定理（Perpendicular Axis Theorem）

垂直轴定理适用于平面刚体，描述了刚体绕两条互相垂直且位于刚体平面内的轴与绕垂直于平面的轴的转动惯量之间的关系．其数学表达式为：

$$
I_z = I_x + I_y
$$

其中：

-   $I_z$ 是刚体绕垂直于平面的轴的转动惯量；
-   $I_x$ 和 $I_y$ 是刚体绕平面内两条互相垂直轴的转动惯量．

**应用场景**：
垂直轴定理在计算平面刚体（如圆盘、矩形板）绕垂直于平面的轴的转动惯量时非常有用．例如，对于均匀圆盘：

-   绕直径的转动惯量为 $I_x = I_y = \frac{1}{4}MR^2$；
-   绕垂直于圆盘平面的轴的转动惯量为：

$$
I_z = I_x + I_y = \dfrac{1}{4}MR^2 + \dfrac{1}{4}MR^2 = \dfrac{1}{2}MR^2
$$

***
