---
title: 交流功率与串联谐振
page_id: electromagnetism.chapter-9.resonance-and-power
status: draft
learning_objectives:
  - id: electromagnetism.chapter-9.bandwidth-check
    title: 从半功率点反推电感并用阶跃衰减率复核
    anchor: half-power-bandwidth
assessments:
  - set: electromagnetism.chapter-9.transfer
    placement: footer
author: Physics Learning Wiki Team
description: 从周期平均导出有效值和平均功率，再由串联阻抗求谐振频率、半功率点、带宽与品质因数．
prerequisites:
  - phasor
  - impedance
---

给串联回路施加有效值固定的正弦电压，电阻发热最快的频率也就是电流有效值最大的频率．改变频率会改变电感和电容的电抗，当它们恰好抵消时，电路只剩下电阻限制电流．用两个发热功率降为峰值一半的频率，就可以量出这条共振曲线的宽度．

<a id="rms-and-power"></a>

## 有效值与平均功率

周期电流的 **有效值** 是电流平方在一个周期内取平均后再开平方．为什么要先平方？电阻的瞬时发热功率是 $Ri^2(t)$，所以让相同大小的正向或反向电流通过电阻，发热功率都一样．如果换成大小为 $I_{\mathrm{rms}}$ 的恒定电流，这个电阻的平均发热功率也相同．

$$
I_{\mathrm{rms}}=\sqrt{\dfrac{1}{T}\int_0^T i^2(t)\,\mathrm{d}t}.
$$

电压有效值用相同办法计算．正弦函数平方在整周期上的平均值为 $1/2$，因为 $\cos^2 x=(1+\cos 2x)/2$，其中余弦项平均为零．因此正弦量的有效值等于振幅除以 $\sqrt{2}$，与 [本章的相量记法](./phasors-and-impedance.md#reference-phase) 一致．

以电源电压为相位参考，令 $u_s=\sqrt{2}U_{\mathrm{rms}}\cos\omega t$，$i=\sqrt{2}I_{\mathrm{rms}}\cos(\omega t-\phi)$，其中 $\phi$ 是电压相位减去电流相位．电源送入回路的瞬时功率为 $p_{\mathrm{in}}=u_si$．把两个余弦相乘并展开，

$$
p_{\mathrm{in}}(t)
=U_{\mathrm{rms}}I_{\mathrm{rms}}
\bigl[\cos\phi+\cos(2\omega t-\phi)\bigr].
$$

第二项在一个周期内积分为零，因此输入平均功率为

$$
\overline P=U_{\mathrm{rms}}I_{\mathrm{rms}}\cos\phi .
$$

这里的 $\cos\phi$ 叫 **功率因数**．理想电感和理想电容的电压各自与电流相差四分之一周期，因此这两种元件的功率因数都为零．从能量上看，两个元件在一个周期终点回到原来的储能状态，电源在这段时间里净送入的能量便全部耗散在电阻上．因此整个串联回路也满足 $\overline P=RI_{\mathrm{rms}}^2$．

<a id="current-resonance"></a>

## 串联回路的电流谐振

假定正弦电压源的端电压有效值固定，且 $R>0$、$L$、$C$ 都不随频率变．用 [串联回路的总复阻抗](concept:impedance) 求出电流后，就能代入电阻的功率公式．

$$
I_{\mathrm{rms}}(\omega)
=\dfrac{U_{\mathrm{rms}}}{\sqrt{R^2+X^2}},
\qquad
\overline P(\omega)=\dfrac{U_{\mathrm{rms}}^2 R}{R^2+X^2},
\qquad
X=\omega L-\dfrac{1}{\omega C}.
$$

分母在 $X=0$ 时最小．解 $\omega L=1/(\omega C)$，就得到 **串联电流谐振** 的角频率 $\omega_0=1/\sqrt{LC}$．此时总阻抗为 $R$，电流与电源电压同相，功率达到 $\overline P_{\max}=U_{\mathrm{rms}}^2/R$．电感与电容的电压相量大小相等、方向相反，所以它们的和为零．当 $\omega_0 L$ 大于 $R$ 时，这两个元件各自的电压有效值都超过电源电压有效值，因为回路定律约束的是相量和．

<a id="half-power-bandwidth"></a>

## 半功率点与带宽

**半功率点** 是 $\overline P=\overline P_{\max}/2$ 对应的频率．先把功率除以峰值，消去不随频率变化的电源电压，就得到

$$
\dfrac{\overline P(\omega)}{\overline P_{\max}}
=\dfrac{R^2}{R^2+X^2}=\dfrac{1}{2}
\quad\Longrightarrow\quad
|X|=R .
$$

由于 $\overline P=RI_{\mathrm{rms}}^2$，半功率点的电流为峰值的 $1/\sqrt{2}$．随着正频率升高，$\omega L$ 增大，$-1/(\omega C)$ 也增大，所以 $X$ 严格递增，并在 $\omega_0$ 处经过零．较低的半功率点满足 $X=-R$，较高的满足 $X=R$．把两个方程分别乘以 $\omega/L$，即可解出对应的正根．

$$
\omega_-=\sqrt{\omega_0^2+\left(\dfrac{R}{2L}\right)^2}-\dfrac{R}{2L},
\qquad
\omega_+=\sqrt{\omega_0^2+\left(\dfrac{R}{2L}\right)^2}+\dfrac{R}{2L}.
$$

两根之差就是以角频率表示的 **半功率带宽** $\Delta\omega=\omega_+-\omega_-=R/L$．如果以赫兹读数，带宽为 $\Delta f=\Delta\omega/(2\pi)$．品质因数 $Q=\omega_0/\Delta\omega=\omega_0L/R$ 用来描述峰相对于中心频率有多窄，$Q$ 越大，半功率带宽占中心频率的比例就越小．两根的积为 $\omega_0^2$，所以几何平均恰好等于谐振角频率．

![归一化平均功率随角频率变化的曲线在约 905 和 1105 弧度每秒处与半功率线相交，在 1000 弧度每秒达到峰值](./images/rlc-power-sweep.svg)

<a id="transient-and-sweep"></a>

## 用同一回路比较暂态和扫频

继续使用 $R=20\,\Omega$、$L=100\,\mathrm{mH}$、$C=10\,\mu\mathrm{F}$．把正弦电源的有效值保持在 $2.00\,\mathrm{V}$，每调一个频率就等振铃衰减后再读数．例如，等 $50\,\mathrm{ms}$ 后，暂态的振幅就会降到原先的约 $0.7\%$．

在 $\omega_0=1000\,\mathrm{rad\,s^{-1}}$ 处，电流有效值为 $0.100\,\mathrm{A}$，平均功率为 $0.200\,\mathrm{W}$．此时 $\omega_0L=100\,\Omega$，所以 $u_L$ 和 $u_C$ 的有效值各为 $10.0\,\mathrm{V}$．这两个电压相量方向相反，和为零．

由公式算得两处半功率点约为 $905\,\mathrm{rad\,s^{-1}}$ 和 $1105\,\mathrm{rad\,s^{-1}}$，每处的平均功率都是 $0.100\,\mathrm{W}$．带宽为 $200\,\mathrm{rad\,s^{-1}}$，相当于 $31.8\,\mathrm{Hz}$，品质因数为 $5.00$．如果用示波器测量电阻电压的有效值，除以 $R$ 就可以得到电流．半功率点对应的电阻电压有效值也会是谐振时的 $1/\sqrt{2}$，因为 $R$ 固定．

回到 [接通直流时的波形](./rlc-transients.md#damping-and-energy)，暂态包络按 $\mathrm{e}^{-\alpha t}$ 衰减，衰减率 $\alpha=100\,\mathrm{s^{-1}}$ 恰好等于扫频带宽 $\Delta\omega$ 的一半．测出暂态衰减率，就可以预估在稳态扫频时测得的峰宽．暂态的振铃角频率 $\omega_d=\sqrt{\omega_0^2-\alpha^2}$ 约为 $995\,\mathrm{rad\,s^{-1}}$，对应周期 $6.31\,\mathrm{ms}$．如果用谐振角频率 $\omega_0$ 计算周期，就会得到稍短的 $6.28\,\mathrm{ms}$．

## 把暂态与扫频放在一起

只增加电阻时，电容电压的首峰和半功率带宽会怎样变？比较两次独立实验，固定 $L=100\,\mathrm{mH}$、$C=10\,\mu\mathrm F$．阶跃实验从零储能接通 $5\,\mathrm V$ 直流电源，扫频实验则保持电源电压有效值为 $2\,\mathrm V$．

<div data-plw-interactive data-lab="series-rlc" markdown="1">

| 总电阻  | 电容首峰   | 振幅衰减率   | 半功率带宽     | 最大平均功率 |
| ---- | ------ | ------- | --------- | ------ |
| 20 Ω | 8.65 V | 100 s⁻¹ | 200 rad/s | 200 mW |
| 40 Ω | 7.63 V | 200 s⁻¹ | 400 rad/s | 100 mW |

</div>

电阻加倍使衰减率和带宽都加倍，首峰降低．若把两条功率曲线各自除以对应的峰值，就看不到实际峰值功率减半了．要核对这一变化，应回到 [平均功率](#rms-and-power)．

现在只知道某次扫频的两半功率角频率相差 $300\,\mathrm{rad/s}$，能否断定电感为 $0.10\,\mathrm H$？

??? note "核对能确定的量"
    只能求出 $R/L=300\,\mathrm{s^{-1}}$ 和 $\alpha=150\,\mathrm{s^{-1}}$．若另外测得总电阻为 $30\,\Omega$，才能得出这个电感值．

## 练习与来源

可用 [同一回路的暂态与扫频题](./exercises.md#rlc-sweep-exercise) 练习由半功率点恢复元件参数．平均功率和串联谐振见 OpenStax*University Physics Volume 2*，两处半功率点与品质因数见 MIT 6.071J．[§15.4 Power in an AC Circuit](https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit)，[§15.5 Resonance in an AC Circuit](https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit)，[MIT 讲义 Resonance and Q Factor](https://ocw.mit.edu/courses/6-071j-introduction-to-electronics-signals-and-measurement-spring-2006/resources/resonance_qfactr/)．

[第 9 章综合练习与自测](./exercises.md)·[本章导读](../ac-circuit.md)
