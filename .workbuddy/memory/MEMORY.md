# 重型工业泵独立站 - 项目记忆

## 项目定位
- 渣浆泵/砂砾泵B2B外贸站，对标Warman海外品牌
- 目标客户: 海外工程采购经理、矿山厂长
- 核心转化: RFQ询盘，不做电商

## 技术栈
- **当前**: Next.js 16.2.9 (Turbopack) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui
- 原型: 纯HTML+CSS+JS (index.html, 3632行, 含v2动态组件)
- 动画库: gsap, framer-motion
- 3D: three.js / @react-three/fiber / @react-three/drei (已安装)
- 图标: lucide-react

## 设计系统
- 品牌色: #e85c1a (工业橙 accent)、#1a8fe8 (蓝色 secondary)
- 背景: #080c10 (深黑工业)
- 字体: Geist + Geist Mono
- 圆角: 6px (radius), 12px (radius-lg)

## Silo结构
- Silo A (/solutions): 应用场景词 - 矿山/洗煤/清淤
- Silo B (/pumps): 对标型号词 - Warman AH, HH, G系列
- Silo C (/parts): 零件代码词 - F6147A05, E4032R等

## 核心组件
- 粒子canvas背景 + MagnetLines装饰
- 性能曲线canvas图表 (H-Q曲线)
- SpotlightCard零件卡
- 全局悬浮RFQ按钮 + WhatsApp
- Modal RFQ表单
