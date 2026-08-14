/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  History,
  ArrowRight,
  Clock,
  Trash2,
  Building,
  Wrench,
  UserCheck,
  Compass,
  ArrowUpRight,
  ClipboardList,
} from 'lucide-react';
import { PlatformCategory } from '../types';

interface HomeSearchProps {
  onSearch: (keyword: string, category: PlatformCategory) => void;
  activeCategory: PlatformCategory;
  setActiveCategory: (cat: PlatformCategory) => void;
  historyList: string[];
  onClearHistory: () => void;
  onAddHistory: (keyword: string) => void;
  onNavigateToWorkspace?: () => void;
}

// 控制「为您推荐」区块显隐：本版本先隐藏（后续恢复改为 true）
const SHOW_RECOMMENDATIONS: boolean = false;

export function HomeSearch({ 
  onSearch, 
  activeCategory, 
  setActiveCategory, 
  historyList, 
  onClearHistory,
  onAddHistory,
  onNavigateToWorkspace
}: HomeSearchProps) {
  const [searchInput, setSearchInput] = useState('');
  const [searchPrefix, setSearchPrefix] = useState('');
  const [historyOpen, setHistoryOpen] = useState(false);

  // Categories definition — single row of AI检索 categories
  const categories = [
    { id: 'enterprise' as PlatformCategory, label: '企业洞察', icon: Building, placeholder: '输入企业名称，如：杭州启明医疗器械股份有限公司...' },
    { id: 'technology' as PlatformCategory, label: '技术探索', icon: Wrench, placeholder: '请简要说明您当前遇到的技术需求或希望突破的创新方向...' },
    { id: 'talent' as PlatformCategory, label: '人才智库', icon: UserCheck, placeholder: '请描述您当前面临的技术难题或希望突破的创新方向...' },
    { id: 'institution' as PlatformCategory, label: '机构导航', icon: Compass, placeholder: '输输入您的技术创新领域方向...' },
    { id: 'demand' as PlatformCategory, label: '需求分析', icon: ClipboardList, placeholder: '请输入您的需求或上传相关资料' },
  ];

  const currentCategoryObj = categories.find(c => c.id === activeCategory) || categories[0];

  // Dynamic recommendations depending on active selected tab
  const getRecommendations = () => {
    switch (activeCategory) {
      case 'enterprise':
        return [
          { bold: '上海微创心通医疗科技有限公司', keyword: '上海微创心通医疗科技有限公司' },
          { bold: '沛嘉医疗科技（苏州）有限公司', keyword: '沛嘉医疗科技（苏州）有限公司' },
          { bold: '南京圣德医疗科技有限公司', keyword: '南京圣德医疗科技有限公司' }
        ];
      case 'technology':
        return [
          {
            type: 'tech_directions' as const,
            directions: [
              {
                title: '高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测',
                keyword: '高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测',
                results: [
                  '原创新型抗钙化耐久性介入主动脉瓣膜研发',
                  '主动脉瓣置换的多元辅助诊疗方案',
                  '组织工程异种无支架生物瓣的研制及实验研究'
                ]
              },
              {
                title: '液压驱动式输送系统中微升量程流体压力—位移闭环控制的迟滞补偿与零点漂移抑制',
                keyword: '液压驱动式输送系统中微升量程流体压力—位移闭环控制的迟滞补偿与零点漂移抑制',
                results: [
                  '一种面向二维阀的高速驱动装置',
                  '高精度阵列式关节压力传感器',
                  '重型车辆电液行走系统的进回油独立调节缓速控制技术'
                ]
              },
              
            ]
          }
        ];
      case 'talent':
        return [
          {
            type: 'talent_directions' as const,
            directions: [
              {
                title: '高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测',
                keyword: '高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测',
                results: [
                  { name: '章同华', institution: '长海医院' },
                  { name: '张敏州', institution: '广州中医药大学' },
                  { name: '司安家', institution: '焦作市人民医院' }
                ]
              },
              {
                title: '可回收介入器械中形状记忆合金锁合机构在体温环境下的相变迟滞宽度精确调控',
                keyword: '可回收介入器械中形状记忆合金锁合机构在体温环境下的相变迟滞宽度精确调控',
                results: [
                  { name: '常程康', institution: '上海交通大学' },
                  { name: '蔡伟', institution: '哈尔滨工业大学' }
                ]
              }
            ]
          }
        ];
      case 'institution':
        return [
          { bold: '原创新型抗钙化耐久性介入主动脉瓣膜研发', keyword: '原创新型抗钙化耐久性介入主动脉瓣膜研发' },
          { bold: '主动脉瓣置换的多元辅助诊疗方案', keyword: '主动脉瓣置换的多元辅助诊疗方案' },
          { bold: '组织工程异种无支架生物瓣的研制及实验研究', keyword: '组织工程异种无支架生物瓣的研制及实验研究' }
        ];
      case 'demand':
        return [
          { bold: '增韧哑光膜的开发', keyword: '增韧哑光膜的开发' },
          { bold: '易清洁防水涤纶针织面料的研发', keyword: '易清洁防水涤纶针织面料的研发' },
          { bold: '高收率四氯苯酐水洗工艺研发', keyword: '高收率四氯苯酐水洗工艺研发' }
        ];
      default:
        return [];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchPrefix('');
    const fallback = activeCategory === 'demand' ? '高收率四氯苯酐水洗工艺研发' : '杭州启明医疗器械股份有限公司';
    const keyword = searchInput.trim() || fallback;
    onAddHistory(keyword);
    onSearch(keyword, activeCategory);
  };

  const handleRecommendClick = (keyword: string) => {
    setSearchPrefix('');
    setSearchInput(keyword);
    // 需求分析：点击推荐直接跳转到需求匹配页
    if (activeCategory === 'demand') {
      onSearch(keyword, 'demand');
    }
  };

  return (
    <div className="flex bg-slate-50/50">

      {/* Main Home / Search Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative min-h-[calc(100vh-4rem)]">

        {/* History sidebar — overlay inside main content */}
        <AnimatePresence>
          {historyOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '16%' }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className="absolute left-0 top-0 bottom-0 border-r border-slate-200 bg-white shadow-xl overflow-hidden flex flex-col justify-between z-20"
            >
              <div className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-slate-800 font-bold text-sm">
                    <Clock className="w-4 h-4 text-[#0052D9]" />
                    <span>历史科研检索</span>
                  </div>
                  {historyList.length > 0 && (
                    <button
                      onClick={onClearHistory}
                      className="p-1 rounded-sm text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer"
                      title="清空历史"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="h-px bg-slate-100" />

                <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[75vh]">
                  {historyList.length > 0 ? (
                    historyList.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSearchInput(item);
                          onSearch(item, activeCategory);
                        }}
                        className="text-left w-full px-2.5 py-2 text-xs text-slate-600 hover:text-[#0052D9] hover:bg-[#F0F5FF] rounded-lg transition-colors truncate font-medium border border-transparent hover:border-[#D6E4FF]"
                      >
                        {item}
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-10 text-slate-400 text-xs font-medium">
                      暂无检索历史
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <span>浙江省火炬中心审计</span>
                <span>v32.0.1</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Toggle Button for History on the top left */}
        <button
          onClick={() => setHistoryOpen(!historyOpen)}
          className={`absolute top-6 left-6 flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0052D9] border border-slate-200 shadow-sm rounded-xl text-xs font-semibold select-none cursor-pointer duration-200 z-30 ${
            historyOpen ? 'ring-2 ring-[#0052D9] bg-[#F0F5FF] text-[#0052D9] border-[#D6E4FF]' : ''
          }`}
        >
          <History className="w-4 h-4 shrink-0" />
          <span>{historyOpen ? '折叠检索记录' : '历史搜索记录'}</span>
        </button>

        {/* History Dropdown Panel */}
        {historyOpen && (
          <div className="absolute top-16 left-6 bg-white border border-slate-200 shadow-lg rounded-xl p-3 min-w-[260px] z-20">
            <div className="text-xs text-slate-400 font-medium mb-2 px-2">最近搜索</div>
            <div className="flex flex-col gap-0.5">
              {[
                { cat: '企业洞察', catColor: 'text-[#0052D9]', text: '上海微创心通医疗科技有限公司' },
                { cat: '技术探索', catColor: 'text-emerald-600', text: '高分子瓣叶材料在经....' },
                { cat: '企业洞察', catColor: 'text-[#0052D9]', text: '沛嘉医疗科技（苏州）有限公司' },
                { cat: '人才智库', catColor: 'text-violet-600', text: '章同华 长海医院 无源植介入器械' },
                { cat: '技术探索', catColor: 'text-emerald-600', text: '液压驱动式输送系统中.....' },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSearchInput(item.text)}
                  className="text-left px-2 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0052D9] transition-colors cursor-pointer truncate"
                >
                  <span className={`text-[10px] font-bold mr-1.5 ${item.catColor}`}>{item.cat}</span>
                  <span className="text-slate-500 text-xs">{item.text}</span>
                </button>
              ))}
            </div>
            {onNavigateToWorkspace && (
              <button
                onClick={onNavigateToWorkspace}
                className="w-full text-center py-1.5 mt-2 text-[10px] text-slate-400 hover:text-[#0052D9] font-semibold border-t border-slate-100 pt-2 cursor-pointer transition-colors"
              >
                更多搜索记录 →
              </button>
            )}
          </div>
        )}

        {/* Dynamic Canvas Ambient background glow */}
        <div className="absolute top-[10%] left-[20%] w-96 h-96 rounded-full bg-blue-400/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[20%] w-96 h-96 rounded-full bg-emerald-400/10 blur-[120px] pointer-events-none" />

        {/* Brand Display Typography Section */}
        <div className="text-center mb-10 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3">
            两新融合<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052D9] to-blue-600">赋能平台</span>
          </h1>
        </div>

        {/* The Giant Responsive Search Box with inline category tabs */}
        <form onSubmit={handleSubmit} className="w-full max-w-4xl relative">
          <div className="w-full bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden focus-within:border-[#0052D9] focus-within:ring-2 focus-within:ring-[#0052D9]/10 transition-all">
            {/* Search input row — taller */}
            <div className="flex items-center px-6 py-7">
              <Search className="w-6 h-6 text-slate-400 shrink-0 mr-4" />
              {searchPrefix && searchInput && (
                <span className="text-base text-slate-400 font-medium shrink-0 select-none">{searchPrefix}</span>
              )}
              <input
                type="text"
                placeholder={currentCategoryObj.placeholder}
                value={searchInput}
                onChange={(e) => { setSearchInput(e.target.value); setSearchPrefix(''); }}
                className="flex-1 text-slate-800 placeholder:text-slate-400 font-medium bg-transparent focus:outline-hidden text-base"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-semibold text-sm rounded-xl shadow-xs shrink-0 cursor-pointer transition-all flex items-center gap-1"
              >
                <span>AI智寻</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {/* Category tabs at bottom of search box */}
            <div className="border-t border-slate-50">
              {/* Row 1: AI检索 */}
              <div className="flex items-center gap-1 px-2 pt-2 pb-2">
                {/* Upload file button at far left */}
                <button
                  type="button"
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-[#0052D9] transition-all cursor-pointer shrink-0"
                  title="上传文件"
                >
                  <span className="text-base font-semibold leading-none">+</span>
                </button>
                <span className="text-slate-200 select-none">|</span>
                {categories.map((cat) => {
                  const isSelected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setSearchInput('');
                      }}
                      className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                        isSelected
                          ? 'bg-[#0052D9] text-white shadow-xs'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-[#0052D9]'
                      }`}
                    >
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </form>

        {/* 为您推荐 —— 本版本暂不显示（后续恢复：将顶部 SHOW_RECOMMENDATIONS 改为 true） */}
        {SHOW_RECOMMENDATIONS && (
        <div className="w-full max-w-4xl mt-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-bold text-slate-800 tracking-wider">为您推荐</span>
          </div>

          {(activeCategory === 'technology' || activeCategory === 'talent') ? (
            /* Directions card layout (technology & talent) */
            <div className="flex flex-col gap-4">
              {(() => {
                const dirData = getRecommendations()[0];
                if (dirData && 'directions' in dirData) {
                  return dirData.directions.map((dir: any, dIdx: number) => (
                    <div key={dIdx} className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-xs">
                      {/* Direction title — clickable */}
                      <button
                        onClick={() => handleRecommendClick(dir.keyword)}
                        className="text-left w-full text-sm font-bold text-slate-800 hover:text-[#0052D9] transition-colors cursor-pointer leading-snug mb-3 pb-3 border-b border-slate-100"
                      >
                        <span className="text-[10px] font-bold text-[#0052D9] bg-[#F0F5FF] px-1.5 py-0.5 rounded-sm mr-2">技术方向</span>
                        {dir.title}
                      </button>
                      {/* Results list */}
                      <div className="space-y-2">
                        {dir.results.map((result: any, rIdx: number) => (
                          <div key={rIdx} className="flex items-center gap-2 text-xs text-slate-600">
                            <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold shrink-0">{rIdx + 1}</span>
                            <span className="font-medium">
                              {typeof result === 'string' ? result : `${result.name} — ${result.institution}`}
                            </span>
                          </div>
                        ))}
                      </div>
                      {/* More link */}
                      <div className="mt-3 pt-2 border-t border-slate-50">
                        <button onClick={() => handleRecommendClick(dir.keyword)} className="text-[10px] text-slate-400 font-semibold cursor-pointer hover:text-[#0052D9] transition-colors">更多 →</button>
                      </div>
                    </div>
                  ));
                }
                return null;
              })()}
            </div>
          ) : (
            /* Standard recommendation list */
            <div className="flex flex-col gap-2">
              {getRecommendations().map((rec, idx) => {
                if ('type' in rec && rec.type === 'tech_directions') return null;
                const keyword = 'keyword' in rec ? rec.keyword : '';
                const bold = 'bold' in rec ? rec.bold : '';
                const normal = 'normal' in rec ? rec.normal : undefined;
                return (
                <div
                  key={idx}
                  onClick={() => handleRecommendClick(keyword)}
                  className="group py-2 px-1 bg-transparent hover:bg-slate-50 rounded-lg cursor-pointer transition-all duration-200 flex items-center justify-between gap-4"
                >
                  <div className="text-xs font-semibold text-slate-700 leading-snug flex items-center gap-2">
                    <span className="text-[#0052D9] bg-[#F0F5FF] px-1.5 py-0.5 rounded-sm text-[10px] font-bold shrink-0">{idx+1}</span>
                    <div className="truncate">
                      <span className="font-bold text-[#1A1A1A] group-hover:text-[#0052D9] transition-colors">{bold}</span>
                      {normal && <span className="text-slate-500 group-hover:text-slate-700 transition-colors ml-1">{normal}</span>}
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0052D9] transition-colors shrink-0" />
                </div>
                );
              })}
            </div>
          )}

          </div>
        )}

      </div>
    </div>
  );
}
