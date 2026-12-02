---
title: 串联 RLC 电路的暂态
page_id: electromagnetism.chapter-9.rlc-transients
status: draft
author: Physics Learning Wiki Team
description: 从串联回路和两个连续的初值求电容电压，区分三种阻尼，并用储能收支解释阶跃过冲．
prerequisites:
  - capacitance
  - differential-equation
---

把电感加进 RC 回路后，电容电压升到电源电压时，电感中可能仍有电流．这股电流继续流入电容，就会把它充到比电源电压更高的值．这种暂时超过终值的现象称为**过冲**．要预测过冲何时发生，需要同时知道切换瞬间的电容电压和电感电流．

<a id="rlc-initial-value"></a>

## 电容电压的初值方程

下文用上方的点表示时间导数．沿用 [串联回路的正方向](./lumped-circuit.md#terminal-equations)，把 $i=C\dot u_C$ 代入 $u_s=Ri+L\dot i+u_C$，就可用一个未知量写出整条回路的方程．

$$
LC\ddot u_C+RC\dot u_C+u_C=u_s(t).
$$

如果切换瞬间的元件电流、电压有限，根据 [初值连续关系](./rc-rl-transients.md#initial-conditions)，解在 $t=0^+$ 须满足

$$
u_C(0^+)=u_C(0^-),\qquad \dot u_C(0^+)=\dfrac{i_L(0^-)}{C}.
$$

第二个条件给出了波形起点的斜率．例如，电容尚未充电、线圈中也没有电流时，接上直流电源 $U$ 的一刻有 $u_C=0$ 和 $\dot u_C=0$．此时全部电源电压加在电感上，所以 $\dot i(0^+)=U/L$．电流随即开始增大，电容电压才有向上弯曲的波形．

<a id="damping-and-energy"></a>

## 三种阻尼

设切换后的电源电压恒为 $U$，取电容电压离终值的偏差 $y=u_C-U$．方程右边就变成零，因为恒定解 $u_C=U$ 已经承担了电源项．令 $\alpha=R/(2L)$ 为阻尼系数，$\omega_0=1/\sqrt{LC}$ 为零电阻时的固有角频率，得到

$$
\ddot y+2\alpha\dot y+\omega_0^2y=0.
$$

指数解的各次导数都与自身成比例，因此可设 $y=\mathrm{e}^{st}$．把它代入方程并除去共同的指数因子，便得到 $s^2+2\alpha s+\omega_0^2=0$，两根为 $s=-\alpha\pm\sqrt{\alpha^2-\omega_0^2}$．二阶方程需要两项独立的解来满足两个初值．遇到一对共轭复根时，可以把两项指数解合写成同一指数包络乘以正弦与余弦．遇到重根时，令 $y=\mathrm{e}^{-\alpha t}v(t)$．求导后代入方程，含 $v$ 和 $\dot v$ 的项都抵消，只剩 $\ddot v=0$，所以 $v=A+Bt$．

| 阻尼类型 | 条件 | 偏差的通解 |
| --- | --- | --- |
| 欠阻尼 | $0<\alpha<\omega_0$ | $\mathrm{e}^{-\alpha t}(A\cos\omega_d t+B\sin\omega_d t)$，其中 $\omega_d=\sqrt{\omega_0^2-\alpha^2}$ |
| 临界阻尼 | $\alpha=\omega_0$ | $(A+Bt)\mathrm{e}^{-\alpha t}$ |
| 过阻尼 | $\alpha>\omega_0$ | $A\mathrm{e}^{s_+t}+B\mathrm{e}^{s_-t}$，其中 $s_\pm=-\alpha\pm\sqrt{\alpha^2-\omega_0^2}$ |

表中 $A$ 和 $B$ 用同样的两个初值求出．取 $R=0$ 时，欠阻尼式的极限是以 $\omega_0$ 振荡的等幅波形．临界电阻由 $R/(2L)=1/\sqrt{LC}$ 得到，为 $R_{\mathrm{crit}}=2\sqrt{L/C}$．下图用同一个未储能的初态接上同样的电压，只改变电阻．在这组初值下，超过临界电阻会让电容电压更慢接近终值，因为过阻尼较慢的根 $s_+$ 更接近零．

![三种阻尼下的电容阶跃电压．欠阻尼曲线超出终值并振铃．临界和过阻尼曲线从下方接近终值](./images/rlc-step-response.svg)

## 阶跃实验的电压与电流

取 $L=100\,\mathrm{mH}$、$C=10\,\mu\mathrm{F}$，图中欠阻尼曲线用 $R=20\,\Omega$．未储能的回路在 $t=0$ 接上 $U=5.00\,\mathrm{V}$．参数给出 $\omega_0=1000\,\mathrm{rad\,s^{-1}}$、$\alpha=100\,\mathrm{s^{-1}}$ 和 $\omega_d\approx995\,\mathrm{rad\,s^{-1}}$．

欠阻尼解在 $t=0$ 给出 $y(0)=A=-U$．对解求导并取 $t=0$，只有指数和正弦的导数留下贡献，得到 $\dot y(0)=-\alpha A+\omega_d B=0$．因此 $B=-\alpha U/\omega_d$．代回 $u_C=U+y$ 后，再用 $i=C\dot u_C$ 求电流．

$$
\begin{aligned}
u_C(t)&=U\left[1-\mathrm{e}^{-\alpha t}
\left(\cos\omega_d t+\dfrac{\alpha}{\omega_d}\sin\omega_d t\right)\right],\\
i(t)&=\dfrac{U}{L\omega_d}\,\mathrm{e}^{-\alpha t}\sin\omega_d t.
\end{aligned}
$$

电容电压的斜率与 $i(t)$ 同号，所以第一次峰值出现在电流由正转负的一刻，即 $t=\pi/\omega_d\approx3.16\,\mathrm{ms}$．代入电压式后，正弦项为零、余弦为 $-1$，得到峰值 $U(1+\mathrm{e}^{-\alpha\pi/\omega_d})\approx8.65\,\mathrm{V}$．振铃是指接通后围绕终值反复摆动的过程，其角频率为 $\omega_d$，振幅在约 $10\,\mathrm{ms}$ 内缩小到原来的 $1/\mathrm{e}$．

## 电容与电感的能量交换

电容与电感合计储能为 $W=Cu_C^2/2+Li^2/2$．把原回路方程乘以 $i$，并用 $i=C\dot u_C$，就得到能量变化率．

$$
\dfrac{\mathrm{d}W}{\mathrm{d}t}
=Cu_C\dot u_C+Li\dot i=u_si-Ri^2.
$$

如果移除电源并保留闭合回路，$u_s=0$，总能量只能通过电阻耗散．振铃时电容电压仍可以在一段时间内升高，因为这期间电感释放的能量大于电阻耗散的能量．在阶跃实验的第一个峰值，$i=0$，所以当时全部储能都在电容中．

## 练习与来源

可用 [同一回路的暂态与扫频题](./exercises.md#rlc-sweep-exercise) 从波形反算 $L$ 与 $C$．串联 RLC 的自由响应及能量收支可参阅 OpenStax *University Physics Volume 2*．[§14.6 RLC Series Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)．

[下一节 正弦稳态、相量与复阻抗](./phasors-and-impedance.md) · [本章导读](../ac-circuit.md)
