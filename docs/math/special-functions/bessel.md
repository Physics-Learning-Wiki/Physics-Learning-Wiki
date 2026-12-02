---
title: 贝塞尔函数与柱坐标波动
status: review
author: Physics Learning Wiki Team
description: 由柱坐标的径向方程选取贝塞尔函数，判断轴线和外壁边界，完成圆盘带权投影并求有限圆柱内的稳态温度．
page_id: math.special-functions.bessel
learning_objectives:
  - id: math.special-functions.bessel.fourier-bessel-projection
    title: 用傅里叶–贝塞尔投影求圆盘上的径向展开系数
    anchor: fourier-bessel-projection
assessments:
  - set: math.mathematical-methods.practice-cylinder
    placement: footer
---

<span id="贝塞尔函数与柱坐标波动"></span><span id="物理问题引入圆形鼓膜为什么能敲出丰富的泛音"></span>

## 圆柱区域的径向坐标

求固定边缘的圆膜振动时，边界位移为零的点都有相同的到轴距离．因此可以用一个径向坐标值描述整个圆周．对于有限圆柱，侧壁也只需固定这个半径，上下底面则固定高度．

![同一点 P 到原点 O 的距离为球坐标的 ρ，到 z 轴的垂直距离为柱坐标的 r．](images/spherical-and-cylindrical-radius.svg)

对于图中的同一点 $P$，球坐标 $(\rho,\theta,\phi)$ 用 $\rho=OP$ 表示到原点的距离，极角 $\theta$ 从正 $z$ 轴量起．[柱坐标](../vector-analysis/curvilinear-coordinates.md#柱坐标系-cylindrical-coordinates) $(r,\theta,z)$ 用 $r=AP$ 表示到 $z$ 轴的垂直距离，此处 $\theta$ 是在 $xy$ 平面内量出的方位角．按球坐标的极角计算，图中的两段距离满足 $r=\rho\sin\theta$．

<span id="1-贝塞尔方程与两类解"></span>

## 径向方程与分离常数

柱坐标下，拉普拉斯算子的径向部分为 $r^{-1}\partial_r(r\partial_r)$．这个 $r$ 来自垂直于轴线的截面．半径为 $r$、厚度为 $\mathrm{d}r$ 的薄圆环面积为 $2\pi r\,\mathrm{d}r$．标量场 $u$ 的亥姆霍兹方程可以写成

$$
\begin{aligned}
(\nabla^2+\kappa^2)u &=0,\\
\nabla^2u &=
\dfrac{1}{r}\dfrac{\partial}{\partial r}\left(r\dfrac{\partial u}{\partial r}\right)
+\dfrac{1}{r^2}\dfrac{\partial^2u}{\partial\theta^2}
+\dfrac{\partial^2u}{\partial z^2}.
\end{aligned}
$$

设 $u=R(r)\mathrm{e}^{\mathrm{i}m\theta}Z(z)$．因为方位角增加 $2\pi$ 后要回到同一点，$m$ 必须是整数．径向方程中只出现 $m^2$，下文用非负的 $m$ 表示贝塞尔函数的阶数．取轴向方程 $Z''+\lambda Z=0$，代回便有

$$
R''+\dfrac{1}{r} R'+\left(q-\dfrac{m^2}{r^2}\right)R=0,\qquad q=\kappa^2-\lambda.
$$

参数 $q$ 的量纲是长度的负二次方，可以根据它的符号选用无量纲自变量和径向解．下表的撇号表示对相应的自变量求导，$r_0>0$ 是对数中的参考长度．

| 参数                       | 化简后的径向方程                  | 线性无关解                                      |
| ------------------------ | ------------------------- | ------------------------------------------ |
| $q>0$，令 $x=\sqrt q\,r$   | $x^2y''+xy'+(x^2-m^2)y=0$ | $J_m(x)$、$Y_m(x)$                          |
| $q<0$，令 $x=\sqrt{-q}\,r$ | $x^2y''+xy'-(x^2+m^2)y=0$ | $I_m(x)$、$K_m(x)$                          |
| $q=0$                    | $r^2R''+rR'-m^2R=0$       | $r^m$、$r^{-m}$，当 $m=0$ 时为 $1$、$\ln(r/r_0)$ |

对含轴线的区域，解须满足轴线正则条件．在圆环区域中，轴线不在求解区域内，可以保留两个独立解，再由内外两条边界确定它们的系数．

<span id="11-第一类贝塞尔函数-j_nux"></span>

### 第一类贝塞尔函数的级数解

在普通贝塞尔方程中，$x=0$ 是正则奇点．按 [Frobenius 方法](../differential-equations/series-solution.md#3-弗罗贝尼乌斯方法-frobenius-method)设

$$
y=x^s\sum_{j=0}^\infty a_jx^j,\qquad a_0\ne0.
$$

代入方程后，$x^2y''+xy'-m^2y$ 从 $x^s$ 起，$x^2y$ 从 $x^{s+2}$ 起．最低次幂的系数给出指标方程 $s^2-m^2=0$．对 $j\ge2$，系数满足

$$
\big[(s+j)^2-m^2\big]a_j+a_{j-2}=0.
$$

取有界解的指标 $s=m$ 时，$x^{m+1}$ 项给出 $(2m+1)a_1=0$，所以奇数下标的系数全为零．对偶数下标，$a_{2p}=-a_{2p-2}/[4p(p+m)]$．约定 $a_0=1/(2^m m!)$，逐次使用递推式便得到**第一类贝塞尔函数**

$$
J_m(x)=\sum_{p=0}^{\infty}\dfrac{(-1)^p}{p!\,(m+p)!}
\left(\dfrac{x}{2}\right)^{m+2p}.
$$

第一个非零项给出 $J_0(0)=1$，以及 $m>0$ 时 $J_m(x)\sim(x/2)^m/m!$．在实际场 $J_m(kr)\mathrm{e}^{\mathrm{i}m\theta}$ 中，$r^m \mathrm{e}^{\mathrm{i}m\theta}$ 在截面上是直角坐标的多项式，所以这些模态可以光滑地延伸到轴线．

对于非整数实数阶 $\nu$ 和 $x>0$，级数里的 $(m+p)!$ 可推广为 $\Gamma(\nu+p+1)$，幂次相应改成 $\nu+2p$．例如，利用[伽马函数的半整数值](./gamma-beta.md#半整数值与高斯积分)可把 $J_{1/2}(x)$ 的级数化为 $\sqrt{2/(\pi x)}\sin x$．

<span id="12-第二类贝塞尔函数诺伊曼函数-y_nuxn_nux"></span>

### 第二类解与修正贝塞尔函数

普通贝塞尔方程的另一个标准解是**第二类贝塞尔函数** $Y_m$，也记作 $N_m$．对非整数阶 $\nu$，可用

$$
Y_\nu(x)=\dfrac{\cos(\pi\nu)J_\nu(x)-J_{-\nu}(x)}{\sin(\pi\nu)}
$$

定义，其中 $J_{\pm\nu}$ 都按含伽马函数的级数取值．整数阶的 $Y_m$ 由 $\nu\to m$ 的极限给出．当 $x\to0^+$ 时，$Y_0$ 有 $(2/\pi)\ln x$ 型发散，$m\ge1$ 时的 $Y_m$ 则以 $x^{-m}$ 的幂次发散．因此在无轴线源的实心区域应采用 $J_m$ 支．

当 $q<0$ 时，径向方程中的常数项变号，得到**修正贝塞尔方程**．其中在轴线有界的解为 $I_m(x)=\mathrm{i}^{-m}J_m(\mathrm{i}x)$．把 $\mathrm{i}x$ 代入普通贝塞尔级数后，$(-1)^p$ 会与 $\mathrm{i}^{2p}$ 抵消，因此 $I_m$ 的级数各项同号．$K_m$ 在轴线处发散，随 $x$ 增大时会指数衰减，适用于无穷远处要求径向场趋于零的外部区域．

<span id="2-关键微积分与渐近性质"></span><span id="21-递推关系"></span>

## 递推关系与积分表示

从级数逐项求导，可得到下列关系．第一条把 $x^mJ_m$ 的导数换成低一阶的函数，便于直接计算圆盘上的积分．

$$
\dfrac{\mathrm{d}}{\mathrm{d}x}[x^mJ_m(x)]=x^mJ_{m-1}(x),\qquad
J_{m-1}(x)+J_{m+1}(x)=\dfrac{2m}{x}J_m(x),
\qquad m\ge1.
$$

当 $m=0$ 时，直接求导可得 $J_0'=-J_1$．整数阶 $J_m(x)$ 也是生成函数 $\exp[(x/2)(t-1/t)]$ 的 $t^m$ 系数．把提取该系数的洛朗积分选在单位圆上，就得到

$$
J_m(x)=\dfrac{1}{2\pi}\int_0^{2\pi}
\mathrm{e}^{\mathrm{i}(x\sin\vartheta-m\vartheta)}\,\mathrm{d}\vartheta .
$$

在[洛朗级数的贝塞尔函数例题](../complex-analysis/series-expansion.md#6-数理特殊函数母函数与洛朗级数)中，可以核对单位圆上的参数替换怎样给出这个积分．令 $m=0$ 后，积分也给出一个平面波绕轴做方位角平均时的径向因子，圆孔衍射用的就是这一步．

<span id="22-远场大宗量渐近展开退化为衰减平面波"></span>

## 曲线、零点与远场

以下三条曲线的横坐标是无量纲自变量 $x$．在「原点附近」 $\left(0\le x\le2\right)$ 可以检查 $J_0$ 的截距，并比较 $J_1$ 和 $J_2$ 怎样从零起步．在「前几个零点」 $\left(0\le x\le10\right)$ 可以按横坐标大小排列三条曲线的前几个正零点．在「远场」 $\left(16\le x\le32\right)$ 可以观察同一条曲线相邻过零点的间距，并比较前后几次振荡的峰值．

<div data-plw-bessel-curves markdown="1">

![三种阶数的贝塞尔函数曲线](images/bessel-curves.svg)

</div>

当阶数 $m$ 固定而 $x$ 增大时，第一类贝塞尔函数满足

$$
J_m(x)=\sqrt{\dfrac{2}{\pi x}}
\left[\cos\left(x-\dfrac{m\pi}{2}-\dfrac{\pi}{4}\right)+O(x^{-1})\right].
$$

余弦的相位使同一阶的相邻正零点间距趋于 $\pi$，外面的振幅因子随 $x^{-1/2}$ 衰减．对于取时间因子 $\mathrm{e}^{-\mathrm{i}\omega t}$ 的向外传播柱面波，径向解是 $J_m+\mathrm{i}Y_m$．无损传播时，每单位轴长通过柱面的平均功率保持恒定．柱面的周长是 $2\pi r$，所以能流密度随 $1/r$ 减小，振幅也就按 $1/\sqrt{r}$ 衰减．

??? note "核对曲线"
    在原点附近，$J_1(x)$ 的首项为 $x/2$，所以切线斜率是 $1/2$．$J_2(x)$ 的首项为 $x^2/8$，所以切线水平．三条曲线的第一个正零点按 $J_0$、$J_1$、$J_2$ 的顺序出现，分别约为 $2.405$、$3.832$、$5.136$．

<span id="3-贝塞尔函数的带权正交性"></span>

## 圆盘上的带权正交性

设圆盘半径为 $a$，取固定阶数 $m$，要求场在轴线上正则、在外缘为零．用 $\alpha_{m,n}$ 表示 $J_m$ 的第 $n$ 个正零点，径向特征函数为 $R_n(r)=J_m(k_n r)$，其中 $k_n=\alpha_{m,n}/a$．它的方程可以写成 [Sturm–Liouville 形式](../eigenfunction-methods/sturm-liouville.md)

$$
-(rR_n')'+\dfrac{m^2}{r}R_n=k_n^2 rR_n.
$$

特征值 $k_n^2$ 乘在 $rR_n$ 上，因此此处的权函数为 $r$．把两条不同特征值的方程交叉相乘后相减，并对 $r$ 积分，右端包含 $(k_n^2-k_j^2)\int_0^a rR_nR_j\,\mathrm{d}r$．左端只剩边界项，在外缘由 $R_n(a)=R_j(a)=0$ 消去，在轴线处由正则级数消去．由此得到正交关系．

平方范数可以利用方程把 $xJ_m(x)^2$ 写成下式右边的导数，再从 $0$ 积到 $\alpha_{m,n}$

$$
xJ_m(x)^2=\dfrac{\mathrm{d}}{\mathrm{d}x}
\left[\dfrac{x^2}{2}J_m'(x)^2+\dfrac{x^2-m^2}{2}J_m(x)^2\right].
$$

在上端点 $J_m=0$，由递推式及 $J_0'=-J_1$ 可得 $J_m'=-J_{m+1}$．下端点的括号趋于零．换回 $r=x/k_n$ 后，合并平方范数和正交关系即得

$$
\int_0^a J_m(k_n r)J_m(k_j r)\,r\,\mathrm{d}r
=\dfrac{a^2}{2}J_{m+1}(\alpha_{m,n})^2\,\delta_{nj}.
$$

<span id="fourier-bessel-projection"></span>

### 单位圆盘上的抛物线投影

设圆盘上的无量纲半径为 $\rho=r/a$，给定轴对称分布 $f(\rho)=1-\rho^2$．方位角不参与变化，所以只用 $m=0$．令 $\alpha_n=\alpha_{0,n}$，在 $0\le\rho\le1$ 上展开

$$
1-\rho^2=\sum_{n=1}^{\infty} A_nJ_0(\alpha_n\rho).
$$

两边乘 $\rho J_0(\alpha_j\rho)$ 后积分，只有第 $j$ 项留下．除以该项的平方范数，便有

$$
A_n=\dfrac{2}{J_1(\alpha_n)^2}\int_0^1\rho(1-\rho^2)J_0(\alpha_n\rho)\,\mathrm{d}\rho.
$$

令 $\alpha=\alpha_n$．由递推式可知，$\rho J_0(\alpha\rho)$ 是 $\rho J_1(\alpha\rho)/\alpha$ 的导数．分部积分时，边界项在 $\rho=1$ 由 $1-\rho^2=0$ 消去，在 $\rho=0$ 由 $\rho J_1(\alpha\rho)=0$ 消去．剩下的 $\rho^2J_1(\alpha\rho)$ 可以再用同一条递推式积分

$$
\begin{aligned}
\int_0^1\rho(1-\rho^2)J_0(\alpha\rho)\,\mathrm{d}\rho
&=\dfrac{2}{\alpha}\int_0^1\rho^2J_1(\alpha\rho)\,\mathrm{d}\rho\\
&=\dfrac{2J_2(\alpha)}{\alpha^2}
=\dfrac{4J_1(\alpha)}{\alpha^3}.
\end{aligned}
$$

最后一步用了 $J_0(\alpha)+J_2(\alpha)=2J_1(\alpha)/\alpha$ 和 $J_0(\alpha)=0$．所以展开系数为

$$
A_n=\dfrac{8}{\alpha_n^3 J_1(\alpha_n)}.
$$

这个傅里叶–贝塞尔级数在圆周上每项都等于零，与 $f(1)=0$ 一致．大零点的间距趋于 $\pi$，且由远场公式可得 $|J_1(\alpha_n)|\sim\sqrt{2/(\pi\alpha_n)}$．因此 $|A_n|=O(n^{-5/2})$．再用 $|J_0(x)|\le1$，可知级数一致收敛．它在带权平方积分意义下等于 $f$，连续性使这两个函数在整个区间内取值相同．

### 有限圆柱的稳态温度

取半径为 $a$、高度为 $L$ 的均匀圆柱，内部无热源，导热系数恒定．底面和侧壁保持温度 $T_b$，顶面保持 $T_b+\Delta T[1-(r/a)^2]$．顶面与侧壁在圆周交线上都给出 $T_b$，所以边界温度沿交线连续．

超出基准温度的部分 $U=T-T_b$ 满足 $\nabla^2U=0$．侧壁要求 $U(a,z)=0$，轴线要求正则，所以可以用上例的径向模态 $J_0(\alpha_n r/a)$．每一个径向模态对应的轴向函数满足

$$
Z_n''-\left(\dfrac{\alpha_n}{a}\right)^2 Z_n=0.
$$

底面温差为零，所以取 $Z_n(z)\propto\sinh(\alpha_n z/a)$．将它除以在顶面的函数值，顶面的系数就仍为上一例求出的 $\Delta T A_n$．温度分布为

$$
T(r,z)=T_b+\Delta T\sum_{n=1}^{\infty}
A_n J_0(\alpha_n r/a)
\dfrac{\sinh(\alpha_n z/a)}{\sinh(\alpha_n L/a)}.
$$

在 $z=L$ 处，双曲正弦的比值等于 $1$，级数恢复给定的抛物线．底面 $z=0$ 处的双曲正弦为零，侧壁 $r=a$ 处的贝塞尔函数为零，所以两处的温度都等于 $T_b$．固定一个满足 $0<z<L$ 的高度时，高阶模态的轴向因子近似为 $\mathrm{e}^{-\alpha_n(L-z)/a}$，所以顶面的细小径向起伏深入圆柱后会迅速减弱．

如果把顶面的温差改为 $\Delta T J_0(\alpha_{0,2}r/a)$，圆柱内有哪些径向模态？温差在 $0<r<a$ 的哪一处为零？

??? note "核对单个径向模态"
    由带权正交性，顶面只激发 $n=2$ 的径向模态．当 $\Delta T\ne0$ 且 $0<z\le L$ 时，轴向因子非零，所以内部截面的零温差圆来自 $J_0$ 的第一个正零点 $r=a\alpha_{0,1}/\alpha_{0,2}$．

<span id="4-经典物理范例"></span><span id="41-圆形鼓膜的简正模态"></span>

## 固定边缘圆膜的振动

设薄圆膜的面密度和张力均匀，膜上横波的传播速度为 $v$．在小振幅近似下，角频率为 $\omega$ 的简正模在截面上满足亥姆霍兹方程，径向波数为 $k=\omega/v$．膜心正则，膜边位移为零，所以在每个角向阶数 $m$ 上，允许的固有角频率为

$$
\omega_{mn}=\dfrac{v}{a}\alpha_{m,n}.
$$

按不同的频率从低到高排列，前四个频率如下．

| 模态 $(m,n)$ | 正零点 $\alpha_{m,n}$ | 频率与基频之比 | 膜内节点   |
| ---------- | ------------------ | ------- | ------ |
| $(0,1)$    | $2.4048$           | $1$     | 无节点    |
| $(1,1)$    | $3.8317$           | $1.593$ | 一条节径   |
| $(2,1)$    | $5.1356$           | $2.136$ | 两条节径   |
| $(0,2)$    | $5.5201$           | $2.295$ | 一个同心节圆 |

对 $m>0$，同一频率下有 $\cos(m\theta)$ 和 $\sin(m\theta)$ 两种独立角向模态．例如，第二泛音 $(2,1)$ 的两条节径可以随这两种模态的组合改变方向．轴对称的第二个径向模态 $(0,2)$ 排在它之后．

<span id="42-夫琅禾费圆孔衍射与艾里斑-airy-disk"></span><span id="42-夫琅禾费圆孔衍射与艾里斑airy-disk"></span>

## 圆孔衍射与艾里斑

一束波长为 $\lambda$ 的均匀单色平面波垂直照射半径为 $a$ 的圆孔．在标量夫琅禾费近似下，孔中极坐标为 $(r,\theta)$ 的小区域贡献相位因子 $\mathrm{e}^{-\mathrm{i}sr\cos\theta}$．这里令 $s=k_0\sin\vartheta$，$k_0=2\pi/\lambda$，$\vartheta$ 为观察方向与圆孔轴线的夹角．方位角 $\theta$ 从观察方向在孔面上的投影量起．

对 $\theta$ 积分得到 $2\pi J_0(sr)$，这是 $J_0$ 的积分表示换了方位角起点．接着令 $s\ne0$，对半径的积分为 $\int_0^a rJ_0(sr)\,\mathrm{d}r=aJ_1(sa)/s$．在轴线上 $s=0$，直接积分得到 $a^2/2$．用轴线上结果归一化振幅并取模平方，得到相对光强

$$
\dfrac{I(\vartheta)}{I(0)}
=\left[\dfrac{2J_1(k_0a\sin\vartheta)}{k_0a\sin\vartheta}\right]^2.
$$

当 $\vartheta\to0$ 时，$J_1(x)\sim x/2$，相对光强趋于 $1$．第一个暗环对应 $J_1$ 的第一个正零点，因此以 $D=2a$ 表示圆孔直径时，

$$
\sin\vartheta_1=\dfrac{\alpha_{1,1}}{\pi}\dfrac{\lambda}{D}
\approx 1.22\dfrac{\lambda}{D}.
$$

小角度下 $\sin\vartheta_1\approx\vartheta_1$．用第一暗环的位置作为两个点像可分辨的尺度，就得到圆孔的瑞利分辨角．

<span id="5-学习衔接"></span>

在圆盘上，边界和面积元分别给出允许的径向模态和投影权函数．[厄米多项式](./hermite.md)也用带权正交性求归一化，其中权函数来自定态波函数的高斯因子．
