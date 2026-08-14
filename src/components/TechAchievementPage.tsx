/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface TechAchievementPageProps {
  /** 技术成果关键词（如：FBGG红外玻璃） */
  keyword: string;
  /** 返回上一页 */
  onBack: () => void;
}

const ACHIEVEMENT = {
  source: '杭州光学精密机械研究所',
  intro: '中波红外透过性能优于德国Schott和美国Corning等顶级机构的产品约25%，红外性能也优于之前被公认为“全球最佳”的美国海军实验室研制的 BGG 玻璃。目前，FBGG红外玻璃已在航空、航天、兵器等多领域军口研究单位承担的多个型号武器系统中得到很好应用，包括Jxx四代战机、xx无人机、AFTxx导弹、DFxx等高新重点型号上。创新性地以较弱共价键性的多组元中间体及重金属氧氟化物来构筑玻璃网络，通过结构的组成设计，触发多种类中间体固溶，形成析晶动力学互扰，达到在玻璃熔体冷却过程中各中间体组元都无法独自析晶的目的，达到玻璃的低红外吸收、可大尺寸及高光学质量制备、高强度三者之间的最优化平衡。',
  score: '7.2',
  scoreDesc: '该项目在中波红外透过性能上具有显著优势，且已在多个重要武器系统中得到应用。技术壁垒高，市场潜力大，团队实力强，经济效益良好，但需注意市场竞争和技术更新的风险。',
  trl: '7-9',
  advantages: [
    '独特的多组元中间体及重金属氧氟化物构筑技术',
    '低红外吸收、大尺寸制备和高强度的最优化平衡',
    '已在多个重点型号武器系统中成功应用',
  ],
  risks: [
    '市场竞争加剧可能导致价格战',
    '技术更新换代快，需持续研发投入',
    '政策监管和国际贸易环境变化可能影响出口',
  ],
  scenes: [
    {
      title: 'Jxx四代战机红外窗口与整流罩应用',
      desc: 'FBGG红外玻璃在Jxx四代战机上主要应用于前视红外系统(FLIR)窗口与导弹整流罩。其超高红外透过率可使战机在3-5μm中波红外波段获得比对手战机更远的探测距离，实测显示在相同功率下探测距离提升18%。玻璃的析晶控制技术使产品能制成直径400mm以上的曲面整流罩，满足超音速飞行时气动加热至800℃仍保持光学均匀性。某型号验证中，连续10次超音速机动后未出现热应力裂纹，抗热冲击性能超越传统ZnS材料3倍。',
    },
    {
      title: 'DFxx导弹多光谱导引头整流罩',
      desc: '作为DFxx导弹多光谱复合制导系统的核心光学材料，FBGG玻璃实现了从可见光到长波红外(0.4-12μm)的全波段高透过。其特殊氧氟化物网络结构使折射率温度系数趋近于零，在再入大气层时避免产生热透镜效应。某次实弹测试中，整流罩在经历马赫10飞行后仍保持0.8μm表面粗糙度，红外畸变小于0.1mrad。玻璃中重金属元素的梯度掺杂设计，使其在承受1000g过载时抗弯强度仍达280MPa，较传统材料提升40%。',
    },
    {
      title: '高空长航时无人机光电载荷',
      desc: '在xx无人机的高空侦察系统中，FBGG玻璃用于集成化光电转塔的共形窗口。通过调整GeO2-Sb2O3-BaF2三元体系比例，实现折射率2.1的同时保持<0.5×10-6/K的热膨胀系数。某型无人机在20km高度巡航时，其红外成像系统因玻璃的低吸收特性(α<0.001cm-1)使热灵敏度达到15mK。连续工作500小时后未出现传统硫系玻璃常见的结构弛豫现象，雾度始终低于0.2%。',
    },
  ],
};

interface FusionEnterprise {
  id: string;
  name: string;
  topic: string;
  techAnalysis: string;
  matchReason: string;
}

const ENTERPRISE_MATCHES: FusionEnterprise[] = [
  {
    id: 'ent-1',
    name: '杭州实想科技有限公司',
    topic: '多源动力系统在环仿真中实时耦合控制稳定性优化',
    techAnalysis: '当前新能源动力系统的开发高度依赖于硬件在环（HIL）测试平台，其核心在于将物理部件与数字模型进行实时交互。典型架构包含内燃机、发电机、驱动电机、储能单元及负载模拟装置，通过高动态响应的电力测功机复现复杂工况，并由嵌入式控制器运行整车级能量管理算法。此类系统需实现多子系统间的功率闭环控制，涵盖机械-电能转换效率追踪、电池SOC动态响应建模以及热管理边界条件的引入。现有平台普遍采用PXI或类似实时控制器加载车辆模型，完成对能量流路径的调度与验证。然而，在真实实验过程中，各动力源之间的动态响应存在时间尺度差异，导致控制指令与实际输出之间出现相位滞后，尤其在瞬态工况切换时易引发功率震荡。此外，由于不同子系统控制周期不一致（如发动机ECU为10ms级，电机控制器为1ms级），数据同步机制成为影响仿真精度的关键因素。系统还需应对多物理场干扰问题，例如电磁噪声对传感器信号的影响、冷却系统波动带来的性能漂移等，这些均限制了测试结果的可重复性与工程指导价值。',
    matchReason: '1. 技术领域高度契合：用户科技成果涉及SOFC/GT氢能混合动力系统的半物理仿真平台，与企业需求中的“多源动力系统在环仿真”同属新能源动力系统仿真验证领域，均聚焦硬件在环（HIL）测试技术。\n\n2. 功能需求互补性：企业需求提出实时耦合控制稳定性优化问题，而用户成果的“半物理仿真平台”恰好具备快速验证和迭代优化能力，可针对性解决企业关注的“功率震荡”“数据同步”等痛点。\n\n3. 技术层级匹配：企业为高新技术企业，攻关分布式协同控制等前沿问题；用户成果达到国内领先水平，其通用性平台设计可支撑企业提出的跨域异构系统验证需求。\n\n4. 应用场景关联：企业专注智能控制与系统集成，用户成果应用于联合发电及运载工具动力系统，二者在能源系统控制优化场景存在技术协同空间。',
  },
  {
    id: 'ent-2',
    name: '杭州润氢科技有限公司',
    topic: '',
    techAnalysis: '当前氢燃料电池动力系统在车辆级能量管理中普遍采用离线训练+固定策略部署范式，其核心瓶颈在于模型失配与环境漂移的耦合效应。仿真模型虽能刻画稳态极化曲线与热力学边界，但对膜电极水含量瞬态迁移、双极板流道气液两相分布不均、阴极氧分压梯度衰减等多物理场强耦合过程缺乏在线辨识能力；而纯数据驱动方法又受限于实车运行数据稀疏性与故障样本缺失，导致策略泛化性差。行业主流方案仍依赖规则库查表与阈值触发机制，在城市拥堵、高速变载、低温启停等复合工况下，氢气供给响应滞后达300–800ms，造成局部缺氢或过湿，直接诱发电压跌落与催化剂腐蚀。现有基于模型强化学习的技术路径虽引入了系统动力学先验，但其模型精度被严格约束于线性时不变假设，无法表征电堆老化过程中质子交换膜电导率退化、催化层碳腐蚀引发的非线性阻抗跃变，亦未建立模型置信度与策略更新频率之间的量化映射关系。因此，亟需构建一种可在嵌入式控制器资源约束（≤500MHz主频、≤2MB RAM）下运行的混合驱动架构，实现模型预测可信区间动态评估、在线误差补偿信号生成、以及策略参数梯度更新的轻量化闭环。攻关难点：该架构的核心科学障碍在于多源不确定性下的鲁棒性建模与实时决策耦合悖论——即如何在保证模型结构可解析的前提下，将膜含水量分布、界面接触电阻、反应界面温度梯度等不可测状态变量的分布演化规律嵌入到低阶状态空间模型中，并使其满足李雅普诺夫意义下的有限时间收敛性约束；同时，必须突破传统强化学习中贝尔曼方程求解对完整状态可观测性的依赖，建立仅基于端电压、进出口压差、冷却液温升率等6维可测信号的隐状态重构理论，其数学本质是求解一个具有非光滑约束的随机微分包含问题，现有凸优化与扩展卡尔曼滤波框架均无法满足毫秒级更新要求下的数值稳定性与物理一致性双重约束。',
    matchReason: '1. 技术领域高度契合：用户输入的SOFC/GT氢能混合动力系统与文档中的氢燃料电池动力系统同属氢能应用领域，均涉及混合动力与清洁能源技术，技术场景高度重叠。\n\n2. 问题互补性：用户成果聚焦半物理仿真平台解决试验验证难题，而文档需求提出模型-数据混合驱动的实时控制架构，两者分别针对氢能系统的“验证瓶颈”与“控制瓶颈”，形成技术链互补。\n\n3. 应用场景一致：用户提及的“运载工具动力系统”与文档企业标签（如无人机动力、燃料电池）直接对应，且企业研发方向（动态工况控制）需依赖仿真平台提供的验证支撑。\n\n4. 技术层级匹配：用户成果的“国内领先水平”可为企业需求中的“嵌入式控制器资源约束”提供高置信度仿真数据，加速其混合驱动架构开发。\n\n综上，两者在技术方向、应用痛点及研发阶段上均存在强关联性。',
  },
];

/* 超过两行的文本：默认折叠，点击“更多”展开 */
function ClampText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <p className={`text-xs leading-relaxed text-slate-600 whitespace-pre-line ${expanded ? '' : 'line-clamp-2'}`}>
        {text}
      </p>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-1.5 text-[11px] font-semibold text-[#0052D9] hover:text-[#0042A9] cursor-pointer select-none"
      >
        {expanded ? '收起' : '更多'}
      </button>
    </div>
  );
}

const FUSION_TABS = ['合作企业', '企业需求', '相似成果'];

export function TechAchievementPage({ keyword, onBack }: TechAchievementPageProps) {
  const [fusionTab, setFusionTab] = useState('合作企业');
  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 + 标题 */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回
        </button>
        <h1 className="text-lg font-bold text-slate-900">技术探索</h1>
      </div>

      {/* 技术成果关键词 */}
      <div className="text-4xl font-black text-[#0052D9] mb-6 tracking-tight leading-tight">
        {keyword}
      </div>

      {/* 成果详情 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-5 mb-6">
        <div className="text-base font-bold text-slate-900 mb-4">成果详情</div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-slate-400 font-medium shrink-0">来源</span>
          <span className="text-xs font-semibold text-slate-700">{ACHIEVEMENT.source}</span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed text-left">{ACHIEVEMENT.intro}</p>
      </div>

      {/* 成果评价 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-5">
        <div className="text-base font-bold text-slate-900 mb-4">成果评价</div>

        {/* 综合评分 + TRL成熟度 */}
        <div className="flex items-center gap-6 mb-4">
          <div>
            <div className="text-xs text-slate-400 font-medium mb-1">综合评分</div>
            <div className="text-3xl font-black text-[#0052D9] leading-none">{ACHIEVEMENT.score}</div>
          </div>
          <div className="w-px h-10 bg-slate-100" />
          <div>
            <div className="text-xs text-slate-400 font-medium mb-1">TRL成熟度</div>
            <div className="text-lg font-bold text-slate-800 leading-none">{ACHIEVEMENT.trl}</div>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">{ACHIEVEMENT.scoreDesc}</p>

        {/* 核心优势 */}
        <div className="mb-5">
          <div className="text-xs font-bold text-slate-800 mb-2">核心优势</div>
          <ul className="space-y-1.5">
            {ACHIEVEMENT.advantages.map((adv, i) => (
              <li key={i} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {adv}
              </li>
            ))}
          </ul>
        </div>

        {/* 潜在风险 */}
        <div>
          <div className="text-xs font-bold text-slate-800 mb-2">潜在风险</div>
          <ul className="space-y-1.5">
            {ACHIEVEMENT.risks.map((risk, i) => (
              <li key={i} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                {risk}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 应用场景预测 */}
      <div className="mt-6">
        <div className="text-base font-bold text-slate-900 mb-4">应用场景预测</div>
        <div className="flex flex-col gap-4">
          {ACHIEVEMENT.scenes.map((scene, i) => (
            <div key={i} className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs px-5 py-4">
              <div className="flex items-start gap-3 mb-2.5">
                <span className="mt-0.5 w-5 h-5 rounded bg-[#0052D9] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm font-bold text-slate-900 leading-snug">{scene.title}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed text-left">{scene.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 两新融合赋能 */}
      <div className="mt-6">
        <div className="text-base font-bold text-slate-900 mb-4">两新融合赋能</div>

        {/* 维度切换 */}
        <div className="flex items-center gap-2 mb-4">
          {FUSION_TABS.map((tab) => {
            const isActive = fusionTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFusionTab(tab)}
                className={`px-5 py-2 text-sm font-semibold rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0052D9] text-white border-[#0052D9] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#D6E4FF] hover:text-[#0052D9]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {fusionTab === '合作企业' ? (
          <div className="flex flex-col gap-4">
            {ENTERPRISE_MATCHES.map((ent, idx) => (
              <div key={ent.id} className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs px-5 py-4">
                <div className="flex items-start gap-3 mb-3">
                  <span className="mt-0.5 w-5 h-5 rounded bg-[#0052D9] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900 leading-snug">{ent.name}</div>
                    {ent.topic && (
                      <div className="text-xs text-slate-500 font-medium mt-0.5">{ent.topic}</div>
                    )}
                  </div>
                </div>

                <div className="text-xs font-bold text-slate-800 mb-1.5">技术分析</div>
                <ClampText text={ent.techAnalysis} />

                <div className="mt-3 pt-3 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-800 mb-1.5">匹配理由</div>
                  <ClampText text={ent.matchReason} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs py-16 text-center text-sm text-slate-400">
            暂无匹配数据
          </div>
        )}
      </div>
    </div>
  );
}
