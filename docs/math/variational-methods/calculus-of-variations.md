---
status: review
author: Physics Learning Wiki Team
description: 从固定端点的路径扰动推导欧拉–拉格朗日方程，区分驻值与极小值，并用自由粒子检查作用量原理．
---

## 变分法基础与欧拉 - 拉格朗日方程

## 物理问题引入：大自然为什么要追求「极值」？

在牛顿力学中，可以根据质点在某一时刻的受力求加速度．变分法把问题换成整段路径的比较．保持出发和到达事件不变，如果把中间的路径稍微改动，作用量的一阶变化是否为零？

-   **费马原理** 让几何光学中的实际光路对应于光程的驻值，未必是所有路径中最短的．
-   **最速降线问题** 在均匀重力场、无摩擦、由静止释放的模型中，要求找到从一点到另一较低点的最省时轨道．
-   **哈密顿原理** 要求作用量在允许的路径变化下一阶变化为零．满足这个条件的路径也可能是鞍点，不能由此保证极小或唯一．

***

## 1. 泛函与变分概念

<a id="11-泛函-functional"></a>

### 1.1 泛函（Functional）

-   **普通函数**：输入一个实数 $x$，输出一个实数 $f(x)$；
-   **泛函**：输入一个 **整条函数曲线**  $y(x)$，输出一个实数值 $J[y]$．

在物理中最常见的泛函是由积分给出的：

$$
J[y] = \int_{x_1}^{x_2} L\left(x, y(x), y'(x)\right) \mathrm{d}x
$$

其中被积函数 $L$ 称为 **拉格朗日被积式**，$y'(x) = \dfrac{\mathrm{d}y}{\mathrm{d}x}$，固定两端点边界条件 $y(x_1) = y_1, y(x_2) = y_2$．

<span id="12-泛函的变分-delta-y"></span>

### 1.2 函数的扰动与泛函的变分

设待检验的光滑路径为 $y(x)$，考虑其邻近的任意微扰测试路径：

$$
Y(x) = y(x) + \epsilon \eta(x)
$$

其中 $\epsilon$ 为微小实参数，$\eta(x)$ 为任意光滑变分方向函数，且在固定端点处扰动为零：$\eta(x_1) = \eta(x_2) = 0$．
定义路径的 **变分** 为固定自变量 $x$ 时的虚位移变化：

$$
\delta y = Y(x) - y(x) = \epsilon \eta(x)
$$

***

## 2. 欧拉 - 拉格朗日方程的经典推导

泛函 $J$ 沿微扰路径取值为参数 $\epsilon$ 的函数：

$$
J(\epsilon) = \int_{x_1}^{x_2} L(x, y + \epsilon\eta, y' + \epsilon\eta') \mathrm{d}x
$$

泛函在该路径取驻值的条件是：对任意变分方向 $\eta(x)$，一阶导数均严格为零：$\left.\dfrac{\mathrm{d}J}{\mathrm{d}\epsilon}\right|_{\epsilon=0} = 0$．
在积分号下求导并利用链式法则：

$$
\left.\dfrac{\mathrm{d}J}{\mathrm{d}\epsilon}\right|_{\epsilon=0} = \int_{x_1}^{x_2} \left[ \dfrac{\partial L}{\partial y} \eta(x) + \dfrac{\partial L}{\partial y'} \eta'(x) \right] \mathrm{d}x = 0
$$

对第二项进行 **分部积分**：

$$
\int_{x_1}^{x_2} \dfrac{\partial L}{\partial y'} \eta'(x) \mathrm{d}x = \left. \dfrac{\partial L}{\partial y'} \eta(x) \right|_{x_1}^{x_2} - \int_{x_1}^{x_2} \dfrac{\mathrm{d}}{\mathrm{d}x}\left( \dfrac{\partial L}{\partial y'} \right) \eta(x) \mathrm{d}x
$$

利用两端固定条件 $\eta(x_1) = \eta(x_2) = 0$，边界项自动消失！合并得：

$$
\int_{x_1}^{x_2} \left[ \dfrac{\partial L}{\partial y} - \dfrac{\mathrm{d}}{\mathrm{d}x}\left( \dfrac{\partial L}{\partial y'} \right) \right] \eta(x) \mathrm{d}x = 0
$$

根据变分引理，由于测试函数 $\eta(x)$ 具有任意性，中括号内的表达式必须处处为零！
由此推导出变分法的核心方程——**欧拉 - 拉格朗日方程（Euler–Lagrange Equation）**：

$$
\dfrac{\partial L}{\partial y} - \dfrac{\mathrm{d}}{\mathrm{d}x}\left( \dfrac{\partial L}{\partial y'} \right) = 0
$$

***

## 3. 多变量推广与高阶体系

若物理系统包含 $N$ 个独立的广义坐标 $q_1(t), \dots, q_N(t)$，泛函为时间作用量：

$$
S[q_1, \dots, q_N] = \int_{t_1}^{t_2} L(q_k, \dot{q}_k, t) \mathrm{d}t
$$

独立变分 $\delta q_k(t)$ 直接给出 $N$ 个联立的二阶微分方程组：

$$
\dfrac{\partial L}{\partial q_k} - \dfrac{\mathrm{d}}{\mathrm{d}t}\left( \dfrac{\partial L}{\partial \dot{q}_k} \right) = 0 \quad (k = 1, 2, \dots, N)
$$

这就是理论力学中著名的 **第二类拉格朗日方程**！

***

## 4. 物理皇冠应用：哈密顿原理与诺特定理

<a id="41-哈密顿原理-hamiltons-principle"></a>

### 4.1 哈密顿原理（Hamilton's Principle）

在完整理想约束下，用独立广义坐标描述受保守力作用的质点系，取 $L=T-V$．固定两端时刻与位形，真实运动满足 $\delta S=0$．例如取一维自由粒子 $L=m\dot x^2/2$，对速度的偏导为 $\partial L/\partial\dot x=m\dot x$，而 $\partial L/\partial x=0$．代回上式，得 $m\ddot x=0$，与匀速直线运动一致．若有耗散力，要另行处理，见 [非保守力](../../mechanics/analytical/nonconservative-forces.md)．

<a id="42-诺特定理-noethers-theorem"></a>

### 4.2 诺特定理（Noether's Theorem）

诺特（Emmy Noether）定理把作用量的连续全局对称性与沿运动方程成立的守恒律联系起来．对笛卡尔坐标中动能为通常二次型、势能只依赖位置的力学系统，有以下对应关系．

-   时间平移不变性 $\implies$ 机械能守恒；
-   空间平移不变性 $\implies$ 动量守恒；
-   空间各向同性（旋转不变性）$\implies$ 角动量守恒．

***

## 5. 学习衔接

-   **理论力学主干**：在 [理论力学：拉格朗日力学](../../mechanics/analytical/lagrangian.md) 中掌握广义坐标动力学实战；
-   **微分方程接口**：由欧拉 - 拉格朗日方程导出的常微分方程求解，参见 [二阶常微分方程](../differential-equations/second-order-ode.md)．
