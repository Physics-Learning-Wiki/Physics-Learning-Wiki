---
title: 感生电场与固定回路
page_id: electromagnetism.induction.chapter-8.induced-electric-field
status: draft
author: Physics Learning Wiki Team
description: 由固定回路的电场环流写出法拉第定律，并利用轴对称性求局限在圆柱区域内的时变磁场所产生的电场．
prerequisites:
  - electric-field
  - derivative
learning_objectives:
  - id: electromagnetism.induction.cylindrical-induced-field
    title: 由电场环流求时变磁场区域内外的切向电场
    anchor: cylindrical-induced-field
---

## 固定回路的电场环流

沿一条固定的闭合曲线 $C$ 选定正向，令 $\mathrm d\boldsymbol\ell$ 沿该正向．如果曲线上有一根静止细导线，电荷相对于导线的漂移速度沿导线切线，磁力就垂直于局部切线，沿导线驱动电荷的是[电场](concept:electric-field)．因此，固定回路的电动势等于电场的环流．

$$
\mathcal E_{\mathrm{感}}
=\oint_C\boldsymbol E\cdot\mathrm d\boldsymbol\ell
=-\dfrac{\mathrm d}{\mathrm dt}\int_S\boldsymbol B\cdot\mathrm d\boldsymbol S
=-\int_S\dfrac{\partial\boldsymbol B}{\partial t}\cdot\mathrm d\boldsymbol S .
$$

最后一步选用固定曲面 $S$，所以只对空间各固定点的磁场求变化率．这一关系也适用于空间中的假想回路．时变磁场存在时，电场的闭合曲线积分可以非零，电场就不能在整个相关区域内写成单值静电势的负梯度．这类电场通常称为**感生电场**，它给固定回路提供的电动势称为**感生电动势**．[^induced]

对光滑的场，可用 [Stokes 定理](../../math/vector-analysis/integral-theorems.md)把左端的环流写成 $\int_S(\boldsymbol\nabla\times\boldsymbol E)\cdot\mathrm d\boldsymbol S$．两个曲面积分对任意足够小的固定曲面都相等，因此各点的法向被积量相等．取不同法向就得到法拉第定律的局域形式．

$$
\boldsymbol\nabla\times\boldsymbol E
=-\dfrac{\partial\boldsymbol B}{\partial t}.
$$

<span id="cylindrical-induced-field"></span>

## 圆柱形区域内外的感生电场

考虑长螺线管中段的理想模型．设管中电流变化足够缓慢，可近似用同一时刻的电流求各点的磁场．在半径 $a$ 的圆柱区内，磁场为空间均匀的 $B(t)\hat{\boldsymbol z}$，管外磁场近似为零．选中段一个垂直于轴的截面，使 $\hat{\boldsymbol z}$ 指向读者，逆时针就是回路正向．用 $r$ 表示离轴的距离，并取半径为 $r$ 的同心圆作为积分路径．

![虚线圆内有沿正 z 方向的磁场，点号表示指向读者．较大的实线圆为半径 r 的积分路径，磁场增强时的感生电场箭头沿该圆顺时针](./images/induced-field.svg)

圆柱对称性让感生电场的切向分量 $E_\phi$ 在同一个圆上处处相同．圆周长度为 $2\pi r$，所以环流是 $2\pi r E_\phi$．把圆周围成的圆盘用作积分曲面时，只有圆盘与磁场区域重叠的部分贡献磁通量，其面积是 $\pi\min(r^2,a^2)$．因此得到

$$
2\pi r E_\phi(r)=-\pi\min(r^2,a^2)\dfrac{\mathrm dB}{\mathrm dt},
\qquad
E_\phi(r)=
\begin{cases}
-\dfrac{r}{2}\dfrac{\mathrm dB}{\mathrm dt}, & 0\le r\le a,\\[6pt]
-\dfrac{a^2}{2r}\dfrac{\mathrm dB}{\mathrm dt}, & r\ge a .
\end{cases}
$$

轴上取极限 $E_\phi(0)=0$，管内外结果在 $r=a$ 处都等于 $-a(\mathrm dB/\mathrm dt)/2$．如果 $\mathrm dB/\mathrm dt>0$，负号给出的方向是顺时针．管外的磁场在这个模型中为零，但包围整个截面的圆仍有电场环流，因为该圆所围面积内的磁通量在变化．管外任意两个同心圆的环流也相等，所以它们之间的环带不会给环流增加新的贡献．[^induced]

例如，令 $a=4.0\,\mathrm{cm}$，$\mathrm dB/\mathrm dt=+3.0\,\mathrm{T/s}$，在 $r=8.0\,\mathrm{cm}$ 处可得 $E_\phi=-0.030\,\mathrm{V/m}$．若把一个固定圆环放在该处，它受到约 $-0.015\,\mathrm V$ 的感应电动势，因为圆周约 $0.50\,\mathrm m$．这与直接计算 $\mathcal E=-\pi a^2\,\mathrm dB/\mathrm dt$ 相同．

## 接续阅读

[磁通量与电磁感应定律](./faraday-law.md)给出回路正向与法向的选法．在[动生电动势与滑动杆](./motional-emf.md)中，回路的边界开始移动，磁通量的变化会多出一项．

## 参考资料与注释

[^induced]: OpenStax, *University Physics Volume 2*, [§13.4 Induced Electric Fields](https://openstax.org/books/university-physics-volume-2/pages/13-4-induced-electric-fields)．另见 MIT OpenCourseWare, 8.02, [第 10 章 §10.3 Induced Electric Fields](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/ce1720fd4b21def8c2189ff4779f27f7_cha10faraday_law.pdf#page=10) 的圆柱内外求解．
