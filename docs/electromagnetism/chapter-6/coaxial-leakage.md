---
title: 同轴电缆的漏电流
page_id: electromagnetism.circuits.chapter-6.coaxial-leakage
status: draft
author: Physics Learning Wiki Team
description: 从稳恒电流穿过的圆柱面出发求同轴电缆的电势、径向漏电电阻与发热，并用端口功率核对．
prerequisites:
  - local-ohm-law
  - joule-heating
  - electric-potential
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.coaxial-leakage.radial-model
    title: 选择径向电流穿过的圆柱面并求出几何电阻
    anchor: radial-current
  - id: electromagnetism.circuits.chapter-6.coaxial-leakage.power-check
    title: 由径向功率密度积分并核对端口功率
    anchor: radial-power
---

## 电缆截面与漏电路径

同轴电缆的内芯和外屏蔽层之间有一层绝缘材料．如果材料的电导率很小但仍为正，内外导体之间一旦保持电势差，就会有少量电荷穿过这层材料．这股电流称为漏电流．我们可以用漏电流估计绝缘层的等效电阻，并找出发热功率密度最大的地方．

设内芯半径为 $a$，外导体内半径为 $b$，选取长为 $L$ 的一段电缆．两电极近似为等势体，内电极电势为 $U>0$，外电极取作零电势．夹层材料的电导率 $\sigma$ 均匀且各向同性，电压保持不变．当 $L\gg b$ 且电极沿轴的电压降可忽略时，可以忽略两端的边缘效应，用轴向和周向均匀的模型来求径向电流．

[![同轴导体的横截面和电流穿过的圆柱面，标出内外半径、径向电流和轴向长度](./images/coaxial-leakage.svg)](./images/coaxial-leakage.svg)

## 圆柱面上的电流与电势

<span id="radial-current"></span>

取半径 $r$ 介于 $a$ 与 $b$ 之间的同轴圆柱，用径向向外作为电流的正方向．圆柱的侧面处处垂直于径向电流，所以电流密度在侧面上的通量等于 $J_r(r)$ 乘侧面积 $2\pi rL$．取两个不同半径之间的区域作为闭合体积时，电流平行于两端的环形端面，端面通量为零．又因为稳恒时区域内的电荷不再变化，两个侧面的电流大小相同．所以在任一半径处都有

$$
I=2\pi rL J_r(r),
\qquad
E_r(r)=\dfrac{J_r(r)}{\sigma}=\dfrac{I}{2\pi\sigma Lr}
$$

由 $\boldsymbol E=-\nabla\varphi$，半径 $r$ 处的电势是从 $r$ 积分到零势电极 $b$ 得到的电势降．先保留未知电流 $I$，再用内电极的电势定出它的值．

$$
\varphi(r)=\int_r^b E_r(r')\,\mathrm dr'
=\dfrac{I}{2\pi\sigma L}\ln\dfrac br,
\qquad
U=\dfrac{I}{2\pi\sigma L}\ln\dfrac ba
$$

由此得到电阻和电流．也可以把每层厚度 $\mathrm dr$ 的薄壳看成一个电阻．因为相同的 $I$ 依次经过各层，电压降 $\mathrm dU=E_r(r)\,\mathrm dr$ 相加，就相当于串联相加各层的电阻 $\mathrm dR=\mathrm dr/(2\pi\sigma Lr)$．

$$
R=\dfrac{\ln(b/a)}{2\pi\sigma L},
\qquad
I=\dfrac{2\pi\sigma LU}{\ln(b/a)},
\qquad
E_r(r)=\dfrac{U}{r\ln(b/a)}
$$

当夹层很薄，即 $b-a\ll a$ 时，$\ln(b/a)\approx (b-a)/a$．这时 $R\approx (b-a)/(2\pi aL\sigma)$，相当于电流穿过面积为 $2\pi aL$、厚度为 $b-a$ 的近似平板．

## 漏电发热的核算

<span id="radial-power"></span>

在半径 $r$ 处，$\boldsymbol J$ 和 $\boldsymbol E$ 都沿径向，单位体积的 [焦耳热功率](./joule-heating.md#joule-heating) 为

$$
p(r)=\sigma E_r(r)^2
=\dfrac{I^2}{4\pi^2\sigma L^2r^2}
$$

离内电极越近，圆柱侧面积越小，维持相同电流所需的电流密度就越大．因此漏电发热在靠近内电极的地方最集中．对整段电缆积分时，厚度 $\mathrm dr$ 的薄壳有体积 $2\pi rL\,\mathrm dr$，所以

$$
P=\int_a^b p(r)\,2\pi rL\,\mathrm dr
=\dfrac{I^2}{2\pi\sigma L}\ln\dfrac ba
=I^2R=UI
$$

局部发热的体积分恰好等于电源通过两个电极送入夹层的功率．固定几何与 $U$ 时，$p(r)$ 和 $I$ 都正比于 $\sigma$，所以提高绝缘材料的电阻率会减少漏电发热．

### 数值例子

取 $a=2.0\,\mathrm{mm}$、$b=6.0\,\mathrm{mm}$、$L=1.0\,\mathrm m$、$\sigma=2.0\times10^{-7}\,\mathrm{S/m}$，并令 $U=24\,\mathrm V$．代入得 $R\approx 0.87\,\mathrm{M\Omega}$、$I\approx 27\,\mathrm{\mu A}$．用未舍入的电流计算，整段夹层的发热功率约为 $0.66\,\mathrm{mW}$．在靠近内电极的位置，$E_r(a)\approx 1.1\times 10^4\,\mathrm{V/m}$，功率密度约为 $24\,\mathrm{W/m^3}$，是靠近外电极处的九倍．

几何电阻的两种推导可对照王鑫《EM-14 恒定电流》§14.2（备份课件第 16–17 页）．下一页讨论 [电动势、内阻和端电压](./emf-terminal-voltage.md)，说明电源怎样在这样的负载两端维持电势差．
