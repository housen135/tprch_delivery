/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  HeartPulse,
  Database,
} from 'lucide-react';

type RecommendedInstitution = {
  name: string;
  description: string;
  type: string;
  logo_url: string;
  address: string;
  tags?: string[];
  technospheres?: Array<{
    id?: string;
    title: string;
    content: string;
  }>;
};

interface InstitutionPageProps {
  /** 返回企业洞察页 */
  onBack: () => void;
}

export function InstitutionPage({ onBack }: InstitutionPageProps) {
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [analysisContent, setAnalysisContent] = useState(
    '潜在需求：围绕经导管瓣膜材料、植入系统与临床验证场景，重点关注具有抗钙化、抗水解、抗菌与高生物相容性的研发方向；同时结合影像数据、动物实验和临床样本资源，探索适合产业化转化的合作机会。'
  );
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);
  const [matchStep, setMatchStep] = useState<'idle' | 'searching' | 'matching' | 'results'>('idle');
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [displayedContent, setDisplayedContent] = useState(analysisContent);
  const [selectedInstitution, setSelectedInstitution] = useState<RecommendedInstitution | null>(null);
  const streamTimerRef = useRef<number | null>(null);

  const techTopics = [
    '瓣膜产品全生命周期追溯与质量管理',
    '瓣膜感染预防与抗菌涂层技术开发',
    '瓣膜血流动力学模拟与优化设计',
    '主动脉输送及支架解决方案',
    '经导管主动脉瓣膜系统创新技术与新产品开发',
    '智能影像导航与精准定位系统集成',
    '主动脉瓣膜生物材料优化与耐久性提升',
    '介入手术机器人与远程操作技术研发',
  ];

  const topicContentMap: Record<string, string> = {
    '瓣膜产品全生命周期追溯与质量管理':
      '随着启明医疗瓣膜产品在全球市场的推广，建立完善的产品全生命周期追溯体系至关重要。应用物联网、区块链等技术，实现瓣膜从原材料采购、生产加工、检验检测、出厂销售到患者植入、随访维护等环节的全程信息化管理。确保任何质量问题可迅速溯源，及时采取纠正措施，保障患者安全。同时，优化质量管理体系，引入AI辅助质量控制、预测性维护等先进技术，提升生产效率与产品质量一致性，增强市场竞争力。',
    '瓣膜感染预防与抗菌涂层技术开发':
      '虽然经导管瓣膜置换术具有微创优势，但植入物感染仍是不容忽视的风险。启明医疗应研发具有高效抗菌性能且生物相容性良好的涂层材料，应用于瓣膜及输送系统表面，有效抑制细菌粘附、生长和生物膜形成。同时，研究涂层的长期稳定性和药物释放机制，确保其在整个瓣膜生命周期内保持有效的抗菌活性。此外，进行体内、体外抗菌性能测试及生物安全性评估，为涂层技术的临床应用提供充分证据。',
  };

  const recommendedInstitutions: RecommendedInstitution[] = [
    {
      name: '杭州启明介入式心脏瓣膜省级重点企业研究院',
      description: '杭州启明介入瓣膜研究院，是杭州启明医疗器械有限公司和浙江大学附属第二医院联合设立的，首任院长是浙二医院王建安院长，是第一家获批设立的心脏瓣膜研究院的企业。',
      type: '重点企业研究院',
      logo_url: 'https://image.qcc.com/logo/a45c5d62101935fc8752ea3c4ec11342.jpg',
      address: '浙江省杭州市滨江区西兴街道江陵路88号2幢3楼311室',
      tags: [],
      technospheres: [
        {
          id: 'otp-4d021d30414eab70a5f7ce4e8a39',
          title: '高精度心脏瓣膜动态血流模拟与数值仿真平台开发',
          content: '杭州启明介入瓣膜研究院作为国内首家专注于心脏瓣膜技术的企业研究院，其研发体系中高度依赖体外测试平台以验证瓣膜的血流动力学性能与耐久性。',
        },
        {
          title: '基于增强现实（AR）与虚拟现实（VR）的瓣膜介入手术培训与模拟系统',
          content: '随着经导管心脏瓣膜置换术（TAVR）等介入治疗技术的快速发展，临床医生对手术操作的精准性和术前规划能力提出了更高要求。',
        },
      ],
    },
    {
      name: '润强医疗器械省级高新技术企业研究开发中心',
      description: '润强医疗器械研究开发中心聚焦介入器械、支架产品以及临床验证平台，具备较完善的研发与测试能力，适合开展高端医疗器械协同攻关。',
      type: '高新技术企业研发中心',
      logo_url: 'https://img1.baidu.com/it/u=2865856770,1840241797&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
      address: '浙江省杭州市滨江区长河街道科技园路88号',
      tags: [],
      technospheres: [
        {
          title: '介入器械结构优化与快速迭代平台',
          content: '围绕器械可递送性、稳定性与可重复性，打造面向临床试验和样机验证的研发支撑链。',
        },
        {
          title: '临床试验数据闭环管理系统',
          content: '构建从设计、仿真到临床反馈的数据管理体系，支撑高效研发决策。',
        },
      ],
    },
    {
      name: '浙江省恒康药物研究院',
      description: '浙江省恒康药物研究院在药物研发与临床转化方面具备成熟体系，特别适合联合开展生物材料、药物涂层与抗感染联合方案的探索。',
      type: '药物研究院',
      logo_url: 'https://img2.baidu.com/it/u=2035880424,362507924&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
      address: '浙江省杭州市西湖区文三路239号',
      tags: [],
      technospheres: [
        {
          title: '抗感染药物涂层协同研发',
          content: '结合局部药物递送与材料表面改性，探索适用于血管植入物的长期抗感染方案。',
        },
        {
          title: '生物相容性与体内外评价体系建设',
          content: '搭建覆盖材料、药物以及动物实验的综合评估流程，为转化提供技术支撑。',
        },
      ],
    },
  ];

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

  const handleRecommend = () => {
    const keyword = activeTopic || analysisContent.slice(0, 24) || '潜在需求';
    setSelectedKeyword(keyword);
    setSelectedInstitution(recommendedInstitutions[0]);
    setMatchStep('searching');
    setTimeout(() => {
      setMatchStep('matching');
      setTimeout(() => {
        setMatchStep('results');
      }, 1200);
    }, 1000);
  };

  const handleApply = (name: string) => {
    setSuccessToast(`已为 杭州启明医疗 置送专科科研配对信笺至: ${name} 先期对接！`);
    setTimeout(() => {
      setSuccessToast(null);
    }, 3000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 bg-slate-50/30 relative">
      {/* 顶部：返回 */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        返回
      </button>

      {successToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#F0F5FF] border border-[#D6E4FF] px-6 py-3.5 rounded-xl shadow-md text-[#0052D9] text-xs font-bold leading-relaxed max-w-md text-center">
          {successToast}
        </div>
      )}

      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-xl font-black text-slate-900">
              国家及省级科研创新机构推介
            </h2>
            <p className="text-xs text-slate-400">
              创新合作主体：<strong className="text-[#0052D9] underline">杭州启明医疗器械股份有限公司</strong>
            </p>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-semibold bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>支持多学科心血管流固工程载体对接</span>
        </div>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sparkles className="w-4.5 h-4.5 text-[#0052D9]" />
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">潜在需求</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {techTopics.map((topic, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveTopic(topic);
                const content = topicContentMap[topic] ?? `潜在需求：${topic}…`;
                startStreamingContent(content);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                activeTopic === topic
                  ? 'bg-[#0052D9] text-white border-[#0052D9]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-[#0052D9] hover:text-[#0052D9]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <textarea
          value={streaming ? displayedContent : analysisContent}
          onChange={(e) => {
            setAnalysisContent(e.target.value);
            if (!streaming) {
              setDisplayedContent(e.target.value);
            }
          }}
          rows={10}
          className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs text-slate-700 leading-relaxed font-medium resize-y focus:outline-hidden focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
        />

        <div className="flex items-center justify-start gap-3 pt-1">
          <button
            onClick={handleRecommend}
            className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-sm rounded-xl shadow-xs cursor-pointer transition-colors flex items-center gap-1.5"
          >
            <span>机构推荐</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-6 min-h-[160px] relative overflow-hidden flex flex-col justify-center">
        {matchStep === 'idle' && (
          <div className="text-center py-10 space-y-2">
            <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mx-auto">
              <Database className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-slate-500">
              请在上方选择潜在需求方向并填写合作诉求，点击机构推荐开始匹配
            </p>
          </div>
        )}

        {matchStep === 'searching' && (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-t-[#0052D9] border-blue-50/50 animate-spin mx-auto flex items-center justify-center text-[#0052D9] text-xs font-bold">
              AI
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-black text-slate-800 tracking-wider">资料查找...</p>
              <p className="text-xs text-slate-400">正在调取科研创新机构资源库</p>
            </div>
          </div>
        )}

        {matchStep === 'matching' && (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F0F5FF] border border-[#D6E4FF] text-[#0052D9] animate-pulse mx-auto flex items-center justify-center">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-black text-blue-600 tracking-wider">AI匹配中...</p>
              <p className="text-xs text-slate-400">结合机构定位、地域能力与合作诉求进行推演</p>
            </div>
          </div>
        )}

        {matchStep === 'results' && (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold bg-slate-50 p-2 rounded-lg justify-between">
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#0052D9]" />
                <span>机构推荐：基于 <strong className="text-[#0052D9]">{selectedKeyword}</strong> 为您匹配出 {recommendedInstitutions.length} 家合作机构</span>
              </div>
            </div>

            <div className="space-y-3">
              {recommendedInstitutions.map((inst, index) => {
                const isOpen = selectedInstitution?.name === inst.name;
                return (
                  <div key={inst.name} className="rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden">
                    <button
                      onClick={() => setSelectedInstitution(isOpen ? null : inst)}
                      className="w-full text-left p-4 transition-all cursor-pointer hover:bg-slate-50"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                          <img src={inst.logo_url} alt={inst.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold text-[#0052D9] bg-[#F0F5FF] px-2 py-0.5 rounded-sm">
                              {index + 1}. {inst.type}
                            </span>
                          </div>
                          <h4 className="text-sm font-black text-slate-900 leading-snug">{inst.name}</h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">{inst.description}</p>
                        </div>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/70 p-4 space-y-4">
                            <div className="flex items-start gap-1 text-xs text-slate-500 leading-normal font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{inst.address}</span>
                        </div>

                        <div className="space-y-3 pt-2">
                          <h5 className="text-sm font-black text-slate-800">研究内容</h5>
                          {(inst.technospheres ?? []).map((item, idx) => (
                            <div key={item.id ?? `${inst.name}-${idx}`} className="bg-white border border-slate-200 rounded-xl p-3 space-y-1.5">
                              <p className="text-xs font-black text-slate-800">{item.title}</p>
                              <p className="text-xs text-slate-600 leading-relaxed">{item.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
