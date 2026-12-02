---
title: RC 与 RL 电路的暂态
page_id: electromagnetism.chapter-9.rc-rl-transients
status: draft
author: Physics Learning Wiki Team
description: 根据有限电流与有限电压推导切换初值，再用一阶回路方程求 RC 充放电和 RL 电流建立或衰减的过程．
prerequisites:
  - capacitance
  - differential-equation
---

电源或接线改变后，电路需要一段时间才会接近新的稳态．这段随时间变化的过程叫**暂态**．电容的电压或电感的电流提供了暂态的初值．求解时可以分开画切换前后的电路，先用旧电路确定初值，再用新电路写出变化率．

<a id="initial-conditions"></a>

## 切换时保留的量

记 $t=0^-$ 和 $t=0^+$ 为开关动作前和后的极限．在切换点左右各取一个很短的时间间隔 $\epsilon$，对电容元件方程积分，就得到

$$
u_C(\epsilon)-u_C(-\epsilon)=\dfrac{1}{C}\int_{-\epsilon}^{\epsilon} i_C(t)\,\mathrm{d}t .
$$

只要电容电流在这段时间内有限，右端就随 $\epsilon$ 一起趋于零，所以 $u_C(0^+)=u_C(0^-)$．电感的积分式可从 $u_L=L\,\mathrm{d}i_L/\mathrm{d}t$ 写出．

$$
i_L(\epsilon)-i_L(-\epsilon)=\dfrac{1}{L}\int_{-\epsilon}^{\epsilon} u_L(t)\,\mathrm{d}t .
$$

只要电感端电压有限，就有 $i_L(0^+)=i_L(0^-)$．因此，带电流的线圈切断电源后，常要留出通过电阻或二极管的续流通路．如果理想开关立刻切断唯一的电流路径，要求电流瞬间降到零就会让上式的右端出现有限的积分量，意味着电感端发生瞬时的电压冲激．实际电路中可能出现高压尖峰或开关触点间的放电．

<a id="time-constants"></a>

## RC 的充电与放电

开关接通后，设电阻与电容串联，驱动为常值 $U$，把初始电容电压记为 $U_{C0}$．回路定律给出 $u_C+Ri=U$．用电容方程 $i=C\,\mathrm{d}u_C/\mathrm{d}t$ 消去电流，得到

$$
\dfrac{\mathrm{d}u_C}{\mathrm{d}t}=-\dfrac{u_C-U}{RC}.
$$

求解时先从 $u_C$ 中减去终值 $U$，因为只有电压差 $U-u_C$ 会推动电阻中的电流．令 $y=u_C-U$，方程就变成 $\mathrm{d}y/\mathrm{d}t=-y/(RC)$．对非零的 $y$ 分离变量并积分，得到 $\ln|y(t)/y(0)|=-t/(RC)$．偏差随指数衰减，初始偏差为零时解恒为零．因此

$$
u_C(t)=U+(U_{C0}-U)\mathrm{e}^{-t/\tau_C},\qquad
i(t)=\dfrac{U-U_{C0}}{R}\mathrm{e}^{-t/\tau_C},\qquad
\tau_C=RC.
$$

**时间常数** $\tau_C$ 是偏差降到初值的 $1/\mathrm{e}\approx0.368$ 所经过的时间．若把电源移除并保留电容通过电阻放电的通路，令 $U=0$，上式给出 $u_C=U_{C0}\mathrm{e}^{-t/\tau_C}$．初始电容电压为正时，算得的放电电流为负，因为参考方向仍取流入电容正端．

## RL 的电流建立

设理想电感与电阻串联，开关接通后电源为常值 $U$，电感电流初值为 $I_{L0}$．用电感方程替换回路中的 $u_L$，得到

$$
L\dfrac{\mathrm{d}i}{\mathrm{d}t}+Ri=U.
$$

电流恒定时 $u_L=0$，所以电流终值是 $I_\infty=U/R$．方程中的偏差 $i-I_\infty$ 每过相等的时间就缩小同一个比例，因为它的导数等于偏差本身乘以 $-R/L$．沿用 RC 电路的分离变量步骤，可得

$$
i(t)=I_\infty+(I_{L0}-I_\infty)\mathrm{e}^{-t/\tau_L},
\qquad u_L(t)=(U-RI_{L0})\mathrm{e}^{-t/\tau_L},
\qquad \tau_L=\dfrac{L}{R}.
$$

若断开电源后形成一条只含 $R$ 与 $L$ 的闭合回路，取 $U=0$，此时 $u_L=-Ri$．只要剩余电流仍沿正向流动，电感吸收的功率 $u_Li$ 就为负，因为它正在向电阻释放磁场能．

## 数值例子

电容 $C=10\,\mu\mathrm{F}$ 已充到 $2.0\,\mathrm{V}$．现将它经 $R=20\,\Omega$ 接到 $5.0\,\mathrm{V}$ 的电源上，极性沿用充电方向．切换后电容电压从 $2.0\,\mathrm{V}$ 接着升高，电流的初值由电阻两端的 $3.0\,\mathrm{V}$ 给出，为 $0.15\,\mathrm{A}$．经过一个时间常数 $\tau_C=0.20\,\mathrm{ms}$，电容电压距离终值只差 $(3.0/\mathrm{e})\,\mathrm{V}$，所以此时约为 $3.90\,\mathrm{V}$．

把实验中的电容换成 $100\,\mathrm{mH}$ 电感时，如果切换前尚无电流，电源接通后的电感端电压就等于 $5.0\,\mathrm{V}$，因为此刻 $u_R=0$．经过 $\tau_L=5.0\,\mathrm{ms}$，电流涨到终值 $0.25\,\mathrm{A}$ 的 $1-1/\mathrm{e}$，约为 $0.158\,\mathrm{A}$．如果在同一电路中增大电感，接通瞬间的电感电压保持不变，电流开始增长的速度就会变慢．

## 练习与来源

可用 [RC 的开关综合题](./exercises.md#rc-switching-exercise) 检查选初值和判断电流方向的步骤．OpenStax *University Physics Volume 2* 分别讨论了从零初值建立稳态及移除电源后的衰减．[§10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)，[§14.4 RL Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits)．

[下一节 串联 RLC 电路的暂态](./rlc-transients.md) · [本章导读](../ac-circuit.md)
