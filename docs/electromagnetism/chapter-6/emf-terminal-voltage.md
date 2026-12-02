---
title: 电动势、内阻与端电压
page_id: electromagnetism.circuits.chapter-6.emf-terminal-voltage
status: draft
author: Physics Learning Wiki Team
description: 从电源内部的非静电力定义电动势，推导含内阻电源的端电压，并计算电源的能量收支．
prerequisites:
  - electric-potential
learning_objectives:
  - id: electromagnetism.circuits.chapter-6.emf-terminal-voltage.source-model
    title: 按电源参考方向计算带符号的端电压和功率
    anchor: electromotive-force
---

## 电动势的物理含义

一节电池接上电阻后，电池外的惯用电流从正端流过电阻，回到负端．电阻持续发热，意味着每库仑电荷每次通过电阻都会向电阻转移能量．稳恒电场沿整个回路的积分为零，所以正电荷沿回路走一周时，单凭电场无法获得净能量．电池内部的化学过程可以对载流子做功，把电荷送回高电势端．

<span id="electromotive-force"></span>

用 $\boldsymbol f_{\mathrm s}$ 表示电源内部非静电驱动力对单位正电荷的作用，单位为 $\mathrm{V/m}$．**电动势** $\mathcal E$ 是单位正电荷从负端经电源内部到达正端时，这种驱动力所做的功．

$$
\mathcal E=\int_-^+\boldsymbol f_{\mathrm s}\cdot\mathrm d\boldsymbol\ell
$$

$\mathcal E$ 的单位是伏特（$\mathrm V=\mathrm{J/C}$）．例如电动势为 $9\,\mathrm V$ 的理想电源，每有 $1\,\mathrm C$ 电荷在内部按这个方向通过，电源就可以通过内部驱动力转移 $9\,\mathrm J$ 的能量．

## 内阻和端电压

<span id="terminal-voltage"></span>

用恒定电动势 $\mathcal E$ 与固定内阻 $r$ 串联来近似实际电池．规定 $I$ 在电源内部沿负端到正端为正，端电压为 $U=\varphi_+-\varphi_-$．电源内部单位正电荷所受的总驱动为 $\boldsymbol E+\boldsymbol f_{\mathrm s}$．按内阻模型，沿约定的电流正向积分这个总驱动就得到 $Ir$．其中 $\boldsymbol E$ 的积分是从负端到正端的电势降，即 $-U$，因此

$$
-U+\mathcal E=Ir,
\qquad
U=\mathcal E-Ir
$$

开路时 $I=0$，因而 $U=\mathcal E$．向被动负载放电时 $I>0$，内阻使端电压低于开路值．可充电电池若由外部设备充电，电流从正端流入，按上述约定 $I<0$，代入同一公式就得到 $U>\mathcal E$．

端电压公式乘以带符号的 $I$，可以核对每秒的能量收支．

$$
\mathcal E I=UI+I^2r
$$

$UI$ 是电源经端口送向外部的功率，$I^2r$ 是电池内部的焦耳热功率．充电时 $UI$ 为负，表示外部在向电池输入能量．例如在此模型里，外部输入功率 $-UI$ 中有 $I^2r$ 转化为热，其余 $-\mathcal E I$ 用来增加电池内部储存的能量．

### 接上一个电阻

用电动势 $\mathcal E=9\,\mathrm V$、内阻 $r=1\,\mathrm\Omega$ 的电池给 $R=5\,\mathrm\Omega$ 的电阻供电．稳恒电流逐个流过这两个电阻，因此负载端电压既等于 $IR$，也等于 $\mathcal E-Ir$．联立得到 $I=\mathcal E/(R+r)=1.5\,\mathrm A$，端电压为 $7.5\,\mathrm V$．电池内部驱动力做功的速率为 $\mathcal EI=13.5\,\mathrm W$．内阻消耗 $I^2r=2.25\,\mathrm W$，剩下的 $UI=11.25\,\mathrm W$ 送给外接电阻．

下一页的 [基尔霍夫定律](./kirchhoff-rules.md) 把端电压与功率的符号约定扩展到含有多个电源的电路．两端电源模型可对照 [OpenStax §10.1 Electromotive Force](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force)．
