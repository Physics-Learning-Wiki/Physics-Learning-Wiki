---
title: 磁化、磁介质与气隙
page_id: electromagnetism.magnetostatics.chapter-7.media
status: draft
author: Physics Learning Wiki Team
description: 用磁化强度表示束缚电流，推导磁介质的界面条件，并计算同一磁通穿过磁芯和气隙时的磁场．
prerequisites:
  - ampere-circuital-law
---

## 磁化强度

材料中，电子的轨道运动和内禀自旋都可贡献磁矩．取比原子间距大、比宏观场变化尺度小的一块体积，求其中各个磁矩的矢量和，再除以体积，得到磁化强度 $\boldsymbol M$．它描述局部的宏观磁偶极矩密度，单位为 $\mathrm{A/m}$．知道磁化分布后，可以用一组等效电流求出它对磁场的贡献．

## 束缚电流

把介质想成许多相邻的小电流环时，大小和取向相同的环在相邻边上流向相反．均匀磁化区的内部电流因此互相抵消，外表面仍可留下沿边缘流动的电流．如果磁化随位置变化，内部相邻环也可能无法完全抵消．

可用偶极矢势把这两种贡献写出来．设磁体占据体积 $V$，在源点 $\boldsymbol r'$ 附近取体积微元，其磁矩为 $\boldsymbol M(\boldsymbol r')\,\mathrm{d}V'$．把 [磁偶极矢势](./magnetic-potentials.md#磁偶极远场) 叠加，并用 $\nabla'(1/R)=(\boldsymbol r-\boldsymbol r')/R^3$，得

$$
\boldsymbol A_M(\boldsymbol r)=\dfrac{\mu_0}{4\pi}
\int_V\boldsymbol M(\boldsymbol r')\times\nabla'\frac1R\,\mathrm{d}V'
$$

利用乘积法则，$\boldsymbol M\times\nabla'(1/R)=(\nabla'\times\boldsymbol M)/R-\nabla'\times(\boldsymbol M/R)$．对第二项使用体积分的边界公式 $\int_V\nabla'\times\boldsymbol F\,\mathrm{d}V'=\oint_{\partial V}\boldsymbol n'\times\boldsymbol F\,\mathrm{d}S'$，并将叉积交换次序，就得到

$$
\boldsymbol A_M(\boldsymbol r)=\dfrac{\mu_0}{4\pi}\left[
\int_V\dfrac{\nabla'\times\boldsymbol M}{R}\,\mathrm{d}V'
+\oint_{\partial V}\dfrac{\boldsymbol M\times\boldsymbol n'}{R}\,\mathrm{d}S'
\right]
$$

这两项具有电流源矢势的形式，因此分子中的系数分别给出束缚体电流密度和束缚面电流密度．

$$
\boldsymbol J_b=\nabla\times\boldsymbol M,
\qquad
\boldsymbol K_b=\boldsymbol M\times\boldsymbol n
$$

在材料内部光滑区域用 $\boldsymbol J_b$，单位为 $\mathrm{A/m^2}$．表面式中的 $\boldsymbol n$ 从材料内部指向外部，$\boldsymbol K_b$ 的单位为 $\mathrm{A/m}$．若两种材料共用界面，选 $\boldsymbol n$ 从介质 1 指向介质 2，则把两边相反的外法向代入后，得到净束缚面电流 $(\boldsymbol M_1-\boldsymbol M_2)\times\boldsymbol n$．外部是真空时，外侧磁化为零．

例如，设圆柱的磁化处处为 $M_0\boldsymbol e_z$，其中 $M_0>0$．它的束缚体电流为零．侧面的外法向是 $\boldsymbol e_\rho$，所以束缚面电流为 $M_0\boldsymbol e_\varphi$．上下底面的法向平行于轴，叉积为零．因此这根均匀磁化的圆柱等效于同长度、同半径且面电流为 $M_0$ 的密绕螺线管．

## 磁场强度

稳恒宏观电流可以分成自由电流和束缚电流．自由电流包括绕组中由电源维持的电流．把 $\nabla\times\boldsymbol B=\mu_0(\boldsymbol J_f+\boldsymbol J_b)$ 两边除以 $\mu_0$，再把 $\boldsymbol J_b=\nabla\times\boldsymbol M$ 移到左边，就得到磁场强度 $\boldsymbol H$ 的定义及其环路关系．

$$
\boldsymbol H=\dfrac{\boldsymbol B}{\mu_0}-\boldsymbol M,
\qquad
\nabla\times\boldsymbol H=\boldsymbol J_f,
\qquad
\oint_C\boldsymbol H\cdot\mathrm{d}\boldsymbol\ell=I_{f,\mathrm{enc}}
$$

$\boldsymbol H$ 的单位也是 $\mathrm{A/m}$．环路积分的右边只数自由电流．计算洛伦兹力和磁通时使用包含磁化贡献的 $\boldsymbol B=\mu_0(\boldsymbol H+\boldsymbol M)$．在给定磁化的无自由电流区域，如果可以定义单值磁标势 $\boldsymbol H=-\nabla\psi_m$，将它代入 $\nabla\cdot\boldsymbol B=0$ 后便有 $\nabla^2\psi_m=\nabla\cdot\boldsymbol M$．

## 磁化率和典型材料

若材料在所用场强范围内可视为线性且各向同性，磁化强度与材料内的宏观磁场强度满足 $\boldsymbol M=\chi_m\boldsymbol H$．无量纲的 $\chi_m$ 称为磁化率．在此模型中，磁导率 $\mu=\mu_0(1+\chi_m)$，相对磁导率为 $\mu_r=\mu/\mu_0$，于是 $\boldsymbol B=\mu\boldsymbol H$．

| 类型 | 常见响应 | 例子 |
| --- | --- | --- |
| 抗磁性 | 外加磁场引起的磁化与局部场反向，弱场下 $\chi_m<0$，且绝对值通常很小． | 铜、铋 |
| 顺磁性 | 若粒子有磁矩，外加磁场使它们的取向略偏向场的方向，弱场下 $\chi_m>0$，且通常很小． | 铝、氧气 |
| 铁磁性 | 材料内部的磁矩能成片排列成磁畴．改变外场可推动磁畴边界或转动磁畴内磁矩，撤去外场后可能留下剩磁． | 铁、镍 |

铁磁材料的磁化会随磁畴中的磁矩逐渐同向而接近饱和．如果增大外场后再把场降回同一个值，材料的磁化可能已经改变，这种现象叫磁滞．因此用常数 $\mu$ 计算气隙时，须选取可近似为线性的工作范围．

## 磁介质的界面条件

令单位法向 $\boldsymbol n$ 从介质 1 指向介质 2．闭合小柱跨过界面时，让柱高趋于零，柱侧面的磁通也趋于零，两端面上的磁通就必须抵消．安培回路可取跨界面的窄矩形，沿介质 2 一侧的长边取切向 $\boldsymbol t$．令矩形的两个短边趋于零，剩下的环流为 $(\boldsymbol H_2-\boldsymbol H_1)\cdot\boldsymbol t$ 乘以长边长度．矩形的正法向为 $\boldsymbol n\times\boldsymbol t$，右边计算的是自由面电流 $\boldsymbol K_f$ 穿过它的分量．因此

$$
\boldsymbol n\cdot(\boldsymbol B_2-\boldsymbol B_1)=0,
\qquad
\boldsymbol n\times(\boldsymbol H_2-\boldsymbol H_1)=\boldsymbol K_f
$$

没有自由面电流时，切向 $\boldsymbol H$ 连续．若两侧磁导率不同，用 $\boldsymbol B=\mu\boldsymbol H$ 换算后，非零的切向磁感应强度会随 $\mu$ 跃变．在窄气隙中央，磁场近乎垂直于端面，所以算气隙中的场时先让磁芯和气隙共用同一个法向 $B$．

## 有气隙的磁芯

一只磁芯可以把大部分磁通引导在材料内，并让磁通穿过切开的空气间隙．设绕组有 $N$ 匝、每匝电流为 $I$，磁芯平均路径长为 $\ell_c$、截面积为 $S_c$、磁导率为 $\mu_c$，气隙宽为 $g$、通量截面积为 $S_g$．若气隙比端面横向尺度小，磁芯漏出的磁通和气隙边缘向外弯曲的磁力线可简化处理．用一条磁路来估算时，先忽略这些效应，并将各段的场在各自截面内取为均匀．

[![带一个窄气隙和励磁绕组的磁芯．磁通沿磁芯循环，从左端面横穿气隙进入右端面．](./images/gapped-core.svg)](./images/gapped-core.svg)

图中放大了气隙宽度，虚线表示求环流时所用的平均磁路．

取沿磁通的闭合环路，环路覆盖磁芯与气隙的平均路径，所围曲面与 $N$ 匝各有一次同向穿越．磁通连续性给出 $B_cS_c=B_gS_g=\Phi_B$，安培环路给出 $H_c\ell_c+H_g g=NI$．分别在磁芯和空气中使用 $H_c=B_c/\mu_c$ 与 $H_g\simeq B_g/\mu_0$，可得

$$
\Phi_B=\dfrac{NI}{\mathcal R_c+\mathcal R_g},
\qquad
\mathcal R_c=\dfrac{\ell_c}{\mu_c S_c},
\qquad
\mathcal R_g=\dfrac{g}{\mu_0 S_g}
$$

$\mathcal R$ 称为磁阻．当两段截面积相同，磁芯和气隙近似具有同一个 $B$，上式化为

$$
B\simeq\dfrac{\mu_0 NI}{g+\ell_c/\mu_r},
\qquad \mu_r=\dfrac{\mu_c}{\mu_0}
$$

例如，磁芯有 $300$ 匝、每匝通 $0.80\,\mathrm A$，$\ell_c=0.20\,\mathrm m$，$\mu_r=1000$，$g=1.60\,\mathrm{mm}$，两段截面都取 $3.0\,\mathrm{cm^2}$．磁芯项 $\ell_c/\mu_r=0.20\,\mathrm{mm}$，所以气隙占分母长度的约 $89\%$．代入可得 $B\simeq0.168\,\mathrm T$、$\Phi_B\simeq5.0\times10^{-5}\,\mathrm{Wb}$．若省去磁芯项，所得 $B\simeq0.188\,\mathrm T$，会高估约 $13\%$．气隙在实际装置里越宽，边缘磁场所占的范围就越大，均匀截面近似会逐渐失准．

束缚电流见 Zahn 的教材，材料分类和磁路近似分别参照 OpenStax 与 Haus、Melcher．[Zahn 第 5.5 节](https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/c3032bc0c615f6d752a650c45c63fed1_MITRES_6_002S08_chapter5.pdf#page=34) · [OpenStax 第 12.7 节](https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter) · [Haus 与 Melcher 第 9.7 节](https://web.mit.edu/6.013_book/www/chapter9/9.7.html)
