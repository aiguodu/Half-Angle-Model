import React from 'react';
import { BookOpen, Scissors, Triangle, Lightbulb, Ruler, CheckCircle2 } from 'lucide-react';

export interface StepData {
  id: number;
  title: string;
  icon: React.ReactNode;
  desc: string;
  detail: string;
  tts: string;
}

export const steps: StepData[] = [
  {
    id: 0,
    title: "第一步：题目分析与模型识别",
    icon: <BookOpen className="w-5 h-5" />,
    desc: "识别菱形中的半角模型",
    detail: "已知菱形 ABCD 边长为 5，且 ∠ABC = 2∠EBF。\n这是一种经典的“半角模型”，通常通过构造对称图形来转化条件。",
    tts: "同学们好，今天我们来看这道经典的菱形半角模型题。题目已知菱形边长为5，且角ABC等于2倍的角EBF。遇到这种半角条件，我们通常会想到构造对称图形来解决。"
  },
  {
    id: 1,
    title: "第二步：构造对称图形",
    icon: <Scissors className="w-5 h-5" />,
    desc: "作点 A 关于 BE 的对称点 P",
    detail: "在 AD 上截取 EP = AE，连接 BP。\n因为 BE ⊥ AD，所以 △ABE ≌ △PBE (SAS)。\n得出：BP = AB = 5，∠ABE = ∠PBE。",
    tts: "我们在边AD上截取EP等于AE，连接BP。因为BE垂直于AD，所以三角形ABE和三角形PBE全等。这样我们就把角ABE翻折了过来，得到BP等于5。"
  },
  {
    id: 2,
    title: "第三步：证明第二对全等",
    icon: <Triangle className="w-5 h-5" />,
    desc: "证明 △PBF ≌ △CBF",
    detail: "由半角条件 ∠ABC = 2∠EBF 推导：\n∠PBF = ∠EBF - ∠PBE = ∠EBF - ∠ABE = ∠CBF。\n又 BP = BC = 5，BF 公共，\n∴ △PBF ≌ △CBF (SAS)，得出 PF = CF。",
    tts: "根据刚才的全等，我们利用半角条件可以推导出角PBF等于角CBF。又因为BP等于BC等于5，BF是公共边，所以三角形PBF和三角形CBF也全等，从而得到PF等于CF。"
  },
  {
    id: 3,
    title: "第四步：发现隐藏的等腰三角形",
    icon: <Lightbulb className="w-5 h-5" />,
    desc: "利用平行线推导等腰 △PBG",
    detail: "因为 AD ∥ BC，内错角 ∠G = ∠CBF。\n又 ∠PBF = ∠CBF，所以 ∠PBG = ∠G。\n∴ △PBG 是等腰三角形，PG = PB = 5。",
    tts: "接下来是解题的关键。因为AD平行于BC，内错角相等，所以角G等于角CBF。替换一下，角G就等于角PBG。这就意味着三角形PBG是一个等腰三角形，PG等于PB等于5。"
  },
  {
    id: 4,
    title: "第五步：计算线段长度",
    icon: <Ruler className="w-5 h-5" />,
    desc: "利用勾股定理求 BG",
    detail: "已知 AG = 11, PG = 5 ⇒ AP = 6。\n因为 BE 垂直平分 AP，所以 AE = 3。\n在 Rt△BEG 中，EG = 11 - 3 = 8，BE = 4。\n根据勾股定理：BG = √(4² + 8²) = 4√5。",
    tts: "既然PG等于5，而总长AG是11，那么AP就是6。由于E是中点，AE就是3。在直角三角形BEG中，EG是8，BE是4，利用勾股定理，我们可以轻松算出BG等于4倍根号5。"
  },
  {
    id: 5,
    title: "第六步：相似三角形求解",
    icon: <CheckCircle2 className="w-5 h-5" />,
    desc: "利用相似求最终答案 FG",
    detail: "因为 AD ∥ BC，所以 △DFG ∽ △CFB。\n对应边成比例：FG / FB = DG / BC = 6 / 5。\n即 FG = (6/11) × BG。\n最终 FG = (6/11) × 4√5 = 24√5 / 11。",
    tts: "最后，利用平行线带来的相似三角形DFG和CFB，对应边成比例。FG比上FB等于6比5。所以FG等于11分之6的BG，最终答案就是11分之24倍根号5。你学会了吗？"
  }
];
