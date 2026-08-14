/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  SearchCode,
  Database,
  Sparkles,
  ShieldCheck,
  ArrowLeft,
  ArrowUpRight
} from 'lucide-react';
import { 
  DEFAULT_ENTERPRISE, 
  TECH_MATCH_DATABASE,
  TechnologyMatch 
} from '../types';

interface TechnologyPageProps {
  searchKeyword: string;
  /** 返回企业洞察页 */
  onBack: () => void;
}

export function TechnologyPage({ searchKeyword, onBack }: TechnologyPageProps) {
  const e = DEFAULT_ENTERPRISE;

  // States of matching flow
  const [analysisContent, setAnalysisContent] = useState(
    '技术分析：当前经导管人工瓣膜领域广泛采用高分子聚合物（如聚对苯二甲酸乙二醇酯、聚四氟乙烯衍生物及交联聚氨酯）作为瓣叶基材，其核心挑战在于材料需在极小空间约束下承受周期性血流剪切（峰值达10–15 kPa）、瞬时脉动压力（收缩期80–120 mmHg）、反复大变形折叠（应变>300%）及长期水解/氧化微环境的协同作用。现有材料设计仍依赖经验性交联度调控与宏观力学测试（如单轴拉伸、疲劳循环），缺乏对瓣叶在鞘管内压缩—输送中扭转—释放后展形—植入后搏动全过程的多物理场耦合响应建模能力。尤其在颈动脉等迂曲入路场景下，瓣叶经历非均匀褶皱应力分布，局部应力集中区域易诱发微裂纹萌生，而该过程无法被传统ISO 5840加速老化试验所表征。行业普遍采用的戊二醛或紫外交联工艺虽提升初始强度，却加剧材料脆化倾向，导致服役中期出现不可逆的弹性模量漂移与滞后回弹衰减，直接关联临床中观察到的早期瓣周漏与结构性退化现象。攻关难点：根本障碍在于建立跨尺度力学—化学耦合本构模型——需同步解析分子链段级交联网络拓扑演化（受水分子渗透速率、自由基生成密度、pH梯度影响）、微米级纤维缠结区应力传递中断机制，以及毫米级瓣叶褶皱界面处的接触-摩擦-磨损动态反馈。该建模必须嵌入真实血流动力学边界条件（含瞬态涡流、分离流与低壁面剪应力区），而现有计算流体力学（CFD）与有限元结构分析（FEA）耦合框架受限于计算资源，无法实现亚细胞尺度化学降解动力学与宏观瓣叶运动学的双向闭环迭代；更关键的是，尚无实验手段可原位定量表征活体环境下瓣叶材料内部水分子扩散通量与自由基浓度时空分布，致使模型参数严重依赖离体静态浸泡数据，造成寿命预测误差超过±40%。'
  );
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [matchStep, setMatchStep] = useState<'idle' | 'searching' | 'matching' | 'results'>('idle');
  const [selectedTech, setSelectedTech] = useState<TechnologyMatch | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [displayedContent, setDisplayedContent] = useState(analysisContent);
  const streamTimerRef = useRef<number | null>(null);

  const techTopics = [
    '瓣膜产品全生命周期追溯与质量管理',
    '瓣膜感染预防与抗菌涂层技术开发',
    '瓣膜血流动力学模拟与优化设计',
    '主动脉输送及支架解决方案',
    '经导管主动脉瓣膜系统创新技术与新产品开发',
    '智能影像导航与精准定位系统集成',
  ];

  const topicContentMap: Record<string, string> = {
    '瓣膜产品全生命周期追溯与质量管理':
      '随着启明医疗瓣膜产品在全球市场的推广，建立完善的产品全生命周期追溯体系至关重要。应用物联网、区块链等技术，实现瓣膜从原材料采购、生产加工、检验检测、出厂销售到患者植入、随访维护等环节的全程信息化管理。确保任何质量问题可迅速溯源，及时采取纠正措施，保障患者安全。同时，优化质量管理体系，引入AI辅助质量控制、预测性维护等先进技术，提升生产效率与产品质量一致性，增强市场竞争力。',
    '瓣膜感染预防与抗菌涂层技术开发':
      '虽然经导管瓣膜置换术具有微创优势，但植入物感染仍是不容忽视的风险。启明医疗应研发具有高效抗菌性能且生物相容性良好的涂层材料，应用于瓣膜及输送系统表面，有效抑制细菌粘附、生长和生物膜形成。同时，研究涂层的长期稳定性和药物释放机制，确保其在整个瓣膜生命周期内保持有效的抗菌活性。此外，进行体内、体外抗菌性能测试及生物安全性评估，为涂层技术的临床应用提供充分证据。',
  };

  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) {
        window.clearTimeout(streamTimerRef.current);
      }
    };
  }, []);

  const startStreamingContent = (content: string) => {
    if (streamTimerRef.current) {
      window.clearTimeout(streamTimerRef.current);
    }

    setDisplayedContent('');
    setStreaming(true);

    const words = content.split(/(\s+)/);
    let index = 0;

    const streamNext = () => {
      if (index >= words.length) {
        setStreaming(false);
        setAnalysisContent(content);
        return;
      }
      setDisplayedContent((prev) => prev + words[index]);
      index += 1;
      streamTimerRef.current = window.setTimeout(streamNext, 35);
    };

    streamNext();
  };

  const getMatchedTechnologies = () => {
    return TECH_MATCH_DATABASE["default"];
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

      {/* Enterprise top plate (Identical to Enterprise basic info layout) */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0052D9] text-white flex items-center justify-center font-bold text-lg shrink-0">
              启明
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-slate-900">{e.name}</h2>
                <span className="hidden sm:inline bg-blue-50 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded-sm"></span>
              </div>
              <p className="text-xs text-slate-400 font-mono">{e.englishName}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {e.tags.green.map((t, i) => (
              <span key={i} className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-sm">{t}</span>
            ))}
            {e.tags.blue.slice(0, 2).map((t, i) => (
              <span key={i} className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-sm">{t}</span>
            ))}
            {e.tags.orange.map((t, i) => (
              <span key={i} className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-sm">{t}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border-b border-slate-100 shrink-0">
          {[
            { label: '统一信用代码', val: e.creditCode },
            { label: '法定代表人', val: e.legalRepresentative },
            { label: '注册资本', val: e.registeredCapital },
            { label: '电话', val: e.phone },
            { label: '邮箱', val: e.email },
            { label: '地址', val: e.address },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-3.5 select-all text-xs">
              <span className="text-slate-400 font-medium mr-1.5">{item.label}:</span>
              <span className="text-slate-800 font-bold">{item.val}</span>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-50/50 text-xs text-slate-500 leading-normal text-left font-medium">
          {e.description}
        </div>
      </div>

      {/* Technology Analysis Panel */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="text-base font-black text-[#0052D9] leading-snug">潜在需求</h3>
          </div>
          <span className="text-xs text-slate-400 font-semibold">技术方向检索 · AI深度分析</span>
        </div>

        {/* 技术方向选择 */}
        <div className="flex flex-col">
          {techTopics.map((topic, idx) => {
            const isActive = activeTopic === topic;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveTopic(topic);
                  const content = topicContentMap[topic] ?? `技术分析：${topic}…`;
                  startStreamingContent(content);
                }}
                className={`flex items-center gap-3 py-3 text-left cursor-pointer transition-colors border-b border-slate-100 last:border-b-0 ${
                  isActive ? 'text-[#0052D9]' : 'text-slate-600 hover:text-[#0052D9]'
                }`}
              >
                <span className={`text-xs font-bold w-6 shrink-0 tabular-nums ${isActive ? 'text-[#0052D9]' : 'text-slate-300'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-sm font-bold">{topic}</span>
              </button>
            );
          })}
        </div>

        <textarea
          value={streaming ? displayedContent : analysisContent}
          onChange={(e) => {
            setAnalysisContent(e.target.value);
            if (!streaming) {
              setDisplayedContent(e.target.value);
            }
          }}
          rows={14}
          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed font-medium resize-y focus:outline-hidden focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
        />

        <div className="flex items-center justify-start gap-3 pt-1">
          <button
            onClick={() => {
              setSelectedKeyword(searchKeyword);
              setMatchStep('searching');
              setTimeout(() => {
                setMatchStep('matching');
                setTimeout(() => {
                  setMatchStep('results');
                }, 1200);
              }, 1000);
            }}
            className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-sm rounded-xl shadow-xs cursor-pointer transition-colors flex items-center gap-1.5"
          >
            <span>成果推荐</span>
          </button>
        </div>
      </div>

      {/* Technology Matching Module (The Dynamic AI matching interaction steps) */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-6 min-h-[160px] relative overflow-hidden flex flex-col justify-center">
        
        {/* State 1: Idle (Please Select a Keyword) */}
        {matchStep === 'idle' && (
          <div className="text-center py-10 space-y-2">
            <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mx-auto">
              <Database className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-slate-500">
              请在上方技术方向检索AI深度分析面板中编辑技术内容，点击成果推荐开启 AI 大模型匹配
            </p>
          </div>
        )}

        {/* State 2: Simulation Loaders (Searching Data) */}
        {matchStep === 'searching' && (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-t-[#0052D9] border-blue-50/50 animate-spin mx-auto flex items-center justify-center text-[#0052D9] text-xs font-bold">
              AI
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-black text-slate-800 tracking-wider">资料查找...</p>
              <p className="text-xs text-slate-400">正在调取</p>
            </div>
          </div>
        )}

        {/* State 3: Simulation Loaders (AI Matching) */}
        {matchStep === 'matching' && (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F0F5FF] border border-[#D6E4FF] text-[#0052D9] animate-pulse mx-auto flex items-center justify-center">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-black text-blue-600 tracking-wider">AI匹配中...</p>
              <p className="text-xs text-slate-400">结合知识图谱计算语义相似度结构...</p>
            </div>
          </div>
        )}

        {/* State 4: Match results display list */}
        {matchStep === 'results' && !selectedTech && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-[#0052D9] tracking-tight">匹配技术成果</h2>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold bg-slate-50 p-2 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>匹配完成。基于 <strong>{selectedKeyword}</strong> 共适配出 2 篇核心前沿技术成果：</span>
            </div>

            <div className="flex flex-col gap-4">
              {getMatchedTechnologies().map((tech, idx) => (
                <div
                  key={tech.id}
                  onClick={() => setSelectedTech(tech)}
                  className="bg-slate-50/50 hover:bg-white border border-[#E5E7EB] hover:border-[#0052D9] p-5 rounded-2xl shadow-xs hover:shadow-sm cursor-pointer transition-all duration-200 relative group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#0052D9] bg-[#F0F5FF] px-2 py-0.5 rounded-sm">
                        推荐指数 {idx === 0 ? '98%' : '92%'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0052D9] transition-colors" />
                    </div>
                    <h4 className="text-sm font-black text-slate-800 group-hover:text-[#0052D9] leading-snug">
                      {tech.name}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {tech.brief}
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-slate-100 mt-4 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-slate-500 group-hover:text-[#0052D9]">[ 点击查看报告 ]</span>
                    <span className="font-mono">TRL {idx === 0 ? '5-6 阶段' : '4 阶段'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* State 5: Expanded Detail View (Technical Achievement Sheet / 成果详情) */}
        {selectedTech && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <button
                onClick={() => setSelectedTech(null)}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回适配推荐列表</span>
              </button>
              <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md text-[10px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>AI智能评级报告</span>
              </div>
            </div>

            {/* Achievement Card Body */}
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400"></span>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">
                  {selectedTech.name}
                </h3>
              </div>

              {/* Brief Intro */}
              <div className="space-y-1.5">
                <h5 className="text-sm font-black text-slate-800">
                  成果项目简介
                </h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedTech.description}
                </p>
              </div>

              {/* Technical Advantages */}
              <div className="space-y-2">
                <h5 className="text-sm font-black text-slate-800">
                  技术优势
                </h5>
                <ul className="list-disc list-inside text-xs text-slate-600 font-medium pl-2 leading-relaxed space-y-1">
                  {selectedTech.advantages.map((adv, i) => (
                    <li key={i}>{adv}</li>
                  ))}
                </ul>
              </div>

              {/* Match Reasons */}
              <div className="space-y-3 pt-2">
                <h5 className="text-sm font-black text-slate-800">
                  匹配原因
                </h5>

                <div className="p-4 bg-slate-50/60 rounded-xl border border-slate-100 text-xs space-y-4">
                  <div>
                    <p className="font-bold text-slate-800">1. 共同解决经导管瓣膜长期服役失效问题</p>
                    <p className="text-slate-600 leading-relaxed mt-1">南开大学团队开发的抗钙化耐久性介入主动脉瓣膜，采用脱细胞技术和新型天然交联剂，显著抑制瓣叶钙化（&lt;1μg/mg），维持优良力学性能与细胞相容性。两者均针对TAVI术后长期耐久性不足的临床痛点，目标一致——延长瓣膜服役寿命。</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">2. 成果可为需求中的"化学-力学耦合模型"提供关键实验验证与参数输入</p>
                    <p className="text-slate-600 leading-relaxed mt-1">需求的攻关难点在于缺乏原位定量表征手段（如水分子扩散通量、自由基浓度分布），导致寿命预测误差超过±40%。而成果中的天然交联瓣叶材料，具有明确的抗水解/抗钙化特性，且已完成细胞学与动物实验验证，能够提供：可控的化学降解动力学数据（如交联密度变化、pH适应性）；多尺度力学参数（压缩、弯曲、疲劳循环下的模量变化）。</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">3. 成果中的"抗钙化性能"可拓展需求中的失效模式范围</p>
                    <p className="text-slate-600 leading-relaxed mt-1">需求目前主要关注水解/氧化导致的力学退化，未直接覆盖临床高发的钙化失效。而钙化恰是生物瓣膜（以及部分高分子/复合材料瓣叶）在血液接触环境中的主要退化形式之一。将成果中的抗钙化机制（天然交联+脱细胞）与需求中的多物理场建模框架相结合，可构建涵盖钙化-水解-应力协同失效的通用预测模型，显著提升对经导管瓣膜全生命周期失效风险的评估能力。</p>
                  </div>
                </div>
              </div>

              {/* Projected Application Scenario */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-black text-slate-800">
                  应用场景预测
                </h4>
                {selectedTech.scenes.map((scene, i) => (
                  <div key={i} className="p-4 bg-blue-50/20 border border-blue-100 rounded-xl text-left text-xs space-y-1.5">
                    <p className="font-bold text-slate-950">{scene.title}</p>
                    <p className="text-slate-650 leading-relaxed">{scene.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
