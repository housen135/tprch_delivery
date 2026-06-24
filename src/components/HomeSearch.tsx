/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Sparkles,
  History,
  ArrowRight,
  FileText,
  HelpCircle,
  Clock,
  Trash2,
  TrendingUp,
  Building,
  Wrench,
  UserCheck,
  Percent,
  Compass,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Target,
  Shield,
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

  // Categories definition — grouped into two rows
  const categories = [
    { id: 'enterprise' as PlatformCategory, label: '找企业', icon: Building, placeholder: '输入企业名称，如：杭州启明医疗器械股份有限公司...' },
    { id: 'technology' as PlatformCategory, label: '找技术', icon: Wrench, placeholder: '请简要说明您当前遇到的技术需求或希望突破的创新方向...' },
    { id: 'talent' as PlatformCategory, label: '找人才', icon: UserCheck, placeholder: '请描述您当前面临的技术难题或希望突破的创新方向...' },
    { id: 'policy' as PlatformCategory, label: '找政策', icon: FileText, placeholder: '请输入您想寻找的政策类别，如研发补贴、人才引进政策、税收优惠、项目申报等...' },
    { id: 'finance' as PlatformCategory, label: '找资金', icon: Percent, placeholder: '说请输入您的资金意向如科创信贷、设备担保、项目融资、股权运作...' },
    { id: 'institution' as PlatformCategory, label: '找机构', icon: Compass, placeholder: '输输入您的技术创新领域方向...' },
    { id: 'enterprise_analysis' as PlatformCategory, label: '企业深度分析', icon: BarChart3, placeholder: '输入企业名称，生成企业全景深度分析报告...' },
    { id: 'investment_analysis' as PlatformCategory, label: '投资分析', icon: TrendingUp, placeholder: '输入企业名称/上传项目商业计划书，构建投融资价值评估报告...' },
    { id: 'bank_risk_analysis' as PlatformCategory, label: '银行类风险分析', icon: Shield, placeholder: '输入企业名称，进行银行类风险评估...' },
    { id: 'project_analysis' as PlatformCategory, label: '项目分析', icon: Target, placeholder: '上传项目商业计划书，分析项目可行性与风险...' },
    { id: 'investment_promotion' as PlatformCategory, label: '招引分析', icon: Compass, placeholder: '请输入您的招商目标等各类招商需求...' },
    { id: 'investment_list' as PlatformCategory, label: '招商清单', icon: Compass, placeholder: '请输入招商引资地区和招引产业....' },
    { id: 'industry_chain_map' as PlatformCategory, label: '产业链图谱', icon: Compass, placeholder: '查看产业链全景图谱...' },
    { id: 'special_list' as PlatformCategory, label: '专题榜单', icon: Compass, placeholder: '查看各类专题榜单...' },
    { id: 'capital_investment_cat' as PlatformCategory, label: '资本招商', icon: Compass, placeholder: '查看投资机构与资本...' },
  ];

  const searchCategories = categories.slice(0, 6); // AI检索: 找企业～找机构
  const analysisCategories = categories.slice(6, 10);  // AI分析: 企业深度分析～银行类风险分析
  const govCategories = categories.slice(10);  // AI助政: 招商～资本招商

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
      case 'policy':
        return [
          { bold: '支持企业主导实施省“尖兵”“领雁”项目', normal: '的若干措施（试行）的通知', keyword: '浙江省科学技术厅印发《关于支持企业主导实施省“尖兵”“领雁”项目的若干措施（试行）》的通知' },
          { bold: '浙江省“315”科技创新体系建设工程', normal: '2026年工作计划的通知', keyword: '关于印发《浙江省“315”科技创新体系建设工程2026 年工作计划》的通知' }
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
      case 'finance':
        return [
          { bold: '建行善新贷', normal: ' 纯信用 / 3年随借随还 / 最高1000万额度', keyword: '善新贷' },
          { bold: '北行领航e贷 / AI贷', normal: ' 最快5分钟线上自动化出额度', keyword: '领航e贷' },
          { bold: '招行科创贷', normal: ' 支持专精特新及国家高企 / 随借随还', keyword: '科创贷' }
        ];
      case 'institution':
        return [
          { bold: '心脏大血管外科微创诊疗湖北省工程研究中心', normal: '（武汉东湖路）', keyword: '心脏大血管外科微创诊疗湖北省工程研究中心' },
          { bold: '心血管系统疾病江西省重点实验室', normal: '（南昌民德路）', keyword: '心血管系统疾病江西省重点实验室' },
          { bold: '上海市组织工程研究重点实验室', normal: '（黄浦区制造局路）', keyword: '上海市组织工程研究重点实验室' }
        ];
      case 'enterprise_analysis':
        return [
          { bold: '杭州启明医疗器械股份有限公司', normal: '', keyword: '杭州启明医疗器械股份有限公司深度分析' },
          { bold: '上海微创心通医疗科技有限公司', normal: '', keyword: '上海微创心通医疗科技有限公司深度分析' }
        ];
      case 'investment_analysis':
        return [
          { bold: '杭州启明医疗器械股份有限公司', normal: '', keyword: '杭州启明医疗器械股份有限公司投资分析' },
          { bold: '沛嘉医疗科技（苏州）有限公司', normal: '', keyword: '沛嘉医疗科技投资分析' }
        ];
      case 'bank_risk_analysis':
        return [
          { bold: '杭州启明医疗器械股份有限公司', normal: '', keyword: '杭州启明医疗器械股份有限公司银行风险分析' },
          { bold: '沛嘉医疗科技（苏州）有限公司', normal: '', keyword: '沛嘉医疗科技银行风险分析' }
        ];
      case 'project_analysis':
        return [
          { bold: '经导管主动脉瓣膜系统', normal: '', keyword: '经导管主动脉瓣膜系统项目分析' },
          { bold: '高分子瓣叶材料研发', normal: '', keyword: '高分子瓣叶材料项目分析' }
        ];
      case 'investment_promotion':
        return [
          { bold: '推荐适合杭州市滨江区人形机器人产业链招引清单', keyword: '杭州市滨江区人形机器人产业链招引' },
          { bold: '基于汽车零部件百强榜单，筛选适合滨江区招商的目标企业清单', keyword: '汽车零部件百强滨江区招商目标' },
          { bold: '生成杭州市余杭区高端装备产业链发展分析与招商缺口报告', keyword: '余杭区高端装备产业链招商缺口' },
          { bold: '基于滨江区现有智能物联龙头企业，梳理上下游可招引的配套企业方向', keyword: '滨江区智能物联上下游配套招引' },
        ];
      case 'industry_chain_map':
        return [
          { bold: '高端装备制造产业链全景图谱', keyword: '高端装备制造产业链图谱' },
          { bold: '新能源汽车产业链全景图谱', keyword: '新能源汽车产业链图谱' },
        ];
      case 'investment_list':
        return [
          { bold: '杭州市余杭区高端装备制造产业链招引清单', keyword: '余杭区高端装备招引清单' },
          { bold: '浙江省新型储能产业链补链招引清单', keyword: '新型储能补链招引清单' },
        ];
      case 'special_list':
        return [
          { bold: '领航者·2025低空经济TOP100', keyword: '低空经济TOP100' },
          { bold: '中国汽车零部件百强榜', keyword: '汽车零部件百强榜' },
          { bold: '2025中国集成电路创新百强企业', keyword: '集成电路创新百强' },
        ];
      case 'capital_investment_cat':
        return [
          { bold: '深创投 — 投资金额3,059亿元 共2,129次投资', keyword: '深创投' },
          { bold: '腾讯投资 — 投资金额14,362亿元 共1,691次投资', keyword: '腾讯投资' },
          { bold: 'IDG资本 — 投资1,314家', keyword: 'IDG资本' },
        ];
      default:
        return [];
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchPrefix('');
    const keyword = searchInput.trim() || '杭州启明医疗器械股份有限公司';
    onAddHistory(keyword);
    onSearch(keyword, activeCategory);
  };

  const handleRecommendClick = (keyword: string) => {
    setSearchPrefix('');
    setSearchInput(keyword);
  };

  return (
    <div className="flex flex-1 h-full bg-slate-50/50">

      {/* Main Home / Search Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">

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
                { cat: '找企业', catColor: 'text-[#0052D9]', text: '上海微创心通医疗科技有限公司' },
                { cat: '找技术', catColor: 'text-emerald-600', text: '高分子瓣叶材料在经....' },
                { cat: '找企业', catColor: 'text-[#0052D9]', text: '沛嘉医疗科技（苏州）有限公司' },
                { cat: '找人才', catColor: 'text-violet-600', text: '章同华 长海医院 无源植介入器械' },
                { cat: '找技术', catColor: 'text-emerald-600', text: '液压驱动式输送系统中.....' },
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
            火炬<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052D9] to-blue-600"> AI </span>大模型
          </h1>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            浙江火炬生产力促进中心出品。构建服务于客户的AI生态。以智能匹配算法为基石，融聚企业、技术、人才、政策、资金等要素，赋能新质生产力。
          </p>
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
              {(() => {
                const isAnalysis = analysisCategories.some(c => c.id === activeCategory);
                const isGov = govCategories.some(c => c.id === activeCategory);
                const btnColor = isGov ? 'bg-purple-700 hover:bg-purple-800' : isAnalysis ? 'bg-red-800 hover:bg-red-900' : 'bg-[#0052D9] hover:bg-[#0042A9]';
                const btnLabel = isGov ? 'AI助政' : isAnalysis ? 'AI分析' : 'AI智寻';
                return (
                  <button
                    type="submit"
                    className={`px-5 py-2.5 text-white font-semibold text-sm rounded-xl shadow-xs shrink-0 cursor-pointer transition-all flex items-center gap-1 ${btnColor}`}
                  >
                    <span>{btnLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                );
              })()}
            </div>
            {/* Category tabs at bottom of search box */}
            <div className="border-t border-slate-50">
              {/* Row 1: AI检索 */}
              <div className="flex items-center gap-1 px-2 pt-2 pb-0.5">
                {/* Upload file button at far left */}
                <button
                  type="button"
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-[#0052D9] transition-all cursor-pointer shrink-0"
                  title="上传文件"
                >
                  <span className="text-base font-semibold leading-none">+</span>
                </button>
                <span className="text-slate-200 select-none">|</span>
                <span className="text-xs font-bold text-[#0052D9] tracking-wider shrink-0 px-1">AI智寻</span>
                {searchCategories.map((cat) => {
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
              {/* Row 2: AI分析 — offset to align with AI检索 */}
              <div className="flex items-center gap-1 px-2 pt-0.5 pb-2">
                <div className="w-8 shrink-0" />
                <span className="text-slate-200 select-none">|</span>
                <span className="text-xs font-bold text-red-800 tracking-wider shrink-0 px-1">AI分析</span>
                {analysisCategories.map((cat) => {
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
              {/* Row 3: AI助政 */}
              <div className="flex items-center gap-1 px-2 pt-0.5 pb-2">
                <div className="w-8 shrink-0" />
                <span className="text-slate-200 select-none">|</span>
                <span className="text-xs font-bold text-purple-700 tracking-wider shrink-0 px-1">AI助政</span>
                {govCategories.map((cat) => {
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
                          ? 'bg-purple-700 text-white shadow-xs'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-purple-700'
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

        {/* Dynamic "为您推荐" Recommended List Section */}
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

      </div>
    </div>
  );
}
