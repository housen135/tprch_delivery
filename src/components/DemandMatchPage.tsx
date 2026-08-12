/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

interface DemandAchievement {
  id: string;
  title: string;
  institution: string;
  description: string;
  matchReason: string;
}

const DEFAULT_DEMAND_DESC = '1．精制洗涤工艺；2．高速离心固液分离技术。';

const ACHIEVEMENT_MATCHES: DemandAchievement[] = [
  {
    id: 'ach-1',
    title: '高稳定性液体分散染料',
    institution: '东华大学',
    description: '针对涤纶纤维/织物染色领域对低排放、免还原清洗的需求，本课题组展开了分散染料用高效分散剂的研究，开发了分散剂合成及复配技术，掌握了高稳定性液体分散染料制备技术，在涤纶及其混纺纱线、织物的免还原清洗染色领域具有广阔的应用前景。',
    matchReason: '虽然用户需求聚焦于四氯苯酐的水洗工艺和固液分离技术，而文档内容主要涉及液体分散染料的稳定性技术，但两者在核心工艺和技术原理上存在潜在关联性：\n\n1. 工艺共性：用户需求的“精制洗涤工艺”与文档中的“免还原清洗染色技术”均涉及高效分离和纯化过程，技术逻辑相似（如分散剂应用可类比水洗工艺中的助剂优化）。\n\n2. 技术交叉：文档提到的“分散剂合成及复配技术”可能为用户提供固液分离或洗涤工艺的化学助剂研发参考，尤其在提高收率方面存在技术迁移可能性。\n\n3. 行业相关性：两者均属化工领域的高效分离技术，文档成果虽针对染料，但其方法论（如稳定性控制）可能对四氯苯酐工艺的优化有启发价值。\n\n综上，基于工艺优化和技术原理的潜在关联，匹配此文档作为间接参考方案。',
  },
  {
    id: 'ach-2',
    title: '可降解高分子吸附剂的制备及其在水资源保护中的应用',
    institution: '江南大学',
    description: '针对目前污水处理中的设备复杂、成本高及二次污染等技术瓶颈问题，本项目研发了可降解高分子絮凝剂，并与超声方法联合使用，对污水进行处理，解决了目前污水处理的二次污染和高成本问题，产生了较好的社会效益。实现了水资源的修复与循环利用、天然资源的开发与应用以及廉价高效进行污水处理等科技创新和技术进步。获授权发明专利8件，申请PCT发明专利1件；第三方检测结果；发表论文20余篇。进行了合成中试和推广试用。成果的技术指标、创新性与先进性以天然产物海藻酸钠为基体，得到新型的改性海藻酸钠絮凝剂；在改性海藻酸钠分子中引入磁性纳米粒子基团，合成了具有磁响应性的纳米絮凝剂；对水中的重金属离子和有机杂质进行了吸附和絮凝作用研究。将絮凝技术与物理超声方法联合使用，将声空化效应运用到大容量废水处理中，设计并制备了新型动力式与压电式两种换能装置，用超声一臭氧-紫外联用技术对工业废水中的有机污染物进行去污处理，取得很好的效果。产品的吸附容量大、脱除率高、速度快，后处理容易，无二次污染，环境友好。对于含有重金属离子 Pb²⁺、Cu²⁺、Hg²⁺、Cd²⁺、Fe³⁺、Ni²⁺ 的工业污水进行吸附实验，结果表明：对于重金属离子去除率大于95%，选择性吸附性能，Pb(II) > Cu(II) > Hg(II) > Cd(II) > Fe(III) > Ni(II) > Cr(VI)。技术的成熟度(实验室、小试、中试、形成产品、示范、产业化)完成了絮凝剂产品的研制，成功制备了一系列改性和磁性海藻酸钠絮凝剂，应用到化工污染废水和生活废水的净化处理，技术成熟；结合超声波技术，研制了超声波果蔬净化器，可降解残留农药等有机物，用于民用果蔬的清洗，是一种高效、安全、无毒害的水处理过程。应用情况(实际应用、技术转让、规模化生产)在多家化工企业进行污水处理试用，效果良好；研制了超声果蔬净化器，用于生活用水处理，已经商品化。',
    matchReason: '匹配理由如下：\n\n1. 技术相关性：用户需求涉及高收率四氯苯酐的水洗工艺研发，重点包括精制洗涤和固液分离技术。匹配的科技成果聚焦于污水处理技术，研发了可降解高分子絮凝剂，结合超声方法实现高效固液分离和污染物脱除，与用户需求的工艺优化目标（如提高收率、减少污染）高度相关。\n\n2. 工艺创新性：文档中的磁性纳米絮凝剂和超声联用技术可提升分离效率，与用户提到的“高速离心固液分离技术”具有互补性，均为高效分离方案。\n\n3. 环保与实用性：成果强调无二次污染、高脱除率（如重金属去除率>95%），符合用户对绿色工艺的潜在需求。\n\n4. 成熟度验证：技术已通过中试并实际应用，验证了可行性，可为用户工艺研发提供参考。\n\n综上，该成果在分离技术、环保性及成熟度上均能部分满足用户需求，匹配合理。',
  },
];

const MATCH_TABS = ['成果匹配', '人才匹配', '机构匹配', '企业匹配'];

interface DemandMatchPageProps {
  /** 需求关键词（如：高收率四氯苯酐水洗工艺研发） */
  keyword: string;
  /** 返回上一页 */
  onBack: () => void;
}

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

export function DemandMatchPage({ keyword, onBack }: DemandMatchPageProps) {
  const [demandDesc, setDemandDesc] = useState(DEFAULT_DEMAND_DESC);
  const [matchStarted, setMatchStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('成果匹配');

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setMatchStarted(true);
  };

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
        <h1 className="text-lg font-bold text-slate-900">需求分析</h1>
      </div>

      {/* 需求关键词 */}
      <div className="text-2xl font-bold text-[#0052D9] mb-5 tracking-tight">
        {keyword}
      </div>

      {/* 需求描述输入框 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-4 mb-8">
        <div className="text-xs font-bold text-slate-800 mb-2">需求描述</div>
        <textarea
          value={demandDesc}
          onChange={(e) => setDemandDesc(e.target.value)}
          rows={2}
          className="w-full resize-none text-sm text-slate-700 placeholder:text-slate-400 bg-transparent focus:outline-hidden focus:ring-1 focus:ring-[#0052D9]/40 rounded-md leading-relaxed"
          placeholder="请补充您的需求描述，然后点击下方需求匹配相应按钮进行匹配"
        />
      </div>

      {/* 需求匹配标题 */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-base font-bold text-slate-900">需求匹配</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      {/* 匹配维度切换 */}
      <div className="flex items-center gap-2 mb-5">
        {MATCH_TABS.map((tab) => {
          const isActive = activeTab === tab && matchStarted;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabClick(tab)}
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

      {/* 匹配结果 */}
      {!matchStarted ? (
        <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs py-16 text-center text-sm text-slate-400">
          点击上方匹配维度，开始智能匹配
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-bold text-slate-800">成果匹配</span>
            <span className="text-xs text-slate-400 font-medium">
              为您匹配到 {ACHIEVEMENT_MATCHES.length} 项相关成果
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {ACHIEVEMENT_MATCHES.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.05 * idx }}
                className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs px-5 py-4"
              >
                {/* 成果标题 + 机构 */}
                <div className="flex items-start gap-3 mb-3">
                  <span className="mt-0.5 w-5 h-5 rounded bg-[#0052D9] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900 leading-snug">{ach.title}</div>
                    <div className="text-xs text-slate-400 font-medium mt-0.5">{ach.institution}</div>
                  </div>
                </div>

                {/* 成果内容 */}
                <ClampText text={ach.description} />

                {/* 匹配理由 */}
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-800 mb-1.5">匹配理由</div>
                  <ClampText text={ach.matchReason} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
