---
title: 集总电路与元件方程
page_id: electromagnetism.chapter-9.lumped-circuit
status: draft
author: Physics Learning Wiki Team
description: 用传播延迟和相位差判断集总近似的尺度，在统一的电流与电压参考方向下建立串联回路方程．
prerequisites:
  - self-inductance
  - electric-potential
  - capacitance
---

把连接导线画成一条线，就等于把这段线上不同位置的电压看成相同的量．一条短连线能这样画，因为信号传过整段线时，电源电压几乎没变．本页先估算这段传播时间，再把电荷储存、电阻发热和自感效应分别归入电容、电阻和电感．这样写成的模型叫**集总电路**，其中每个元件只用端口的电流和电压描述．

<a id="propagation-scale"></a>

## 传播时间与信号尺度

设信号在连线上的传播速率为 $v_p$，相关路径的长度为 $\ell$，传播延迟就是 $t_p=\ell/v_p$．如果要用同一个时刻的电压代表整段连线，就要满足 $t_p\ll t_{\mathrm{var}}$，其中 $t_{\mathrm{var}}$ 是所要分辨的最短变化时间．处理开关波形时，实际的上升时间和要观察的最快暂态都可能给出这个时间尺度．后面用理想阶跃近似开关，是因为开关沿和传播过程都比正文要计算的毫秒变化快得多．

若信号是频率 $f$ 的正弦波，令角频率 $\omega=2\pi f$，波长 $\lambda=v_p/f$，那么信号沿连线产生的相位延迟为

$$
\Delta\phi=\omega t_p=\dfrac{2\pi\ell}{\lambda}.
$$

要把这段线当作一个节点，相位延迟应远小于 $1\,\mathrm{rad}$．例如，传播速率取 $2.0\times10^8\,\mathrm{m\,s^{-1}}$，长 $2.0\,\mathrm{m}$ 的缆线延迟为 $10\,\mathrm{ns}$．用它送 $1.0\,\mathrm{kHz}$ 的信号时，两端相差约 $6.3\times10^{-5}\,\mathrm{rad}$．如果信号是 $50\,\mathrm{MHz}$ 的正弦波，同一根线的延迟就达到半个周期，两端相位相差 $\pi$．把这两点合并为一个节点，会把波形的正负关系算错．

附近线圈的交变磁通如果穿过这条短回路，就会按 [法拉第电磁感应定律](concept:faraday-induction) 产生附加电动势．建模时可以把它计入回路的电源项，也可以用互感元件表示耦合．节点对周围物体的额外电容如果足以改变所求的电流，就要把这条电容支路画出来．

<a id="terminal-equations"></a>

## 电流方向与元件方程

以下先画出电流 $i(t)$ 的参考箭头．对电阻、电感和电容，把箭头进入的一端记作电压正端．例如，若电流箭头由端子 A 指向端子 B，元件两端的 [电势差](concept:electric-potential) 就按 $u=\varphi_A-\varphi_B$ 定号．算得的 $u$ 或 $i$ 可以是负值，此时实际极性或方向与图上的参考方向相反．按这套约定，相乘得到元件吸收的瞬时功率 $p=ui$．

| 元件 | 端口方程 | 方程中的物理量 |
| --- | --- | --- |
| 电阻 | $u_R=Ri$ | 正电阻 $R$ 以 $Ri^2$ 的速率耗散电能 |
| 电容 | $i=C\,\mathrm{d}u_C/\mathrm{d}t$ | 流入正端的电流给极板充电，极板上的有符号电荷为 $q=Cu_C$ |
| 电感 | $u_L=L\,\mathrm{d}i/\mathrm{d}t$ | 电感 $L$ 为常量时，端电压与电流变化率成正比 |

上表使用线性、参数固定的理想元件．电容方程可以从 [电容的定义](concept:capacitance) 和 $i=\mathrm{d}q/\mathrm{d}t$ 得到．第 8 章沿电流参考方向写出的 [自感电动势](concept:self-inductance) 为 $-L\,\mathrm{d}i/\mathrm{d}t$．这里的 $u_L$ 是沿同一方向走过电感时的端电压降，所以 $u_L$ 取相反的符号．

## 串联回路

![串联回路示意图，电流顺时针流入各无源元件的正端，电压源正端在上方](./images/series-rlc.svg)

图中用导线把 $R$、$L$、$C$ 和电压源连成单一回路．模型中，元件之间的节点不积累电荷，所以按电荷守恒，流入节点与流出节点的电流相等，三个元件便共用同一个 $i(t)$．电源项 $u_s(t)$ 是沿箭头经过电源时的电压升，沿回路其余各段得到三个电压降．基尔霍夫回路定律给出

$$
u_s=u_R+u_L+u_C=Ri+L\dfrac{\mathrm{d}i}{\mathrm{d}t}+u_C,
\qquad i=C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}.
$$

换用直流电源时，当电路进入稳定状态，$u_C$ 不再变化，所以 $i=0$，随后由回路方程得到 $u_C=u_s$．这给开关题提供了一个终值检查．

## 练习与来源

可先做 [传播尺度自测](./exercises.md#model-scale)，用另一段连线的上升时间复算延迟占比．集总模型、端口电压和基尔霍夫定律的构建可参阅 Anant Agarwal 与 Jeffrey Lang 的教材第 1 章，以及 MIT 课堂讲解．[教材第 1 章 §1.2–1.4](<https://neurophysics.ucsd.edu/courses/physics_120/Agarwal%20and%20Lang%20(2005)%20Foundations%20of%20Analog%20and%20Digital.pdf#page=35>)，[MIT 6.002 第 1 讲](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/resources/lecture-1/)．

[下一节 RC 与 RL 电路的暂态](./rc-rl-transients.md) · [本章导读](../ac-circuit.md)
