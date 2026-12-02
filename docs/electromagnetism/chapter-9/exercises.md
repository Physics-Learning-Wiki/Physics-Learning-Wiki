---
title: 第 9 章综合练习与自测
page_id: electromagnetism.chapter-9.exercises
status: draft
author: Physics Learning Wiki Team
description: 练习估算传播延迟、选择开关初值、计算交流功率，以及用同一回路的暂态与扫频读数互相检验．
assessments:
  - set: electromagnetism.chapter-9.selftest
    placement: footer
  - set: electromagnetism.chapter-9.derivations
    placement: footer
---

先独立作答，再展开分步解答．对综合题，可依次核对模型条件、主要方程、各问的结果以及末尾的物理检查．从第一处出错的步骤回到相关专题，订正后再验算．

## 概念与方法自测

第八题为多选，其余各题只有一个正确选项．

<a id="model-scale"></a>

### 传播延迟的估算

一段 $6.0\,\mathrm{m}$ 的电缆中，信号传播速率为 $2.0\times10^8\,\mathrm{m\,s^{-1}}$．输入脉冲的上升时间为 $10\,\mathrm{ns}$．预测接收端的上升沿时，怎样处理这段电缆？

题库编号 `q-001138`．

-   A．把整段电缆作为同一个节点，因为延迟只有 $3.0\,\mathrm{ns}$
-   B．在模型中计入传播延迟，因为延迟约为 $30\,\mathrm{ns}$
-   C．使用同一时刻的电压代表整段电缆，因为延迟远小于上升时间

??? note "答案与理由"
    **B**．用长度除以传播速率得到 $t_p=30\,\mathrm{ns}$，相当于三个上升时间．因此输入端的上升沿已结束时，接收端有可能刚开始响应，模型须保留传播延迟．

[传播时间与信号尺度](./lumped-circuit.md#propagation-scale)

<a id="inductor-switching"></a>

### 电感在切换瞬间的极性

理想电感在切换前的电流是 $0.200\,\mathrm{A}$．开关把电感接入一条含 $15.0\,\Omega$ 电阻的闭合回路，电源从回路移除．电流参考方向保持原样，电感电压正端取电流流入的一端．切换后的电感电压 $u_L(0^+)$ 为多少？

题库编号 `q-001139`．

-   A．$-3.00\,\mathrm{V}$
-   B．$0$
-   C．$+3.00\,\mathrm{V}$

??? note "答案与理由"
    **A**．电感电流连续，所以 $i(0^+)=0.200\,\mathrm{A}$．无源回路满足 $u_L=-Ri$，因此 $u_L(0^+)=-3.00\,\mathrm{V}$．此刻 $u_Li<0$，电感正在向电阻释放能量．

[切换时保留的量](./rc-rl-transients.md#initial-conditions)

<a id="rc-time-exercise"></a>

### RC 电路的时间常数

未充电的 $4.0\,\mu\mathrm{F}$ 电容通过 $1.0\,\mathrm{k}\Omega$ 电阻接上 $6.0\,\mathrm{V}$ 电源．经过 $4.0\,\mathrm{ms}$ 时，电容电压最接近哪一个值？

题库编号 `q-001140`．

-   A．$0\,\mathrm{V}$
-   B．$2.2\,\mathrm{V}$
-   C．$6.0\,\mathrm{V}$
-   D．$3.8\,\mathrm{V}$

??? note "答案与理由"
    **D**．$RC=4.0\,\mathrm{ms}$，所以此时离终值的电压差是刚接通时的 $1/\mathrm{e}$．电容电压因此为 $6.0(1-\mathrm{e}^{-1})\,\mathrm{V}\approx3.8\,\mathrm{V}$．

[RC 的充电与放电](./rc-rl-transients.md#time-constants)

<a id="damping-exercise"></a>

### 串联 RLC 的阻尼分类

某串联回路中 $L=100\,\mathrm{mH}$、$C=10\,\mu\mathrm{F}$、$R=250\,\Omega$．对电容电压的自由响应，特征方程有哪一类根？

题库编号 `q-001141`．

-   A．一对实部为负的共轭复根
-   B．两个不同的负实根
-   C．一对相同的负实根
-   D．一个正实根和一个负实根

??? note "答案与理由"
    **B**．临界电阻为 $2\sqrt{L/C}=200\,\Omega$．实际电阻超过临界值，故 $\alpha^2-\omega_0^2>0$．两根 $-\alpha\pm\sqrt{\alpha^2-\omega_0^2}$ 都是实数，且根号小于 $\alpha$，所以两根均为负．

[三种阻尼](./rlc-transients.md#damping-and-energy)

<a id="phasor-exercise"></a>

### 相量与复阻抗

采用 $\mathrm{e}^{\mathrm{j}\omega t}$ 的相量约定．取串联回路 $R=20\,\Omega$、$L=100\,\mathrm{mH}$、$C=10\,\mu\mathrm{F}$，给定 $\omega=1250\,\mathrm{rad\,s^{-1}}$．在正弦稳态中，总复阻抗 $Z$ 及电流相对于电源电压的相位应如何写？

题库编号 `q-001142`．

-   A．$Z=(20+\mathrm{j}45)\,\Omega$，电流超前
-   B．$Z=(20-\mathrm{j}45)\,\Omega$，电流滞后
-   C．$Z=(20+\mathrm{j}45)\,\Omega$，电流滞后
-   D．$Z=(20+\mathrm{j}205)\,\Omega$，电流滞后

??? note "答案与理由"
    **C**．感抗为 $125\,\Omega$，容抗的大小为 $80\,\Omega$．电容的阻抗虚部为负，故总电抗为 $+45\,\Omega$．计算 $\tilde I=\tilde U_s/Z$ 时须减去正的阻抗角，所以电流滞后．

[复指数与相位参考](./phasors-and-impedance.md#reference-phase)

<a id="average-power-exercise"></a>

### 由峰值计算平均功率

某元件组合的端电压峰值为 $10\,\mathrm{V}$，电流峰值为 $2.0\,\mathrm{A}$．两者均为同频正弦量，电压超前电流 $60^\circ$，电流的参考方向进入电压正端．这组元件吸收的平均功率为多少？

题库编号 `q-001143`．

-   A．$5.0\,\mathrm{W}$
-   B．$10\,\mathrm{W}$
-   C．$20\,\mathrm{W}$
-   D．$0\,\mathrm{W}$

??? note "答案与理由"
    **A**．两个峰值各除以 $\sqrt{2}$ 后，相乘得到 $10\,\mathrm{V\,A}$．再乘功率因数 $\cos 60^\circ=1/2$，得到 $5.0\,\mathrm{W}$．

[有效值与平均功率](./resonance-and-power.md#rms-and-power)

<a id="half-power-exercise"></a>

### 半功率点与电流

给串联 RLC 回路施加有效值固定的正弦电压并扫频．在两个半功率点，电流有效值各是谐振时的多少倍？

题库编号 `q-001144`．

-   A．$1/2$
-   B．$1/\sqrt{2}$
-   C．$1/4$

??? note "答案与理由"
    **B**．电阻的平均功率为 $RI_{\mathrm{rms}}^2$．由于 $R$ 固定，功率比等于电流有效值之比的平方，所以电流有效值的比为 $1/\sqrt{2}$．

[半功率点与带宽](./resonance-and-power.md#half-power-bandwidth)

<a id="resonance-exercise"></a>

### 谐振时各元件的电压与功率

理想串联 RLC 回路的电阻为正，正弦电源有效值固定，已进入电流谐振的稳态．下面哪些说法正确？

题库编号 `q-001145`．

-   A．电感和电容的复阻抗相加为零
-   B．电感和电容的电压有效值必为零
-   C．整个周期内，电源送入的净能量等于电阻耗散的能量
-   D．串联总阻抗的模为零

??? note "答案与理由"
    **A、C**．谐振时 $\omega_0L=1/(\omega_0C)$，两项复阻抗为相反的纯虚数，总阻抗为 $R$．每个储能元件的电压有效值由各自的阻抗模乘以电流有效值得出，所以两端都有电压．一周期后两个元件的储能复原，电源送入的净能量由电阻耗散．

[串联回路的电流谐振](./resonance-and-power.md#current-resonance)

## 综合题

综合题中的电压参考方向和开关接线都已给定．作答时可以先画出切换前后的两条回路，或在复平面上画出相量，再开始列式．

<a id="rc-switching-exercise"></a>

### RC 电路的两次切换

一只 $5.00\,\mu\mathrm{F}$ 的电容起先带有 $4.00\,\mathrm{V}$ 的电压．在 $t=0$ 时，把它通过 $2.00\,\mathrm{k}\Omega$ 的电阻接入 $10.0\,\mathrm{V}$ 的直流电源，电源电压与初始电容电压取同一极性．在 $t_1=10.0\,\mathrm{ms}$ 时，用理想导线替换电源，使同一电阻继续与电容构成闭合回路．电流始终参考流入电容正端的方向．求第一次切换后的起始电流、第二次切换前后的电容电压和电流，再求第二次切换后电阻释放的总热量．

题库编号 `q-001146`．

??? note "分步解答"
    1. 电容电压连续，所以第一次切换后 $u_C(0^+)=4.00\,\mathrm{V}$．电阻压降为 $10.0\,\mathrm{V}-4.00\,\mathrm{V}=6.00\,\mathrm{V}$，故 $i(0^+)=3.00\,\mathrm{mA}$．
    2. 时间常数为 $\tau=RC=10.0\,\mathrm{ms}$．第一次切换后电容电压为 $10.0\,\mathrm{V}-(6.00\,\mathrm{V})\mathrm{e}^{-t/\tau}$．在 $t_1^-$，电容电压约为 $7.79\,\mathrm{V}$，电流为 $3.00\,\mathrm{mA}/\mathrm{e}\approx1.10\,\mathrm{mA}$．
    3. 第二次切换后电容电压仍为 $7.79\,\mathrm{V}$．此时回路方程为 $Ri+u_C=0$，所以 $i(t_1^+)\approx-3.90\,\mathrm{mA}$．电流反向后，$u_C(t)=u_C(t_1)\mathrm{e}^{-(t-t_1)/\tau}$，趋于零．
    4. 第二次切换后回路无源，电容的初始储能全部转化为电阻热量．用未取整的 $u_C(t_1)$ 计算，热量为 $Cu_C^2(t_1)/2\approx152\,\mu\mathrm{J}$．电流在第二次切换处变号，符合随后电容放电的方向．

[RC 的充电与放电](./rc-rl-transients.md#time-constants)

<a id="rl-switching-exercise"></a>

### RL 续流与能量核对

$120\,\mathrm{mH}$ 的理想电感通过 $24.0\,\Omega$ 电阻接到 $12.0\,\mathrm{V}$ 电源，并已达到稳态．在 $t=0$ 闭合续流支路并移除原电源与电阻，使电感与另一只 $30.0\,\Omega$ 电阻构成闭合回路．取原稳态电流方向为正，电感电压正端取电流流入的一端．求切换后电感的初始电压、$4.00\,\mathrm{ms}$ 时的电流，并把电阻瞬时功率对时间积分，与线圈初始储能核对．

题库编号 `q-001147`．

??? note "分步解答"
    1. 原电路达到稳态时 $u_L=0$，电流为 $12.0\,\mathrm{V}/(24.0\,\Omega)=0.500\,\mathrm{A}$．续流支路保留了电流通路，所以 $i(0^+)=0.500\,\mathrm{A}$．
    2. 新回路满足 $u_L=-R_2i$，故初始电压为 $-15.0\,\mathrm{V}$．时间常数用新回路的电阻计算，得到 $\tau=L/R_2=4.00\,\mathrm{ms}$．所以 $i(t)=(0.500\,\mathrm{A})\mathrm{e}^{-t/\tau}$，$4.00\,\mathrm{ms}$ 时约为 $0.184\,\mathrm{A}$．
    3. 电阻吸收的功率为 $R_2I_0^2\mathrm{e}^{-2t/\tau}$．从零积到无穷得到 $R_2I_0^2\tau/2=15.0\,\mathrm{mJ}$．用 $\tau=L/R_2$ 化简就是 $LI_0^2/2$，符合线圈初始储能全部被消耗的结果．

[切换时保留的量](./rc-rl-transients.md#initial-conditions)

<a id="phasor-power-exercise"></a>

### 由串联阻抗求相位与功率

在串联回路中取 $R=30.0\,\Omega$、$L=60.0\,\mathrm{mH}$、$C=50.0\,\mu\mathrm{F}$．电源电压的有效值为 $10.0\,\mathrm{V}$，角频率为 $1000\,\mathrm{rad\,s^{-1}}$．用电源电压作相位参考，求电流的有效值和相位、整个回路吸收的平均功率，再用三个元件的电压相量之和核对电源电压的有效值．

题库编号 `q-001148`．

??? note "分步解答"
    1. 电感和电容对电抗的贡献分别为 $+60.0\,\Omega$ 与 $-20.0\,\Omega$，故 $Z=(30.0+\mathrm{j}40.0)\,\Omega$，其模为 $50.0\,\Omega$、辐角约为 $53.1^\circ$．
    2. 电流有效值为 $10.0\,\mathrm{V}/(50.0\,\Omega)=0.200\,\mathrm{A}$，相对于电源电压的相位为 $-53.1^\circ$，所以电流滞后．
    3. 平均功率可由 $I_{\mathrm{rms}}^2 R=1.20\,\mathrm{W}$ 求得．也可用 $U_{\mathrm{rms}}I_{\mathrm{rms}}\cos\phi$ 核对，其中 $\cos\phi=30.0/50.0=0.600$．
    4. 把相位参考转到电流方向，三个电压相量分别为 $6.00\,\mathrm{V}$、$\mathrm{j}12.0\,\mathrm{V}$ 和 $-\mathrm{j}4.00\,\mathrm{V}$．相量和为 $(6.00+\mathrm{j}8.00)\,\mathrm{V}$，模为 $10.0\,\mathrm{V}$．

[复指数与相位参考](./phasors-and-impedance.md#reference-phase)

<a id="rlc-sweep-exercise"></a>

### 同一回路的暂态与扫频

串联 RLC 回路的总串联电阻为 $20.0\,\Omega$，电感和电容未知．保持源电压有效值不变做稳态扫频，得到电阻的两个半功率点 $905\,\mathrm{rad\,s^{-1}}$ 和 $1105\,\mathrm{rad\,s^{-1}}$．另一次试验接通直流电源，电容电压在终值上方的相邻两个峰相隔约 $6.31\,\mathrm{ms}$，后一个峰值超出终值的量是前一个的约 $0.532$ 倍．采用理想集总元件模型，根据扫频反算 $L$、$C$，核对两组数据能否由同一回路产生，并预测把总串联电阻改为 $40.0\,\Omega$ 后的带宽．

题库编号 `q-001149`．

??? note "分步解答"
    1. 两半功率点相差 $200\,\mathrm{rad\,s^{-1}}$．由 $\Delta\omega=R/L$ 得到 $L=0.100\,\mathrm{H}$．两点的几何平均 $\sqrt{\omega_-\omega_+}$ 给出 $\omega_0\approx1000\,\mathrm{rad\,s^{-1}}$，所以 $C=1/(L\omega_0^2)\approx10.0\,\mu\mathrm{F}$．
    2. 由同一组元件值得到 $\alpha=R/(2L)=100\,\mathrm{s^{-1}}$ 和 $\omega_d=\sqrt{\omega_0^2-\alpha^2}\approx995\,\mathrm{rad\,s^{-1}}$．相邻同向峰相隔 $T_d=2\pi/\omega_d\approx6.31\,\mathrm{ms}$．
    3. 两个同向峰处，振荡因子的相位相同，偏差的比只剩下包络因子 $\mathrm{e}^{-\alpha T_d}\approx0.532$．周期和峰值比都与观测相符．
    4. 把总电阻增至 $40.0\,\Omega$ 后，因为电感保持不变，$\Delta\omega$ 增至 $400\,\mathrm{rad\,s^{-1}}$．谐振角频率 $\omega_0$ 只含 $L$ 和 $C$，所以电流峰仍在同一频率．在同样的电源电压下，电阻加倍使电流峰值减半．

[用同一回路比较暂态和扫频](./resonance-and-power.md#transient-and-sweep)

[本章导读](../ac-circuit.md) · [下一章 麦克斯韦方程组与电磁波](../maxwell.md)
