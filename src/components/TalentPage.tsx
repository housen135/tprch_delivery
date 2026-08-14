/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft,
  GraduationCap,
  MapPin,
  Building,
  Compass,
  Sparkles,
  BookOpen,
  Award,
  ChevronRight
} from 'lucide-react';
import { TALENTS_DATABASE, TalentItem } from '../types';

interface TalentPageProps {
  searchKeyword: string;
  /** 返回企业洞察页 */
  onBack: () => void;
}

export function TalentPage({ searchKeyword, onBack }: TalentPageProps) {
  const [analysisContent, setAnalysisContent] = useState(
    '技术分析：当前经导管人工瓣膜领域广泛采用高分子聚合物（如聚对苯二甲酸乙二醇酯、聚四氟乙烯衍生物及交联聚氨酯）作为瓣叶基材，其核心挑战在于材料需在极小空间约束下承受周期性血流剪切（峰值达10–15 kPa）、瞬时脉动压力（收缩期80–120 mmHg）、反复大变形折叠（应变>300%）及长期水解/氧化微环境的协同作用。现有材料设计仍依赖经验性交联度调控与宏观力学测试（如单轴拉伸、疲劳循环），缺乏对瓣叶在鞘管内压缩—输送中扭转—释放后展形—植入后搏动全过程的多物理场耦合响应建模能力。尤其在颈动脉等迂曲入路场景下，瓣叶经历非均匀褶皱应力分布，局部应力集中区域易诱发微裂纹萌生，而该过程无法被传统ISO 5840加速老化试验所表征。行业普遍采用的戊二醛或紫外交联工艺虽提升初始强度，却加剧材料脆化倾向，导致服役中期出现不可逆的弹性模量漂移与滞后回弹衰减，直接关联临床中观察到的早期瓣周漏与结构性退化现象。攻关难点：根本障碍在于建立跨尺度力学—化学耦合本构模型——需同步解析分子链段级交联网络拓扑演化（受水分子渗透速率、自由基生成密度、pH梯度影响）、微米级纤维缠结区应力传递中断机制，以及毫米级瓣叶褶皱界面处的接触-摩擦-磨损动态反馈。该建模必须嵌入真实血流动力学边界条件（含瞬态涡流、分离流与低壁面剪应力区），而现有计算流体力学（CFD）与有限元结构分析（FEA）耦合框架受限于计算资源，无法实现亚细胞尺度化学降解动力学与宏观瓣叶运动学的双向闭环迭代；更关键的是，尚无实验手段可原位定量表征活体环境下瓣叶材料内部水分子扩散通量与自由基浓度时空分布，致使模型参数严重依赖离体静态浸泡数据，造成寿命预测误差超过±40%。'
  );
  const [talentRecommended, setTalentRecommended] = useState(false);
  const [selectedTalent, setSelectedTalent] = useState<TalentItem | null>(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({});

  const toggleDescription = (key: string) => {
    setExpandedDescriptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 bg-slate-50/30">

      {/* 顶部：返回 */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        返回
      </button>

      {/* Page Title */}
      <div className="text-center">
        <h1 className="text-3xl font-black text-[#0052D9] tracking-tight">
          专家人才智库引荐
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {!selectedTalent ? (
          /* List Page View */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Technology Analysis Panel */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-black text-[#0052D9] leading-snug mb-1.5">{searchKeyword}</h3>
                <span className="text-xs text-slate-400 font-semibold">技术方向检索 · AI深度分析</span>
              </div>
              <textarea
                value={analysisContent}
                onChange={(e) => setAnalysisContent(e.target.value)}
                rows={14}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed font-medium resize-y focus:outline-hidden focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
              />
              <div className="flex items-center justify-start gap-3 pt-1">
                <button onClick={() => setTalentRecommended(true)}
                  className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-sm rounded-xl shadow-xs cursor-pointer transition-colors flex items-center gap-1.5">
                  <span>人才推荐</span>
                </button>
              </div>
            </div>

            {talentRecommended ? (
            <div className="grid grid-cols-1 gap-6">
              {TALENTS_DATABASE.map((talent, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedTalent(talent)}
                  className="bg-white rounded-2xl shadow-xs hover:shadow-md cursor-pointer transition-all duration-200 group overflow-hidden border border-[#E5E7EB] hover:border-[#0052D9]"
                >
                  {/* Blue header bar with name */}
                  <div className="bg-[#0052D9] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-white/20 text-white font-black flex items-center justify-center text-lg border-2 border-white/30 shrink-0">
                        {talent.name.slice(0, 1)}
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white tracking-tight">
                          {talent.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-sm font-semibold">
                            {talent.institution}
                          </span>
                          <span className="text-[10px] text-white/70 font-mono">{talent.title}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-white/80 font-semibold shrink-0 self-start sm:self-center bg-white/15 px-3 py-1.5 rounded-lg">
                      <span>适配指数 {talent.name.length > 3 ? '98' : '95'}%</span>
                    </div>
                  </div>

                  {/* Body content */}
                  <div className="p-6 space-y-4">
                    {/* Research Direction snippets */}
                    <div className="space-y-3">
                      {talent.directions.map((dir, dIdx) => (
                        <div key={dIdx} className="flex gap-3 p-3 bg-slate-50/70 rounded-xl hover:bg-[#F0F5FF]/60 transition-colors">
                          <div className="w-8 h-8 rounded-lg bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-xs font-black">{dIdx + 1}</span>
                          </div>
                          <div className="space-y-1 flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-slate-800">
                              {dir.title}
                            </h4>
                            {(() => {
                              const descKey = `${index}-${dIdx}`;
                              const isExpanded = expandedDescriptions[descKey];
                              const isLong = dir.description.length > 180;
                              return isExpanded ? (
                                <div>
                                  <p className="text-xs text-slate-500 leading-relaxed">
                                    {dir.description}
                                  </p>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleDescription(descKey);
                                    }}
                                    className="text-[10px] text-slate-400 font-semibold hover:underline cursor-pointer mt-0.5"
                                  >
                                    收起
                                  </button>
                                </div>
                              ) : (
                                <div className="relative">
                                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                                    {dir.description}
                                  </p>
                                  {isLong && (
                                    <span className="absolute bottom-0 right-0 text-[10px] text-[#0052D9] font-semibold cursor-pointer pl-8 pr-1 leading-relaxed bg-gradient-to-l from-[#f1f5f9] via-[#f1f5f9] to-transparent" onClick={(e) => {
                                      e.stopPropagation();
                                      toggleDescription(descKey);
                                    }}>
                                      ...更多
                                    </span>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom action bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold">
                        {/* <GraduationCap className="w-3.5 h-3.5" /> */}
                        {/* <span>{talent.degree}</span> */}
                        {/* <span className="mx-1 text-slate-300">|</span> */}
                        {/* <Award className="w-3.5 h-3.5" /> */}
                        {/* <span>{talent.title.split(' / ')[0]}</span> */}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold group-hover:text-[#0052D9] transition-colors">
                        <span>详情</span>
                        <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            ) : (
            <div className="py-12 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500">
                请在上方技术方向检索AI深度分析面板中编辑技术内容，点击人才推荐开启 AI 大模型匹配
              </p>
            </div>
            )}
          </motion.div>
        ) : (
          /* Profile Details View */
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Back anchor */}
            <button
              onClick={() => setSelectedTalent(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 p-2 rounded-lg cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回专家配对列表</span>
            </button>

            {/* Profile Grid card */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden p-6 space-y-6">
              
              {/* Header profile */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-b border-slate-100 pb-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#0052D9] text-white font-black flex items-center justify-center text-2xl shadow-xs shrink-0">
                    {selectedTalent.name.slice(0, 1)}
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <h3 className="text-xl font-black text-slate-900">{selectedTalent.name}</h3>
                      <div className="flex flex-wrap justify-center gap-1">
                        <span className="bg-[#F0F5FF] text-[#0052D9] text-[10px] font-bold px-2 py-0.5 rounded-sm">领域智库带头人</span>
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-sm">尖兵领雁入主专家</span>
                      </div>
                    </div>
                    {/* Basic info table list */}
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 font-semibold font-mono">
                      <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4 text-slate-400" /> 最高学位: {selectedTalent.degree}</span>
                      <span className="flex items-center gap-1"><Award className="w-4 h-4 text-slate-400" /> 职称: {selectedTalent.title.split(' / ')[0]}</span>
                      <span className="flex items-center gap-1"><Building className="w-4 h-4 text-slate-400" /> 机构: {selectedTalent.institution}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-400 font-semibold bg-slate-50 p-2 rounded-lg">
                  <span>AI核定适配指数: 98%</span>
                </div>
              </div>

              {/* Biography Section */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">专家简介及学术任职</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold pl-2 border-l-2 border-[#0052D9]">
                  {selectedTalent.biography}
                </p>
              </div>

              {/* Key research direction details */}
              <div className="space-y-3.5 pt-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-50 pb-2">
                  <Compass className="w-5 h-5 text-[#0052D9]" />
                  <span>核心研究及成果转移方向</span>
                </h4>
                
                <div className="grid grid-cols-1 gap-4">
                  {selectedTalent.directions.map((dir, i) => (
                    <div key={i} className="p-4 bg-slate-55/35 rounded-xl border border-slate-100 text-xs text-slate-655 space-y-1.5">
                      <p className="font-bold text-slate-900 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-[#0052D9] rounded-full" />
                        <span>{dir.title}</span>
                      </p>
                      <p className="leading-relaxed font-semibold">{dir.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active list of key scientific research works */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-50 pb-2">
                  <BookOpen className="w-5 h-5 text-[#0052D9]" />
                  <span>国家或省级核心科研工程课题</span>
                </h4>

                <div className="space-y-3">
                  {selectedTalent.researchProjects.map((project, i) => (
                    <div key={i} className="p-4.5 bg-blue-50/15 border border-blue-100/40 rounded-xl text-left text-xs space-y-2">
                      <p className="font-black text-slate-950 leading-snug">{project.title}</p>
                      <p className="text-slate-500 leading-relaxed font-semibold pl-2 border-l border-slate-200">{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
