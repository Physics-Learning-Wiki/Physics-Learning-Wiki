---
status: review
author: Physics Learning Wiki Team
description: 从两端固定的弦学会求空间模态和投影初值，再解端温随时间变化的热杆，理解端温、热流与零模怎样进入解．
page_id: math.differential-equations.separation-of-variables
learning_objectives:
  - id: math.differential-equations.separation-of-variables.heat-boundary-lifting
    title: 齐次化热杆边界并投影
    anchor: heat-boundary-lifting
assessments:
  - set: math.mathematical-methods.practice-boundaries
    placement: footer
---

## 偏微分方程分离变量法

<a id="物理问题引入两端固定的弦为什么只允许特定频率振荡"></a>

将一根两端固定的弦拉开再松手，初始形状可以是折线．要写出它之后的运动，可以先找形状固定、只改变振幅的驻波，再用这些驻波拼出给定的初始位移和速度．每个驻波都要满足弦的两个端点条件，因此只有一列波数可以留下来．

<a id="1-分离变量法四步通用范式"></a>

## 1. 固定弦的驻波与初值

取弦的平衡位置为 $0\le x\le L$，记横向位移为 $u(x,t)$．弦的张力和线密度恒定，振幅足够小，沿弦的斜率远小于 1．忽略阻力与外力，波速 $v$ 为常量．[弦微元的受力](./pde-intro.md#11-波动方程)给出定解问题

$$
\begin{aligned}
u_{tt}&=v^2u_{xx} && (0<x<L,\ t>0),\\
u(0,t)&=u(L,t)=0,\\
u(x,0)&=f(x),\qquad u_t(x,0)=g(x).
\end{aligned}
$$

下标表示偏导数，$f$ 和 $g$ 分别是给定的初始位移和速度．

<a id="第一步设乘积解变量解耦"></a>

### 第一步　分离空间与时间

设 $u(x,t)=X(x)\Theta(t)$，代入方程可得 $X\Theta''=v^2X''\Theta$．在乘积非零的地方，$X''/X=\Theta''/(v^2\Theta)$．固定任意一个使 $\Theta$ 非零的时刻，左边就等于右边的同一个数．记这个数为 $-\lambda$，这样空间方程可写成

$$
-X''=\lambda X,\qquad \Theta''+v^2\lambda\Theta=0.
$$

节点处可以直接用乘积方程检验．例如，固定刚才那个时刻并在乘积方程中除以非零的 $\Theta$，即使 $X(x)=0$ 也能得到空间方程．用任意一个 $X$ 非零的位置就能同样得到所有时刻的时间方程．

<a id="第二步结合齐次边界求解空间本征值问题"></a>

### 第二步　用端点条件筛选空间模态

固定端条件给出 $X(0)=X(L)=0$，因为非零模态的 $\Theta$ 会在某些时刻取非零值．要检验 $\lambda$ 的符号，将空间方程乘以 $X^*$ 后在整根弦上积分．分部积分产生的端点项含有 $X^*$，所以在两端都为零．于是

$$
\lambda\int_0^L |X|^2\,\mathrm{d}x=\int_0^L |X'|^2\,\mathrm{d}x.
$$

只要 $X$ 是非零解，积分就给出 $\lambda>0$，因为 $X'$ 恒为零时 $X$ 会是常数，又必须在端点取零．令 $k=\sqrt{\lambda}$，通解为 $C\cos(kx)+D\sin(kx)$．左端条件给出 $C=0$，因此剩下的正弦项只有在 $\sin(kL)=0$ 时才可能让右端也固定．

$$
k_n=\dfrac{n\pi}{L},\qquad
\lambda_n=k_n^2,\qquad
X_n(x)=\sin(k_nx),\qquad n=1,2,\ldots
$$

$\lambda$ 在分离时只是一个待定常数．当 $\lambda=\lambda_n$ 时，空间方程才有满足端点条件的非零解 $X_n$．因此 $\lambda_n$ 称为这个边值问题的特征值，$X_n$ 称为对应的特征函数．

<a id="第三步求解时间方程构造简正模"></a>

### 第三步　求每个模态的时间演化

把 $\lambda_n$ 代入时间方程，便得到固有角频率 $\omega_n=vk_n$ 的谐振子．相应的驻波为

$$
u_n(x,t)=X_n(x)\big[A_n\cos(\omega_nt)+B_n\sin(\omega_nt)\big].
$$

该模态在 $X_n$ 的零点处始终静止，所以这些位置称为**波节**．

<a id="第四步线性叠加满足非齐次初始条件"></a>

### 第四步　投影初始位移和速度

波动方程和固定端条件都是线性齐次的，因此可以叠加这些驻波．令 $t=0$，位移的模态系数为 $A_n$．对叠加式求时间导数再令 $t=0$，速度的模态系数便是 $\omega_n B_n$．

$$
f(x)=\sum_{n=1}^\infty A_nX_n(x),\qquad
g(x)=\sum_{n=1}^\infty \omega_n B_nX_n(x).
$$

要取出第 $m$ 个系数，将等式两边乘以 $X_m$ 后对 $x$ 从 0 到 $L$ 积分．任意两个不同的正弦模态在此区间上的乘积积分为零，同一模态的平方积分为 $L/2$．这个操作叫**投影**，它从初值中取出了对应模态的分量．

$$
A_m=\dfrac{2}{L}\int_0^L f(x)X_m(x)\,\mathrm{d}x,\qquad
B_m=\dfrac{2}{L\omega_m}\int_0^L g(x)X_m(x)\,\mathrm{d}x.
$$

将这些系数代回 $u=\sum_n u_n$ 就得到解．例如，让弦从静止释放，且初始位移为 $aX_1+(a/2)X_2$，则只有第 1、2 个模态出现，时间因子分别为 $\cos(\omega_1t)$ 和 $\cos(\omega_2t)$．各项满足固定端条件，可以直接逐项验证这个有限和．

对一般初值，正弦系在平方可积函数空间中完备，因此初值展开至少可按均方收敛来理解．如果要把无限和逐项求二阶导数，需要额外的正则性．例如，光滑且在两端附近恒为零的初值允许逐项验证波动方程．连续的折线形初始位移配上零初速度会给出有限能量解．折点沿弦传播，解在折点可以没有二阶导数，波动方程在弱意义下成立．

**练习**　保持弦左端固定，将右端改为可以沿竖直方向无摩擦滑动的轻环．弦的右端斜率为零．写出最低两个正波数，并求出初始位移 $a\sin[3\pi x/(2L)]$、初速度为零时的位移．

??? note "核对解答"
    左端给出 $X=C\sin(kx)$，右端给出 $X'(L)=Ck\cos(kL)=0$．最低两个正波数是 $\pi/(2L)$ 和 $3\pi/(2L)$．初始位移恰好是第二个模态，所以位移为
    
    $$
    u(x,t)=a\sin\left(\dfrac{3\pi x}{2L}\right)
    \cos\left(\dfrac{3\pi vt}{2L}\right).
    $$

<span id="heat-boundary-lifting"></span>

## 2. 端温随时间变化的热杆

取一根截面均匀、侧面绝热的细杆，忽略横截面上的温差，设材料的导热系数和热扩散率均为常量，杆内无热源．温度 $T(x,t)$ 满足 $T_t=DT_{xx}$，其中 $D>0$ 是热扩散率．已知两端的温度 $T(0,t)=h_0(t)$ 和 $T(L,t)=h_L(t)$，以及初温 $T(x,0)=T_{\mathrm i}(x)$．初温在端点应与 $h_0(0)$ 和 $h_L(0)$ 相接，温度才能连续到起始时刻的两个端点．如果要求热方程中各个导数也连续到这两个点，就有相应的导数条件，例如左端须满足 $h_0'(0)=D T_{\mathrm i}''(0)$．

### 端温的齐次化

固定弦使用的正弦模态在两端都为零，因此它们的叠加无法直接给出指定的非零端温．可以先用一条直线接起两端温度，再对剩余部分做正弦展开．令

$$
\ell(x,t)=\left(1-\dfrac{x}{L}\right)h_0(t)+\dfrac{x}{L}h_L(t),
\qquad
w(x,t)=T(x,t)-\ell(x,t).
$$

代入热方程，利用 $\ell_{xx}=0$，得到

$$
w_t=Dw_{xx}-\ell_t,\qquad
w(0,t)=w(L,t)=0,\qquad
w(x,0)=T_{\mathrm i}(x)-\ell(x,0).
$$

如果端温随时间变化，减去的直线本身也在变，所以余温方程中会出现驱动项 $-\ell_t$．边界在换元后为齐次，但驱动项仍要计入各模态的演化．

### 驱动项和初温的投影

将余温写成 $w=\sum_n a_n(t)X_n(x)$．乘以 $X_m$ 并对 $x$ 积分，用正交性取出第 $m$ 个系数．再用 $X_m''=-\lambda_m X_m$，就得到带驱动的一阶方程

$$
\begin{aligned}
a_m'+D\lambda_m a_m&=F_m(t),\\
F_m(t)&=-\dfrac{2}{L}\int_0^L \ell_t(x,t)X_m(x)\,\mathrm{d}x,\\
a_m(0)&=\dfrac{2}{L}\int_0^L [T_{\mathrm i}(x)-\ell(x,0)]X_m(x)\,\mathrm{d}x.
\end{aligned}
$$

用[积分因子](./ode-intro.md#22-一阶线性微分方程与积分因子法)求解后，可以看出每一时刻的驱动如何留在后续的温度中．设 $\alpha_m=D\lambda_m$，则

$$
a_m(t)=a_m(0)\mathrm{e}^{-\alpha_mt}
+\int_0^t\mathrm{e}^{-\alpha_m(t-s)}F_m(s)\,\mathrm{d}s.
$$

指数中的 $\alpha_m$ 是衰减率，量纲为时间的倒数．模态波数越大，$\alpha_m$ 就越大，没有驱动时，这个模态也就衰减得越快．

例如，设初温均为 $T_0$，左端保持 $T_0$，右端升至 $T_0+\beta t^2$，其中 $\beta>0$．在 $t=0$，右端的升温率与初温曲线的二阶导数都是零．对任意 $t$，该例的 $\ell_t=2\beta tx/L$，且 $a_n(0)=0$．把 $\ell_t$ 投影到 $X_n$ 上得到 $F_n(t)=4\beta t(-1)^n/(n\pi)$，时间积分给出

$$
\begin{aligned}
a_n(t)&=\dfrac{4\beta(-1)^n}{n\pi}
\left[\dfrac{t}{\alpha_n}
-\dfrac{1-\mathrm{e}^{-\alpha_nt}}{\alpha_n^2}\right],\\
T(x,t)&=T_0+\dfrac{\beta t^2 x}{L}+\sum_{n=1}^{\infty}a_n(t)X_n(x).
\end{aligned}
$$

在两端，所有正弦项为零，剩下的正是指定温度．在起始时刻 $a_n(0)=0$，所以温度处处回到 $T_0$．余温从零开始，并始终受到非正的驱动．若它在一段时间内取得正的最大值，最大值只能在杆内且发生在 $t>0$．那里有 $w_t\ge0$、$w_{xx}\le0$，却与 $w_t=Dw_{xx}-2\beta tx/L<0$ 矛盾．所以这根热杆内的温度至多等于两端之间的线性插值．

### 绝热端与常数模态

热流密度的向外分量为 $q_n=-\kappa\partial_nT$，其中 $\kappa$ 是导热系数．绝热意味着 $q_n=0$，两端绝热时便有 $T_x(0,t)=T_x(L,t)=0$．此时空间方程仍可写成 $-X''=\lambda X$，端点条件变为 $X'(0)=X'(L)=0$．当 $\lambda=0$ 时，非零常数已经满足两端条件，因此要把 $X_0=1$ 纳入展开．其余模态是 $X_n(x)=\cos(n\pi x/L)$，对应 $\lambda_n=(n\pi/L)^2$，其中 $n=1,2,\ldots$．用余弦模态投影初温时，常数模态的平方积分为 $L$，所以 $a_0(0)$ 等于全杆的平均温度．由 $a_0'+D\lambda_0a_0=0$ 可知这个平均值会保持不变．

若给定非零的向外热流密度 $q_0(t)$、$q_L(t)$，可以用二次多项式 $\ell(x,t)=q_0 x/\kappa-(q_0+q_L)x^2/(2\kappa L)$．它在两端的导数分别为 $q_0/\kappa$ 和 $-q_L/\kappa$．这样余温满足齐次导数条件，可以用余弦模态投影，方程里的驱动项为 $D\ell_{xx}-\ell_t$．检验总热量时，对原热方程在杆上积分，得到

$$
\dfrac{\mathrm{d}\overline T}{\mathrm{d}t}
=-\dfrac{q_0(t)+q_L(t)}{\rho cL},\qquad
\overline T(t)=\dfrac{1}{L}\int_0^L T(x,t)\,\mathrm{d}x.
$$

其中 $\rho$ 为质量密度，$c$ 为比热容，$D=\kappa/(\rho c)$．例如，只有左端向杆内注入热量时，$q_0<0$，所以平均温度会上升．

**练习**　取一根初温均为 $T_0$ 的同质热杆，右端绝热．从 $t=0$ 起，左端的向外热流密度为 $q_0(t)=-Jt$，其中 $J>0$．给出能用来齐次化的 $\ell(x,t)$，并求平均温度．

??? note "核对解答"
    左端需要 $\ell_x(0,t)=-Jt/\kappa$，右端需要 $\ell_x(L,t)=0$．可取
    
    $$
    \ell(x,t)=-\dfrac{Jt}{\kappa}\left(x-\dfrac{x^2}{2L}\right).
    $$
    
    平均温度的变化率为 $Jt/(\rho cL)$，所以 $\overline T(t)=T_0+Jt^2/(2\rho cL)$．

<a id="2-分离变量法通向现代物理的中枢地位"></a>

## 3. 其他几何与连续波数

在圆形鼓膜上，径向分离方程给出[贝塞尔函数](../special-functions/bessel.md)，周边固定会进一步要求径向函数在膜边缘取零．球面上的角向方程可用[勒让德函数](../special-functions/legendre.md)与球谐函数求解．在这些例子中，要先确定哪些乘积解能满足实际边界或正则条件，才知道该保留哪些分离常数．

如果弦延伸到整条实轴，空间方程就允许任意实波数 $k$ 的平面波 $\mathrm{e}^{\mathrm{i}kx}$．标准的平方可积初值可以用[傅里叶积分](../transforms/fourier-transform.md)展开，$k$ 此时是连续的积分变量．在有限弦上，固定端条件要求 $kL=n\pi$，所以展开是一列正弦模态的求和．

<a id="3-学习衔接"></a>

## 4. 学习衔接

[Sturm–Liouville 理论](../eigenfunction-methods/sturm-liouville.md)将固定弦与绝热热杆的空间方程写成同一种形式，并解释了怎样由边界条件推导带权正交性．量子定态问题也可用空间和时间的乘积来研究，此时空间方程中的能量是哈密顿算符的本征值．
