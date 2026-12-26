---
author: Leafuke
status: review
description: "介绍匀变速直线运动（Uniformly Accelerated Motion），内容包括适用条件与符号约定、从定义推导三大基本公式、速度 - 时间关系．"
---

## 匀变速直线运动（Uniformly Accelerated Motion）

匀变速直线运动是指物体在一维（直线）上运动，且 **加速度为常量**：

$$
a=\text{常数}.
$$

它是中学与竞赛运动学中最常用的模型之一，许多题目（自由落体、上抛、刹车、追及）都可以归结到本章的结论．

## 0. 适用条件与符号约定

1.  运动限制在同一直线上．
2.  加速度在研究时间段内近似不变．
3.  一维中所有量均可带符号：$x,\,v,\,a$．

建议统一记号：

-   初时刻 $t_0=0$，初位置 $x_0$，初速度 $v_0$．
-   时刻 $t$ 的位置 $x$、速度 $v$．
-   位移 $\Delta x=x-x_0$．

??? note "匀变速 ≠ 匀速"
    匀变速是「加速度恒定」，速度一般随时间改变；只有当 $a=0$ 时才退化为匀速运动．

## 1. 从定义推导三大基本公式

### 1.1 速度 - 时间关系

由加速度定义 $a=\frac{dv}{dt}$ 且 $a$ 为常数：

$$
\dfrac{dv}{dt}=a
\quad\Rightarrow\quad
v(t)=v_0+at.
$$

### 1.2 位移 - 时间关系

又因为 $v=\frac{dx}{dt}$：

$$
\dfrac{dx}{dt}=v_0+at
\quad\Rightarrow\quad
x(t)=x_0+v_0 t+\frac12 a t^2.
$$

因此

$$
\Delta x=v_0 t+\frac12 a t^2.
$$

### 1.3 速度 - 位移关系（不含时间）

消去时间的一种常用做法是用链式法则：

$$
a=\dfrac{dv}{dt}=\dfrac{dv}{dx}\dfrac{dx}{dt}=v\dfrac{dv}{dx}.
$$

于是

$$
v\,dv=a\,dx
\quad\Rightarrow\quad
\int_{v_0}^{v}v\,dv=\int_{x_0}^{x}a\,dx
\Rightarrow\quad
\frac12\left(v^2-v_0^2\right)=a\,(x-x_0).
$$

得到

$$
\boxed{\ v^2=v_0^2+2a\Delta x\ }.
$$

??? note "什么时候用哪条公式？"
    -   已知 $t$：优先用 $v=v_0+at$、$\Delta x=v_0 t+\tfrac12 a t^2$．
    -   不想引入时间或题目不给 $t$：优先用 $v^2=v_0^2+2a\Delta x$．

## 2. 平均速度与位移的几何理解

对匀变速直线运动，$v-t$ 图像为直线，位移是该图下方（有符号）面积．

若从 $t=0$ 到 $t$，速度从 $v_0$ 线性变到 $v$，则平均速度

$$
\bar v=\dfrac{\Delta x}{t}=\dfrac{v_0+v}{2}.
$$

于是位移也可写为

$$
\Delta x=\bar v\,t=\dfrac{v_0+v}{2}\,t.
$$

这在解题中非常高效（尤其是已知 $v_0$、$v$、$t$ 的情形）．

## 3. 图像法总结

<span id="31-v-t-图像"></span>

### 3.1 速度随时间的图像

-   斜率：$a$
-   面积：$\Delta x$

<span id="32-x-t-图像"></span>

### 3.2 位置随时间的图像

$$
x=x_0+v_0 t+\frac12 a t^2
$$

是一条抛物线；其切线斜率为速度 $v$．

<span id="33-a-t-图像"></span>

### 3.3 加速度随时间的图像

匀变速下为常数水平线；面积给出 $\Delta v$．

## 4. 典型模型

### 4.1 自由落体（近地面，忽略空气阻力）

常取竖直向上为正方向，则重力加速度

$$
a=-g\quad (g\approx 9.8\,\mathrm{m/s^2}).
$$

从静止释放（$v_0=0$）且初位置 $y_0$：

$$
v=-gt,\qquad y=y_0-\frac12 gt^2.
$$

若关心下落高度 $h=y_0-y$，则

$$
h=\frac12 gt^2,\qquad v^2=2gh.
$$

### 4.2 竖直上抛

仍取向上为正，则 $a=-g$．若初速度 $v_0>0$：

-   到达最高点时 $v=0$，因此到顶时间

$$
t_{\max}=\dfrac{v_0}{g}.
$$

-   最大高度增量

$$
\Delta y_{\max}=\dfrac{v_0^2}{2g}.
$$

### 4.3 刹车/制动距离

若汽车以初速度 $v_0$ 刹车，近似做匀减速（$a<0$），直到停下 $v=0$．

由 $v^2=v_0^2+2a\Delta x$ 得制动距离

$$
\Delta x_{\text{stop}}=\dfrac{-v_0^2}{2a}=\dfrac{v_0^2}{2|a|}.
$$

该结论在估算题中非常常用．

## 5. 解题套路：分段、追及与相遇

若运动分为多个阶段，每段都有自己的 $a$、$v_0$、$x_0$．
关键是写清连接条件：

-   上一段末速度 = 下一段初速度
-   上一段末位置 = 下一段初位置

追及/相遇问题通常写成

$$
x_A(t)=x_B(t)
$$

或用相对运动

$$
\Delta x_{A/B}(t)=0.
$$

## 6. 例题

??? note "例题 1：已知 $v_0,a,t$ 求位移"
    一物体以 $v_0=5\,\mathrm{m/s}$ 做匀加速直线运动，加速度 $a=2\,\mathrm{m/s^2}$，求 $t=3\,\mathrm{s}$ 内的位移．
    
    **解：**
    
    $$
    \Delta x=v_0 t+\frac12 a t^2  
    =5\times 3+\frac12\times 2\times 3^2  
    =15+9=24\,\mathrm{m}.  
    $$

??? note "例题 2：已知制动距离反求减速度"
    某车以 $v_0=20\,\mathrm{m/s}$ 刹车，$30\,\mathrm{m}$ 后停下，求其加速度（取前进方向为正）．
    
    **解：**
    
    $$
    0=v_0^2+2a\Delta x  
    \Rightarrow a=-\dfrac{v_0^2}{2\Delta x}  
    =-\dfrac{20^2}{2\times 30}  
    =-\dfrac{400}{60}\approx -6.67\,\mathrm{m/s^2}.  
    $$
