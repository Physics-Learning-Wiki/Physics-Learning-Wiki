## 抛体运动（Projectile Motion）

抛体运动描述物体在重力作用下的平面曲线运动．它的关键在于：**加速度始终竖直向下且大小近似恒定**, 因此二维运动可以分解成两个独立的一维运动．

## 0. 模型与适用范围

本章默认以下理想化条件：

-   只受重力作用，忽略空气阻力与浮力．
-   研究区域不太大，可把 $g$ 视为常量．
-   地面参考系近似惯性系．

在这些条件下：

$$
\boldsymbol a=(0,-g).
$$

??? note "空气阻力会带来什么变化？"
    有空气阻力时，加速度不再恒定、轨迹不再是抛物线、射程与最优角度也会改变．本章不讨论该情形．

## 1. 运动分解（最核心的方法）

取 $x$ 水平向右、$y$ 竖直向上．

-   水平方向：$a_x=0$, 故为匀速运动．
-   竖直方向：$a_y=-g$, 故为匀加速运动．

### 1.1 初速度分解

设物体以初速度 $v_0$, 与水平面夹角为 $\theta$ 抛出，则：

$$
v_{0x} = v_0 \cos\theta, \quad v_{0y} = v_0 \sin\theta
$$

其中：

-   $v_{0x}$ 为水平分量．
-   $v_{0y}$ 为竖直分量．

### 1.2 水平运动（匀速）

水平方向为匀速直线运动：

$$
x = v_{0x} t = v_0 \cos\theta \cdot t
$$

### 1.3 竖直运动（匀加速）

竖直方向为匀加速直线运动：

1.  速度公式：

$$
v_y = v_{0y} - gt = v_0 \sin\theta - gt
$$

2.  位移公式：

$$
y = v_{0y}t - \dfrac{1}{2}gt^2 = v_0 \sin\theta \cdot t - \dfrac{1}{2}gt^2
$$

3.  速度与位移关系：

$$
v_y^2 = v_{0y}^2 - 2gy
$$

## 2. 参数方程与运动轨迹

更完整地写出位置随时间的参数方程（假设初位置为原点）：

$$
\begin{aligned}
x(t)&=v_0\cos\theta \cdot t,\\
y(t)&=v_0\sin\theta \cdot t-\frac12 gt^2.
\end{aligned}
$$

速度分量：

$$
v_x=v_0\cos\theta,\qquad v_y=v_0\sin\theta-gt.
$$

加速度分量：

$$
a_x=0,\qquad a_y=-g.
$$

### 2.1 消去时间得到轨迹方程

将时间 $t$ 消去，得到抛物线方程：

$$
y = x \tan\theta - \dfrac{g}{2v_0^2 \cos^2\theta} x^2
$$

其中：

-   $x$ 为水平位移．
-   $y$ 为竖直位移．

??? note "轨迹为什么是抛物线？"
    因为 $x$ 与 $t$ 成正比（匀速），而 $y$ 与 $t$ 是二次关系（匀加速）．将 $t=\frac{x}{v_0\cos\theta}$ 代入 $y(t)$, 就必然得到 $y$ 关于 $x$ 的二次函数．

## 3. 关键量（同高度起落）

以下结论适用于：发射点与落地点高度相同（常见的「平地斜抛」).

### 飞行时间

飞行时间由竖直方向运动决定，当物体回到初始高度时，$y = 0$:

$$
T = \dfrac{2v_{0y}}{g} = \dfrac{2v_0 \sin\theta}{g}
$$

### 最大高度

最大高度由竖直方向速度为零时的位置决定：

$$
h = \dfrac{v_{0y}^2}{2g} = \dfrac{(v_0 \sin\theta)^2}{2g}
$$

### 水平射程

水平射程由飞行时间和水平速度决定：

$$
R = v_{0x} \cdot T = \dfrac{v_0^2 \sin(2\theta)}{g}
$$

??? note "最远射程与最优角"
    

在同高度起落、忽略空气阻力时，$R\propto \sin(2\theta)$, 故当 $2\theta=90^\circ$ 时射程最大，即 $\theta=45^\circ .$

## 4. 水平抛与「从高处抛出」

### 4.1 水平抛（$\theta=0$)

水平抛是斜抛的特例：$v_{0y}=0$.

$$
x=v_0 t,\qquad y=-\frac12 gt^2.
$$

若从高度 $H$ 抛出并落地（取发射点为 $y=H$, 地面为 $y=0$):

$$
0=H-\frac12 gt^2\Rightarrow t=\sqrt{\dfrac{2H}{g}},
$$

水平位移（落点距投影点的距离）

$$
R=v_0 \cdot \sqrt{\frac{2H}{g}}.
$$

### 4.2 一般的「不同高度起落」

若发射点高度为 $y_0$, 落地点高度为 $y_f$, 则竖直位移 $\Delta y=y_f-y_0$.
由

$$
\Delta y=v_0\sin\theta \cdot t-\frac12 gt^2
$$

解出飞行时间 $t$（通常取正根），再代入 $x=v_0\cos\theta \cdot t$ 得射程．

??? note "二次方程的物理选根"
    解 $\Delta y=v_0\sin\theta\cdot t-\tfrac12 gt^2$ 得到两个根时：
    
    -   一个对应「上升途中/下降途中经过该高度」的时刻；
    -   若落地点是更低高度（如地面），通常取更大的正根．

## 5. 速度方向与一些常用结论

### 5.1 速度方向

速度与水平夹角 $\phi$ 满足

$$
  \tan\phi=\frac{v_y}{v_x}=\frac{v_0\sin\theta-gt}{v_0\cos\theta}.
$$

到最高点时 $v_y=0$, 速度水平．

### 5.2 最高点位置

到顶时间 $t_{\max}=\frac{v_0\sin\theta}{g}$, 代入 $x(t)$ 得

$$
x_{\max}=v_0\cos\theta\cdot t_{\max}=\frac{v_0^2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin(2\theta)}{2g}.
$$

可见在同高度起落时，最高点在射程中点（$x_{\max}=\frac{R}{2}$).

## 6. 互动实验：抛体运动数据实验室

<div data-plw-interactive data-lab="projectile-motion" markdown="1">
**此互动实验需要启用 JavaScript．** 启用后可以调节初速度、抛射角、抛出高度和重力加速度，记录多次实验，并用轨迹数据拟合重力加速度、比较不同角度的射程．
</div>

## 解题技巧

1.  **分解运动：** 将二维运动分解为水平和竖直两个独立的分量．
2.  **先解时间再求水平：** 多数题先由竖直方向解出 $t$, 再用 $x=v_x t$.
3.  **作图分析：** 画出运动轨迹和速度分解图，帮助理解物理过程．
4.  **单位换算：** 确保所有物理量的单位一致．

## 例题

### 例题 1

一颗炮弹以 $v_0 = 50 \mathrm{m/s}$ 的初速度从地面以 $\theta = 60^\circ$ 的仰角发射，忽略空气阻力，求：

1.  炮弹的飞行时间；
2.  最大高度；
3.  落地点与发射点的水平距离．

**解答：**

1.  **飞行时间：**

$T = \frac{2v_0 \sin\theta}{g} = \frac{2 \cdot 50 \cdot \sin 60^\circ}{9.8} \approx 8.84 \mathrm{s}.$

2.  **最大高度：** 竖直方向速度为零时达到最高点．

    $h = \frac{(v_0 \sin\theta)^2}{2g} = \frac{(50 \cdot \sin 60^\circ)^2}{2 \cdot 9.8} \approx 95.92 \mathrm{m}.$

3.  **水平射程：**

$R = \frac{v_0^2 \sin(2\theta)}{g} = \frac{50^2 \cdot \sin 120^\circ}{9.8} \approx 220.94 \mathrm{m}.$

??? note "例题 2: 水平抛（从高处）"
    物体以水平速度 $v_0 = 10 \mathrm{m/s}$ 从高度 $H = 20 \mathrm{m}$ 处抛出，忽略空气阻力，求落地时间与水平位移（取 $g = 9.8 \mathrm{m/s^2}$）．
    
    **解：**
    
    $$
    t = \sqrt{\frac{2H}{g}} = \sqrt{\frac{40}{9.8}} \approx 2.02 \mathrm{s},
    $$
    
    $$
    R = v_0 t \approx 10 \times 2.02 \approx 20.2 \mathrm{m}.
    $$
