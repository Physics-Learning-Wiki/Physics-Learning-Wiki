---
status: review
author: Physics Learning Wiki Team
description: 从单位点源建立格林函数，用连续性与导数跳跃构造有限热杆的响应，再积分求稳态温度．
---

## 格林函数方法

<a id="物理问题引入为什么微分方程可以变成积分卷积"></a>

一根细杆的两端保持恒温，杆内各处都在发热．要知道某个位置的稳态温度，可以先问一小段热源会使那里升温多少．只要求出一个单位点源造成的温度变化，就能利用方程的线性把各处的贡献加起来．格林函数就是这个单位点源在指定边界条件下的响应．

<a id="1-格林函数的基本定义与代数思想"></a>

## 1. 点源与积分核

### 1.1 点源响应方程

设 $\mathcal L u=f$ 是一个线性方程，原问题给出了齐次边界条件，并且这些条件能为所考虑的源选出唯一的解．在一维选定源点 $\xi$ 后，格林函数 $G(x,\xi)$ 满足

$$
\mathcal L_x G(x,\xi)=\delta(x-\xi).
$$

这里 $x$ 是**场点**，也就是观察响应的位置．$\xi$ 是**源点**，也就是单位源所在的位置．下标 $x$ 表示微分算子只对场点变量作用．固定 $\xi$ 时，$G$ 关于 $x$ 满足与原问题相同的齐次边界条件．[狄拉克 $\delta$ 函数](../transforms/delta-function.md)把单位强度集中在源点，因此源点以外的 $G$ 满足齐次方程．

<a id="12-积分卷积直接给出通解"></a>

### 1.2 连续源的积分叠加

计算给定位置 $x$ 的总响应时，固定 $x$，再让源点 $\xi$ 遍历区间 $(a,b)$．各处源的强度为 $f(\xi)\,\mathrm{d}\xi$，乘以对应的单位响应并积分，得到

$$
u(x)=\int_a^b G(x,\xi)f(\xi)\,\mathrm{d}\xi.
$$

将 $\mathcal L_x$ 作用到积分中的 $G$ 上，$\delta(x-\xi)$ 会选出 $f(x)$，所以积分满足原方程．因为每个单位响应都满足齐次边界条件，积分也满足这些条件．这个积分核表示了在给定边界条件下的逆算子．如果问题在整条实轴上且具有平移不变性，$G$ 只依赖于 $x-\xi$，上述积分就成为[卷积](../transforms/fourier-transform.md)．有限区间的边界会限制平移，通常要保留 $x,\xi$ 两个变量．

### 1.3 源点处的连续性和跳跃

以 $\mathcal L u=-(pu')'+q u$ 为例，假设 $p$ 连续可微并且 $p>0$，$q$ 连续．在源点两侧分别解齐次方程，并使 $G$ 在 $x=\xi$ 连续．如果 $G$ 本身有跳跃，求两次导数就会产生 $\delta'$，而指定的单位点源只含 $\delta$．

把点源方程对 $x$ 从 $\xi-\epsilon$ 积分到 $\xi+\epsilon$．右侧的积分为 1．令 $\epsilon\to0^+$，有界的 $qG$ 在这段小区间内的积分趋于零，因此

$$
-\big[pG_x\big]_{\xi^-}^{\xi^+}=1,\qquad
p(\xi)G_x(\xi^+,\xi)-p(\xi)G_x(\xi^-,\xi)=-1.
$$

方括号表示右侧极限减去左侧极限．这里的负号来自算子首项的负号．它会在热杆例子中给出源点两侧斜率的改变．

<a id="4-物理经典范例"></a>

## 2. 两端恒温、内部均匀发热的杆

设长度为 $L$ 的均匀细杆侧面绝热，两端保持 $T_{\mathrm b}$，杆内体积产热率为常量 $s>0$，导热系数为常量 $\kappa>0$．稳态时令 $u=T-T_{\mathrm b}$，由热量平衡得

$$
-u''=\dfrac{s}{\kappa},\qquad u(0)=u(L)=0.
$$

对算子 $-\mathrm{d}^2/\mathrm{d}x^2$，源点以外的格林函数二阶导数为零．考虑到两端都取零，可以在 $x<\xi$ 一段写成 $Ax$，在 $x>\xi$ 一段写成 $B(L-x)$．连续性给出 $A\xi=B(L-\xi)$，导数跳跃给出 $-B-A=-1$，因而

$$
G(x,\xi)=
\begin{cases}
\dfrac{x(L-\xi)}{L}, & 0\le x\le \xi,\\[4pt]
\dfrac{\xi(L-x)}{L}, & \xi\le x\le L.
\end{cases}
$$

![固定源点时的格林函数曲线．曲线从左端的零点上升到源点，再降到右端的零点．](./images/greens-function-unit-source.svg)

固定源点时，曲线在源点的斜率跳跃为 $-1$，因此负二阶导数给出强度为正的单位源．

给定场点 $x$ 时，要在 $\xi=x$ 处分开对源的积分．第一段积分用源点在场点左侧的表达式，即含 $\xi(L-x)$ 的一支．于是

$$
\begin{aligned}
u(x)
&=\dfrac{s}{\kappa}
\left[\int_0^x \dfrac{\xi(L-x)}{L}\,\mathrm{d}\xi
+\int_x^L \dfrac{x(L-\xi)}{L}\,\mathrm{d}\xi\right]\\
&=\dfrac{s}{2\kappa}\,x(L-x).
\end{aligned}
$$

所得温度为 $T_{\mathrm b}+u$．直接计算可验得 $-\kappa u''=s$，且 $u$ 在两端均为零．温度的最高点在杆中央，热量向两端流出．两端向外的热流密度各为 $sL/2$，相加恰好对应整根杆的体积产热量除以横截面积．

**练习**　将上例的右端改为绝热，左端仍保持 $T_{\mathrm b}$，杆内仍均匀发热．单位点源的响应在源点右侧有什么变化？求稳态温度，并检验热量从哪里流出．

??? note "核对解答"
    右端变为 $G_x(L,\xi)=0$，故源点右侧的直线段必须水平．左段斜率为 1 才能使跳跃为 $-1$，再由连续性得到 $G(x,\xi)=\min(x,\xi)$．因此
    
    $$
    T(x)=T_{\mathrm b}
    +\dfrac{s}{\kappa}\left(\int_0^x\xi\,\mathrm{d}\xi+\int_x^L x\,\mathrm{d}\xi\right)
    =T_{\mathrm b}+\dfrac{s}{\kappa}x\left(L-\dfrac{x}{2}\right).
    $$
    
    $T_x(L)=0$，所以热量只从左端流出，向外热流密度为 $\kappa T_x(0)=sL$．

<a id="2-格林函数的对称互易性-reciprocity"></a><a id="2-格林函数的对称互易性reciprocity"></a>

## 3. 对称互易性

对实系数的[自伴边值问题](./sturm-liouville.md#自伴端点条件)，只要逆算子存在，交换源点和场点就有 $G(x,\xi)=G(\xi,x)$．例如，上面的两端恒温热杆中，$G$ 等于 $x,\xi$ 中较小的一个乘以 $L$ 减去较大的一个，再除以 $L$．交换位置不会改变这个表达式．

一般地，可以分别用 $G(\cdot,x)$ 和 $G(\cdot,\xi)$ 作为分部积分恒等式中的两个函数．边界项消失后，两侧的点源各自选出另一响应在源点的值，这就得到互易性．若自伴问题的系数或边界条件是复数，内积中的复共轭给出 $G(x,\xi)=G^*(\xi,x)$．

<a id="3-本征函数展开法谱表示"></a>

## 4. 特征函数展开法

设 $\mathcal L y_n=\lambda_n w y_n$ 的特征函数按权函数 $w$ 正交归一，并构成完备系．固定源点 $\xi$，把 $G$ 关于 $x$ 展开成 $\sum_n c_n(\xi)y_n(x)$．将 $\mathcal L_xG=\delta(x-\xi)$ 两侧乘以 $y_n^*(x)$ 再对 $x$ 积分．左侧靠 $w$ 加权的正交性留下 $\lambda_n c_n(\xi)$，右侧由筛选性给出 $y_n^*(\xi)$．若所有 $\lambda_n$ 非零，就有

$$
G(x,\xi)=\sum_n \dfrac{y_n(x)y_n^*(\xi)}{\lambda_n}.
$$

这里 $\mathcal L_xG=\delta(x-\xi)$，且源方程写成 $\mathcal L u=f$，所以计算 $u$ 的源积分使用 $\mathrm{d}\xi$．如果把同一问题写成 $w^{-1}\mathcal L u=g$，那么 $f=wg$，源积分就要使用 $w(\xi)\,\mathrm{d}\xi$．

两端都绝热时，常函数是 $-\mathrm{d}^2/\mathrm{d}x^2$ 的零模，不能用上式的分母求逆．对 $-u''=f$ 积分可得 $\int_0^L f(x)\,\mathrm{d}x=0$，这就是源与齐次绝热边界的相容条件．即使相容，给解加上任意常数也不改变方程或边界条件．若规定解的平均值为零，可以在与常数正交的空间上求逆．

## 5. 电磁学中的点源

<a id="41-静电场镜像法半空间格林函数的构造"></a>

### 5.1 接地平面的静电镜像

设接地导体平面位于 $z=0$，实际源点为 $\boldsymbol r'=(0,0,d)$ 且 $d>0$．上半空间的算子取 $-\nabla^2$．用自由空间单位点源解，并在区域外的 $\boldsymbol r''=(0,0,-d)$ 放置一个负的单位镜像源，就得到

$$
G(\boldsymbol r,\boldsymbol r')=
\dfrac{1}{4\pi|\boldsymbol r-\boldsymbol r'|}
-\dfrac{1}{4\pi|\boldsymbol r-\boldsymbol r''|}.
$$

在平面上，两段距离相等，故 $G=0$．镜像源位于求解区域之外，所以在上半空间取 $-\nabla^2 G$ 时只有真实源点留下 $\delta$．如果真实点电荷为 $Q$，在无穷远处电势趋于零的条件下，电势就是 $QG/\varepsilon_0$．这给出了[镜像法](concept:image-charge-method)利用区域外的源满足边界的一个例子．

<a id="42-电动力学时变波动方程与推迟势"></a>

### 5.2 真空波动方程与推迟势

在无界真空、洛伦兹规范下，矢势的算子取 $\mathcal L=c^{-2}\partial_t^2-\nabla^2$，源为 $\mu_0\boldsymbol J$，其中 $c$ 为光速、$\boldsymbol J$ 为电流密度．选择先有源、后有响应的解时，点源从 $\boldsymbol r'$ 传播到 $\boldsymbol r$ 需要时间 $R/c$，其中 $R=|\boldsymbol r-\boldsymbol r'|$．相应的推迟格林函数为

$$
G_{\mathrm{ret}}(\boldsymbol r,t;\boldsymbol r',t')
=\dfrac{\delta(t-t'-R/c)}{4\pi R}.
$$

对源时刻 $t'$ 积分后，$\delta$ 只留下 $t'=t-R/c$ 处的电流密度．因此，对无外加入射场的推迟解，矢势为

$$
\boldsymbol A(\boldsymbol r,t)=\dfrac{\mu_0}{4\pi}
\int_{\mathbb R^3}
\dfrac{\boldsymbol J(\boldsymbol r',t-R/c)}{R}\,\mathrm{d}^3\boldsymbol r'.
$$

<a id="5-学习衔接"></a>

## 6. 学习衔接

[矢量积分定理](../vector-analysis/integral-theorems.md)从格林第二恒等式解释源积分与边界积分的关系．在量子力学中，传播子与预解算子也有格林函数积分表示．圆柱和球面上的边值问题可继续查阅[特殊函数导读](../special-functions.md)．
