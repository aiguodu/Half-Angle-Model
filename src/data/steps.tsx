import React from 'react';
import { BookOpen, Scissors, Triangle, Lightbulb, Ruler, CheckCircle2 } from 'lucide-react';

export interface StepData {
  title: string;
  icon: React.ReactNode;
  desc: string;
  detail: string;
  tts: string;
}

export const steps: StepData[] = [
  {
    title: "第一步：题目分析与模型识别",
    icon: <BookOpen className="w-5 h-5" />,
    desc: "在菱形中锁定经典的‘半角模型’",
    detail: "已知菱形 ABCD 边长为 5，顶角 ∠ABC = 2∠EBF。\n这是一种非常典型的“半角模型”。面对这种‘倍角/半角’关系，我们的核心战术是利用对称翻折，将分散的角聚集到一起进行转化。",
    tts: "同学们好！今天我们来攻克菱形里的一个王牌模型——‘半角模型’。题目告诉我们，底角角ABC是角EBF的两倍。听到‘两倍’或者‘一半’，咱们的辅助线灵感就要动起来了：翻折、对称，把这些碎掉的角度拼在一起，就是咱们通关的关键！"
  },
  {
    title: "第二步：构造对称，实现‘翻转’",
    icon: <Scissors className="w-5 h-5" />,
    desc: "作点 A 关于 BE 的对称点 P",
    detail: "在 AD 上截取 EP = AE，连接 BP。\n因为 BE ⊥ AD（已知结论），通过轴对称性质：\n△ABE ≌ △PBE。\n这一步的关键是把边 AB 翻折到了圆内的 BP 位置，且 BP = AB = 5。",
    tts: "咱们先来实操：在边AD上找一点P，让EP等于AE。因为BE垂直于AD，所以三角形ABE和PBE就是关于BE对称的全等三角形。看，咱们成功地把边AB转到了BP的位置，现在BP也等于5啦！这就是对称的魅力。"
  },
  {
    title: "第三步：连锁反应，二次全等",
    icon: <Triangle className="w-5 h-5" />,
    desc: "证明 △PBF ≌ △CBF",
    detail: "利用半角条件 ∠ABC = 2∠EBF 推理：\n∠PBF = ∠EBF - ∠PBE = ∠EBF - ∠ABE = ∠CBF。\n加上 BP = BC = 5，BF 是公共边，\n∴ △PBF ≌ △CBF (SAS)，得出结论：PF = CF。",
    tts: "神奇的连锁反应来了！根据刚才的角度翻折和题目给的半角条件，咱们可以推导出角PBF正好等于角CBF。再加上BP等于BC都等于5，BF又是公共边。瞧，第二对全等三角形——PBF和CBF也诞生了！所以，PF和CF这两条线段也是一样长的。"
  },
  {
    title: "第四步：平行线中的‘隐身’等腰",
    icon: <Lightbulb className="w-5 h-5" />,
    desc: "利用平行线性质推导等腰 △PBG",
    detail: "因为菱形对边 AD ∥ BC，内错角 ∠G = ∠CBF。\n又由全等知 ∠PBF = ∠CBF，所以 ∠PBG = ∠G。\n由此判定：△PBG 是等腰三角形，PG = PB = 5。\n这一步完成了由于位移产生的长度转化。",
    tts: "接下来是解题的转折点。利用菱形对边平行的性质，内错角角G等于角CBF。再结合刚才的全等结论，咱们惊讶地发现：角G竟然等于角PBG！这说明三角形PBG是个藏得很深的等腰三角形，PG长直接等于刚才转过来的PB，也就是5！"
  },
  {
    title: "第五步：勾股定理，数值突破",
    icon: <Ruler className="w-5 h-5" />,
    desc: "利用已知长度 AG 开启计算之旅",
    detail: "已知 AG = 11, PG = 5 ⇒ 算出 AP = 6。\n因为 E 是 A, P 的中点，所以 AE = 3。\n在直角三角形 △BEG 中，EG = 8，BE = 4。\n根据勾股定理：斜边 BG = √(4² + 8²) = 4√5。",
    tts: "万事俱备，开始收网计算！全长AG是11，咱们刚算出PG是5，那剩下的AP就是6。由于对称性，E就是中点，所以AE长是3。在直角三角形BEG里，直角边是4和8，勾股定理一算，底边BG的长就是4倍根号5。最后一块拼图即将拼好！"
  },
  {
    title: "第六步：相似三角形，完美收官",
    icon: <CheckCircle2 className="w-5 h-5" />,
    desc: "相似比确定最终答案 FG",
    detail: "由于 AD ∥ BC，可得 △DFG ∽ △CFB。\n根据相似比：FG / FB = DG / BC = 6 / 5。\n利用分比关系得出 FG = 6/11 × BG。\n最终 FG = 6/11 × 4√5 = 24√5 / 11。",
    tts: "最后登场的是相似三角形。因为平行，三角形DFG和CFB相似，对应边成比例就是6比5。把BG这条总长按照比例一分，FG的长度就出来了：11分之24倍根号5！看，通过翻折构造全等，再到等腰转化，最后相似收尾。这套组合拳，同学们学会了吗？Tina老师为你点赞！"
  }
];
