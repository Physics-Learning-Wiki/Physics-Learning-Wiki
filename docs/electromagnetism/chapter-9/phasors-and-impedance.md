---
title: 正弦稳态、相量与复阻抗
page_id: electromagnetism.chapter-9.phasors-and-impedance
status: draft
author: Physics Learning Wiki Team
description: 用复指数表示同频正弦量，从元件方程导出复阻抗，并求串联电路电流的有效值和相位．
prerequisites:
  - differential-equation
---

给串联 RLC 接上角频率固定的正弦电源后，电流起初由电源和初始储能共同确定．由于回路方程是线性的，同一个电源下任意两个解之差都满足无源方程．只要 $R>0$，这部分差异就会按 [暂态的衰减规律](./rlc-transients.md#damping-and-energy) 消失，最后留下与电源同频的响应，这就是**正弦稳态**．相量法直接求这一部分．

<a id="reference-phase"></a>

## 复指数与相位参考

一个正弦量 $a(t)$ 可以用余弦写成 $A_m\cos(\omega t+\phi)$．这里 $A_m$ 是振幅，$\phi$ 是 $t=0$ 时的相位．由 [欧拉公式](../../math/complex-analysis/complex-numbers.md#简谐振动的复数表示)，同一个量也可以写成

$$
a(t)=\sqrt{2}\,\operatorname{Re}\!\left(\tilde A\,\mathrm{e}^{\mathrm{j}\omega t}\right),
\qquad
\tilde A=\dfrac{A_m}{\sqrt{2}}\mathrm{e}^{\mathrm{j}\phi}.
$$

复数 $\tilde A$ 叫**相量**，它用辐角保留相位，用模保留大小．本章把模约定为振幅的 $1/\sqrt 2$，也就是 [正弦量的有效值](./resonance-and-power.md#rms-and-power)．$\mathrm{j}^2=-1$，用 $\mathrm{j}$ 记虚数单位可与电流 $i(t)$ 区分．同频量的相加可以先加各自的相量，因为它们共享 $\mathrm{e}^{\mathrm{j}\omega t}$．

可选电源电压的峰值时刻作为 $t=0$，于是 $\tilde U_s$ 是正实数．在这个参考下，电流相位若为正，就更早到达同一峰值，这叫**超前**．例如，$\cos(\omega t+\pi/4)$ 比 $\cos(\omega t)$ 早 $T/8$ 经过正峰，周期为 $T=2\pi/\omega$．

## 从元件方程求复阻抗

对同频正弦量求导时，$\tilde A$ 是常数，时间只出现在 $\mathrm{e}^{\mathrm{j}\omega t}$ 中．一次求导就相当于把相量乘以 $\mathrm{j}\omega$．这一运算既把模乘以 $\omega$，也让相位增加 $\pi/2$．

$$
\dfrac{\mathrm{d}a}{\mathrm{d}t}
=\sqrt{2}\,\operatorname{Re}\!\left(\mathrm{j}\omega\tilde A\,\mathrm{e}^{\mathrm{j}\omega t}\right).
$$

在角频率 $\omega>0$ 下，把元件电压相量写成 $\tilde U=Z\tilde I$，其中 $Z$ 叫**复阻抗**，单位是欧姆．用上述求导规则就可以从时域方程得到各个元件的 $Z$．

| 元件方程 | 相量关系 | 复阻抗 |
| --- | --- | --- |
| $u_R=Ri$ | $\tilde U_R=R\tilde I$ | $Z_R=R$ |
| $u_L=L\dot i$ | $\tilde U_L=\mathrm{j}\omega L\tilde I$ | $Z_L=\mathrm{j}\omega L$ |
| $i=C\dot u_C$ | $\tilde I=\mathrm{j}\omega C\tilde U_C$ | $Z_C=1/(\mathrm{j}\omega C)=-\mathrm{j}/(\omega C)$ |

串联元件共用同一个电流．把 $\tilde U_R$、$\tilde U_L$ 和 $\tilde U_C$ 相加，再提取公共因子 $\tilde I$，就得到

$$
\tilde U_s=Z\tilde I,\qquad
Z=R+\mathrm{j}X,\qquad X=\omega L-\dfrac{1}{\omega C}.
$$

$X$ 是总**电抗**，也就是阻抗的虚部．若 $R>0$，则 $|Z|=\sqrt{R^2+X^2}$，且 $\arg Z=\arctan(X/R)$．计算 $\tilde I=\tilde U_s/Z$ 时，模相除、相位相减，因此在电源参考下 $\arg\tilde I=-\arg Z$．当 $X>0$ 时，电源电压超前电流，因为电感的电抗贡献超过了电容所抵消的部分．

![串联电路电压相量示意图．以电流为相位参考，电阻电压向右，电感电压向上，电容电压向下．电源电压的端点由三者相加得到](./images/series-rlc-phasors.svg)

图中为了直接看出各电压的关系，改用电流当相位参考．这只会让所有电压和电流的相量在复平面一起转过同一个角度．图中电容电压较大，电源电压的箭头落在实轴下方，所以电流相对电源电压是超前的．

## 非谐振频率的电流

沿用 $R=20\,\Omega$、$L=100\,\mathrm{mH}$ 和 $C=10\,\mu\mathrm{F}$ 的回路，把电源换成有效值为 $2.00\,\mathrm{V}$ 的正弦源，取 $\omega=800\,\mathrm{rad\,s^{-1}}$．这一频率下的感抗为 $80.0\,\Omega$，容抗的大小为 $125\,\Omega$，所以 $Z=(20-\mathrm{j}45)\,\Omega$．令 $\tilde U_s=2.00\,\mathrm{V}$，模相除得 $|\tilde I|=2.00/\sqrt{20^2+45^2}\,\mathrm{A}\approx40.6\,\mathrm{mA}$，相位相减得 $\arg\tilde I\approx66.0^\circ$．恢复时域波形后，

$$
i(t)\approx (57.4\,\mathrm{mA})\cos\!\left[(800\,\mathrm{rad\,s^{-1}})t+66.0^\circ\right].
$$

要核对相位符号，可以先从电容的元件方程想象纯电容的情况．电容电压从零向上穿过时变化最快，电流就在这一刻达到正峰，比电压峰早四分之一周期．本例的总电抗为负，所以求得的电流也会超前，超前量小于四分之一周期．

## 练习与来源

可做 [相量与阻抗自测](./exercises.md#phasor-exercise)，练习从复阻抗恢复电流．相量与微分方程的联系见 MIT 18.03SC，串联阻抗与相位图见 OpenStax *University Physics Volume 2*．[MIT 讲义 Impedance](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/f94e3d44e68bbf402604a41386d7713b_MIT18_03SCF11_s20_2text.pdf)，[§15.3 RLC Series Circuits with AC](https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac)．

[下一节 交流功率与串联谐振](./resonance-and-power.md) · [本章导读](../ac-circuit.md)
