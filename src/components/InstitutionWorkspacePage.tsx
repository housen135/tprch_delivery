/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Institution Workspace (机构工作台) Page
 */

import React, { useState } from 'react';
import { ListTodo, Edit3, Clock, Send, CheckCircle, Upload, MessageCircle, Database } from 'lucide-react';

type InstTabId = 'item_mgmt' | 'resource_supply' | 'req_form' | 'edit_profile' | 'search_records';

export function InstitutionWorkspacePage() {
  const [activeTab, setActiveTab] = useState<InstTabId>('item_mgmt');
  const [selectedDemand, setSelectedDemand] = useState<string | null>(null);
  const [showProjectTracker, setShowProjectTracker] = useState(false);

  const tabs: { id: InstTabId; label: string; icon: React.ElementType }[] = [
    { id: 'item_mgmt', label: '事项管理', icon: ListTodo },
    { id: 'resource_supply', label: '资源供给', icon: Database },
    { id: 'req_form', label: '需求填报', icon: Send },
    { id: 'edit_profile', label: '修改资料', icon: Edit3 },
    { id: 'search_records', label: '搜索记录', icon: Clock },
  ];

  // Req form state
  const [reqForm, setReqForm] = useState({
    direction: '', painPoints: '', expectedOutcome: [] as string[],
    talentNeeded: '', existingBasis: '', targetInstitution: [] as string[],
    contactPerson: '', contactPhone: '',
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);
  const [checkedCoopItems, setCheckedCoopItems] = useState<boolean[]>([true, true, true, false, false, false]);

  const handleRequirementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.direction.trim() || !reqForm.contactPerson.trim() || !reqForm.contactPhone.trim()) return;
    setReqSubmitted(true);
    setTimeout(() => {
      setReqForm({ direction: '', painPoints: '', expectedOutcome: [], talentNeeded: '', existingBasis: '', targetInstitution: [], contactPerson: '', contactPhone: '' });
      setReqSubmitted(false);
    }, 2000);
  };
  const toggleMultiSelect = (field: 'expectedOutcome' | 'targetInstitution', value: string) => {
    setReqForm(prev => ({ ...prev, [field]: prev[field].includes(value) ? prev[field].filter(v => v !== value) : [...prev[field], value] }));
  };

  const searchRecords = [
    { keyword: '项目分析-碳化硅衬底产业化项目', type: '项目分析', time: '2026-06-14 09:30', results: 5 },
    { keyword: '企业深度分析-浙江德汇电子陶瓷有限公司', type: '企业深度分析', time: '2026-06-13 14:15', results: 8 },
    { keyword: '投资分析-碧泰生物Pre-A轮融资', type: '投资分析', time: '2026-06-12 10:00', results: 3 },
    { keyword: '项目分析-智能网联汽车测试场建设项目', type: '项目分析', time: '2026-06-11 16:45', results: 6 },
    { keyword: '企业深度分析-杭州宇树科技有限公司', type: '企业深度分析', time: '2026-06-10 11:20', results: 7 },
    { keyword: '投资分析-宁波新叶生物科技A轮', type: '投资分析', time: '2026-06-09 08:30', results: 4 },
    { keyword: '项目分析-氮化铝陶瓷基板产业化', type: '项目分析', time: '2026-06-08 15:00', results: 5 },
    { keyword: '企业深度分析-杭州启明医疗器械股份有限公司', type: '企业深度分析', time: '2026-06-07 09:00', results: 12 },
  ];

  const DEMAND_NODES = ['需求提交', '受理', '分配', '处理', '沟通确认', '完成'];
  const SEGMENT_COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];
  const NODE_COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

  const demandDetail1 = {
    id: 'HJ201606110021',
    subject: '三层复合小口径血管支架及其制备技术',
    client: '杭州启明医疗器械股份有限公司',
    type: '找技术',
    status: '已分配',
    initTime: '2026-06-11',
    deadline: '⚠ 剩余8h',
    activeNode: 2,
    feedback: '已通过技术经理人联系 XXXXX公司，请耐心等待后续沟通',
    feedbackColor: 'bg-amber-50 border-amber-200 text-amber-800',
  };
  const demandDetail2 = {
    id: 'HJ202606150003',
    subject: '机器人控制算法首席科学家',
    client: '杭州宇树科技',
    type: '找人才',
    status: '已分配',
    initTime: '2026-06-14',
    deadline: '剩余1天',
    activeNode: 2,
    feedback: '已安排行业专家进行初步沟通，预计2个工作日内反馈',
    feedbackColor: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const renderDemandCard = (d: typeof demandDetail1) => (
    <div className="mt-4 border border-slate-200 shadow-xs">
      <div className="px-8 py-6 space-y-6">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">内容摘要</p>
          <p className="text-base font-black text-slate-800 leading-snug">{d.subject}</p>
        </div>
        <hr className="border-slate-100" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">类型</span>
            <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
              d.type === '找技术' ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'
            }`}>{d.type}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">状态</span>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">{d.status}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">发起时间</span>
            <span className="text-xs font-semibold text-slate-700">{d.initTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">处理时限</span>
            <span className="text-xs font-bold text-amber-500">{d.deadline}</span>
          </div>
        </div>
        <hr className="border-slate-100" />
        <div>
          <p className="text-sm font-bold text-slate-700 mb-4">流程进度</p>
          <div className="flex items-start mb-1.5">
            {DEMAND_NODES.map((node, i) => (
              <span key={i} className="flex-1 text-center text-sm font-bold" style={{ color: i <= d.activeNode ? NODE_COLORS[i] : '#9CA3AF' }}>
                {node}
              </span>
            ))}
          </div>
          <div className="flex items-center px-1">
            {DEMAND_NODES.map((_, i) => (
              <React.Fragment key={i}>
                <div className="relative flex items-center justify-center shrink-0" style={{ width: 20, height: 20 }}>
                  {i <= d.activeNode ? (
                    <div className={`relative flex items-center justify-center ${i === d.activeNode ? 'ripple-node' : ''}`}
                      style={{ color: NODE_COLORS[d.activeNode] } as React.CSSProperties}>
                      <div className="rounded-full z-10" style={{ width: i === d.activeNode ? 14 : 12, height: i === d.activeNode ? 14 : 12, backgroundColor: NODE_COLORS[i] }} />
                    </div>
                  ) : (
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  )}
                </div>
                {i < 5 && (
                  <div className="flex-1 h-2 rounded-full mx-0.5" style={{ backgroundColor: i < d.activeNode ? SEGMENT_COLORS[i] : '#E5E7EB' }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        <hr className="border-slate-100" />
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">最新反馈</p>
          <div className={`p-4 border rounded-lg ${d.feedbackColor}`}>
            <p className="text-sm">{d.feedback}</p>
          </div>
        </div>
      </div>
      <div className="px-8 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
        <button className="flex items-center gap-1.5 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-600 hover:border-blue-400 cursor-pointer transition-colors bg-white">
          <Upload className="w-4 h-4" />补充资料
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 cursor-pointer transition-colors">
          <MessageCircle className="w-4 h-4" />联系客服
        </button>
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes ripple-ring {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        .ripple-node {
          position: relative;
        }
        .ripple-node::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 2px solid currentColor;
          animation: ripple-ring 1.8s ease-out infinite;
        }
        .ripple-node::after {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 2px solid currentColor;
          animation: ripple-ring 1.8s ease-out 0.6s infinite;
        }
      `}</style>
    <div className="w-full max-w-5xl mx-auto p-6 space-y-6 bg-slate-50/30">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">机构工作台</h1>
        <p className="text-sm text-slate-500 mt-1">事项管理 · 需求填报 · 资料修改 · 搜索记录</p>
      </div>

      {/* Tab card */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold transition-all cursor-pointer border-b-2 -mb-px ${
                  isActive ? 'border-[#0052D9] text-[#0052D9] bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}>
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tab: 事项管理 */}
          {activeTab === 'item_mgmt' && (
            <div className="space-y-8">
              {/* 模块1：最近需求 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0052D9] rounded-full inline-block" />
                  最近需求
                </h3>
                <div className="border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200">
                        {['需求编号', '内容/方向', '客户名称', '类型', '当前状态', '处理时限'].map(h => (
                          <th key={h} className="py-3 px-4 font-bold text-slate-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: 'HJ201606110021', subject: '三层复合小口径血管支架及其制备技术', client: '杭州启明医疗器械股份有限公司', type: '找技术', status: '分配', deadline: '剩余8h' },
                        { id: 'HJ202606150003', subject: '机器人控制算法首席科学家', client: '杭州宇树科技', type: '找人才', status: '分配', deadline: '剩余1天' },
                      ].map(d => (
                        <tr key={d.id} onClick={() => setSelectedDemand(selectedDemand === d.id ? null : d.id)}
                          className={`border-b border-slate-100 hover:bg-slate-50/50 cursor-pointer ${selectedDemand === d.id ? 'bg-blue-50/30' : ''}`}>
                          <td className="py-3 px-4 font-mono text-slate-600 font-semibold">{d.id}</td>
                          <td className="py-3 px-4 font-semibold text-slate-800">{d.subject}</td>
                          <td className="py-3 px-4 text-slate-600">{d.client}</td>
                          <td className="py-3 px-4 text-slate-800">{d.type}</td>
                          <td className="py-3 px-4 text-slate-800">{d.status}</td>
                          <td className="py-3 px-4">
                            <span className={`text-xs font-bold ${d.deadline.includes('h') && !d.deadline.includes('天') ? 'text-red-500' : 'text-amber-500'}`}>
                              {d.deadline}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {selectedDemand === 'HJ201606110021' && renderDemandCard(demandDetail1)}
                {selectedDemand === 'HJ202606150003' && renderDemandCard(demandDetail2)}
              </div>

              {/* 模块2：最近事项 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0052D9] rounded-full inline-block" />
                  最近事项
                </h3>
                <div className="space-y-3">
                  {[
                    { id: 'HJ201606110378', name: '企业深度分析-浙江德汇电子陶瓷有限公司', time: '2026-06-17', type: '企业深度分析', typeColor: 'bg-blue-50 text-blue-700' },
                    { id: 'HJ201606110379', name: '投资分析-碧泰生物 Pre-A 轮', time: '2026-06-17', type: '投资分析', typeColor: 'bg-amber-50 text-amber-700' },
                  ].map(item => (
                    <div key={item.id} className="bg-white border border-slate-200 px-5 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-slate-400 font-bold">{item.id}</span>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{item.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-slate-400">{item.time}</span>
                            <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold ${item.typeColor}`}>{item.type}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 bg-[#0052D9] text-white text-xs font-bold hover:bg-[#0042A9] cursor-pointer transition-colors">下载报告</button>
                        <button onClick={() => setShowProjectTracker(true)} className="px-3 py-1.5 border border-[#0052D9] text-[#0052D9] text-xs font-bold hover:bg-[#F0F5FF] cursor-pointer transition-colors">项目跟踪</button>
                        <button className="px-3 py-1.5 border border-slate-200 text-slate-500 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors">咨询服务</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 模块3：项目推送 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-emerald-500 rounded-full inline-block" />
                  项目推送
                </h3>
                <div className="space-y-3">
                  {[
                    { name: '新能源固态电池项目', party: 'XXXXXX', round: 'A轮融资', tags: '新材料、新能源汽车、新能源电池', pushTime: '2026-06-18', pusher: '火炬中心-XXX' },
                    { name: 'mRNA递送技术专利包转让', party: '浙江大学XXXX', round: '—', tags: '生物医药、基因编辑', pushTime: '2026-06-10', pusher: '火炬中心-XXX' },
                  ].map((proj, i) => (
                    <div key={i} className="bg-white border border-slate-200 px-5 py-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-slate-800">{proj.name}</p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                            <span className="text-xs text-slate-500">项目方：<span className="font-semibold text-slate-700">{proj.party}</span></span>
                            <span className="text-xs text-slate-500">轮次：<span className="font-semibold text-slate-700">{proj.round}</span></span>
                            <span className="text-xs text-slate-500">赛道标签：<span className="font-semibold text-slate-700">{proj.tags}</span></span>
                          </div>
                          <div className="flex items-center gap-x-3 mt-1.5">
                            <span className="text-xs text-slate-500">推送时间：<span className="font-semibold text-slate-700">{proj.pushTime}</span></span>
                            <span className="text-xs text-slate-500">推送人：<span className="font-semibold text-slate-700">{proj.pusher}</span></span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-4">
                          <button className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer transition-colors whitespace-nowrap">感兴趣 联系客服</button>
                          <button className="px-3 py-1.5 border border-slate-200 text-slate-500 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors whitespace-nowrap">不感兴趣</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab: 资源供给 */}
          {activeTab === 'resource_supply' && (
            <div className="space-y-8">
              {/* 1. 基本信息 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#0052D9] rounded-full inline-block" />基本信息
                </h3>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">机构名称</span>
                      <input type="text" defaultValue="XXX股权投资管理有限公司"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">类型</span>
                      <input type="text" defaultValue="投资机构"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">成立时间</span>
                      <input type="text" defaultValue="2006-03-21"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">官网</span>
                      <input type="text" defaultValue="www.qiming.com"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">简介</span>
                      <input type="text" defaultValue="专注挖掘医疗项目潜力，覆盖生物医药、先进材料等领域"
                        className="flex-1 text-sm text-slate-700 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">联系人</span>
                      <input type="text" defaultValue="王XX"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 w-20 shrink-0">联系方式</span>
                      <input type="text" defaultValue="13953937266"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. 行业赛道 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#8B5CF6] rounded-full inline-block" />行业赛道
                </h3>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">关注行业</span>
                    {['医疗', '生物医药', '先进材料'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">投资/服务阶段</span>
                    {['种子期', 'A轮', 'B轮', '成长期', '成熟期'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 shrink-0">投资规模</span>
                      <input type="text" defaultValue="500万-2000万"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 shrink-0">管理资本总量</span>
                      <input type="text" defaultValue="50亿"
                        className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">项目代表</span>
                    {['深兰科技', '贝达药业', '华熙生物'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                </div>
              </div>

              {/* 3. 技术与能力 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-cyan-500 rounded-full inline-block" />技术与能力
                </h3>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">研究方向</span>
                    {['新能源电池方向', '电池系统管理与智能运维'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">实验平台</span>
                    {['材料合成与表征实验室', '电化学测试与分析中心'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 block mb-2">可合作内容 <span className="text-slate-400 font-normal">（勾选后填写内容）</span></span>
                    <div className="space-y-2">
                      {[
                        { tag: '关键技术联合攻关', detail: '针对高比能材料、固态电解质、极速充电、热安全防控等"卡脖子"难题，设立企业联合实验室或技术开发项目。' },
                        { tag: '专利成果转化与许可', detail: '寻求企业合作进行中试放大与产业化落地。' },
                        { tag: '人才联合培养与输送', detail: '建立研究生联合培养基地。' },
                        { tag: '联合申报重大科研项目', detail: '' },
                        { tag: '检测与标准共建', detail: '' },
                        { tag: '其他技术合作', detail: '' },
                      ].map((coop, i) => {
                        const isChecked = checkedCoopItems[i];
                        return (
                        <div key={i} className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-start gap-3">
                          <span onClick={() => setCheckedCoopItems(prev => prev.map((v, idx) => idx === i ? !v : v))}
                            className={`w-5 h-5 rounded-sm border-2 flex items-center justify-center shrink-0 mt-0.5 cursor-pointer text-[10px] font-bold transition-colors ${isChecked ? 'border-[#0052D9] bg-[#0052D9] text-white' : 'border-slate-300 bg-white text-transparent hover:border-[#0052D9]'}`}>
                            {isChecked ? '✔' : ''}
                          </span>
                          <div className="flex-1">
                            <span className="text-xs font-bold text-[#0052D9] bg-[#F0F5FF] px-2 py-0.5 rounded-sm">{coop.tag}</span>
                            <input type="text" defaultValue={coop.detail} disabled={!isChecked}
                              className={`w-full mt-1.5 text-xs bg-transparent outline-hidden px-1 py-0.5 border-b border-transparent ${isChecked ? 'text-slate-600 hover:border-slate-300 focus:border-[#0052D9]' : 'text-slate-300 cursor-not-allowed'}`} />
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. 团队与经理人 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-emerald-500 rounded-full inline-block" />团队介绍
                </h3>
                <div className="space-y-3">
                  {[
                    { name: '邝XX', title: '创始合伙人', field: '生物医药/企业服务', desc: '20年投资经验，主导过XX项目' },
                    { name: '齐XX', title: '轮值投委会主席', field: '新材料/智能制造', desc: '曾任中银国际证券投资银行部主管，瑞银证券投资银行部董事总经理' },
                  ].map((m, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#0052D9]/10 text-[#0052D9] flex items-center justify-center text-sm font-bold">
                          {m.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <input type="text" defaultValue={m.name}
                              className="text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5 w-16" />
                            <span className="text-xs text-slate-400">|</span>
                            <input type="text" defaultValue={m.title}
                              className="text-xs text-slate-600 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5 flex-1" />
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-bold text-slate-400">领域</span>
                            <input type="text" defaultValue={m.field}
                              className="text-xs text-slate-600 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5 flex-1" />
                          </div>
                        </div>
                        <button className="text-xs text-slate-400 hover:text-red-500 cursor-pointer">✕</button>
                      </div>
                      <div className="flex items-center gap-2 ml-13">
                        <span className="text-xs font-bold text-slate-400 shrink-0">简介</span>
                        <input type="text" defaultValue={m.desc}
                          className="flex-1 text-xs text-slate-600 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-3 border border-dashed border-slate-300 rounded-lg text-xs text-slate-400 hover:text-[#0052D9] hover:border-[#0052D9] cursor-pointer transition-colors bg-slate-50">
                    + 添加团队成员
                  </button>
                </div>
              </div>

              {/* 4. 服务产品与案例 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-amber-500 rounded-full inline-block" />服务产品与案例
                </h3>
                <div className="space-y-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 w-20 shrink-0">服务名称</span>
                        <input type="text" defaultValue="天使轮、A轮融资顾问"
                          className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 w-20 shrink-0">类型</span>
                        <input type="text" defaultValue="资金支持"
                          className="flex-1 text-sm font-bold text-slate-800 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                      </div>
                      <div className="flex items-center gap-2 col-span-2">
                        <span className="text-xs font-bold text-slate-500 w-20 shrink-0">描述</span>
                        <input type="text" defaultValue="为硬科技企业提供A轮领投服务，覆盖尽调、估值、交易架构等全流程"
                          className="flex-1 text-sm text-slate-700 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#0052D9] outline-hidden px-1 py-0.5" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 shrink-0">成功案例</span>
                      <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        XX半导体 2025年A轮融资3000万
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                      <input type="text" placeholder="+ 添加案例" className="w-36 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                    </div>
                  </div>
                  <button className="w-full py-3 border border-dashed border-slate-300 rounded-lg text-xs text-slate-400 hover:text-[#0052D9] hover:border-[#0052D9] cursor-pointer transition-colors bg-slate-50">
                    + 添加服务产品
                  </button>
                </div>
              </div>

              {/* 5. 匹配偏好与推送规则 */}
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-rose-500 rounded-full inline-block" />匹配偏好与推送规则
                </h3>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
                  <div>
                    <span className="text-xs font-bold text-slate-500 block mb-2">档案可见性</span>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-lg cursor-pointer text-xs font-bold text-emerald-700">
                        <input type="radio" name="visibility" defaultChecked className="accent-emerald-600" /> ✅ 公开，接受平台推荐
                      </label>
                      <label className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg cursor-pointer text-xs font-bold text-slate-500">
                        <input type="radio" name="visibility" className="accent-slate-400" /> ❌ 仅用于内部匹配
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 shrink-0">每日推送上限</span>
                      <div className="flex items-center gap-1">
                        <input type="text" defaultValue="5"
                          className="w-12 text-center text-sm font-bold text-slate-800 bg-white border border-slate-200 rounded-lg outline-hidden focus:border-[#0052D9] px-1 py-1" />
                        <span className="text-xs text-slate-400">条/天</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 shrink-0">最小项目规模</span>
                      <div className="flex items-center gap-1">
                        <input type="text" defaultValue="500"
                          className="w-20 text-center text-sm font-bold text-slate-800 bg-white border border-slate-200 rounded-lg outline-hidden focus:border-[#0052D9] px-1 py-1" />
                        <span className="text-xs text-slate-400">万</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-500 shrink-0">偏好地区</span>
                    {['长三角', '京津冀', '粤港澳'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        {tag}
                        <button className="text-slate-400 hover:text-red-500 cursor-pointer text-[10px]">✕</button>
                      </span>
                    ))}
                    <input type="text" placeholder="+ 添加" className="w-20 text-xs px-2 py-1 border border-dashed border-slate-300 rounded-lg outline-hidden focus:border-[#0052D9] bg-transparent" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-500 shrink-0">自动接受匹配</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                        <input type="radio" name="autoMatch" defaultChecked className="accent-emerald-600" />
                        <span className="text-emerald-600">✅ 开启</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                        <input type="radio" name="autoMatch" className="accent-slate-400" />
                        <span className="text-slate-400">❌ 关闭</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-xs rounded-lg cursor-pointer transition-colors">
                  保存所有修改
                </button>
              </div>
            </div>
          )}

          {/* Tab: 需求填报 */}
          {activeTab === 'req_form' && (
            reqSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto"><CheckCircle className="w-6 h-6" /></div>
                <h4 className="text-sm font-black text-slate-900">需求提交成功</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">火炬AI服务专员将在1个工作日内与您联系。</p>
              </div>
            ) : (
              <form onSubmit={handleRequirementSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">需求方向 <span className="text-red-500">*</span></label>
                  <input type="text" value={reqForm.direction} onChange={e => setReqForm(prev => ({ ...prev, direction: e.target.value }))}
                    placeholder="如：用于心血管植介入器械的先进材料及核心零部件" required
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">具体技术痛点</label>
                  <textarea value={reqForm.painPoints} onChange={e => setReqForm(prev => ({ ...prev, painPoints: e.target.value }))}
                    placeholder="1. 瓣叶材料长期抗钙化与耐久性不足；2. 可调弯输送系统的精准控制..."
                    rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">期望成果形式</label>
                  <div className="flex flex-wrap gap-2">
                    {['联合研发', '技术转让', '专利授权', '样品/样机', '测试报告','批量采购'].map(opt => (
                      <button key={opt} type="button" onClick={() => toggleMultiSelect('expectedOutcome', opt)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all ${reqForm.expectedOutcome.includes(opt) ? 'bg-[#0052D9] border-[#0052D9] text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-[#0052D9]'}`}>{opt}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">所需人才/团队类型</label>
                  <input type="text" value={reqForm.talentNeeded} onChange={e => setReqForm(prev => ({ ...prev, talentNeeded: e.target.value }))}
                    placeholder="如：高分子材料、生物工程方向的博士或科研团队"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">已有基础</label>
                  <textarea value={reqForm.existingBasis} onChange={e => setReqForm(prev => ({ ...prev, existingBasis: e.target.value }))}
                    placeholder="如：公司已掌握瓣膜预制品、压缩装置、锁合机构等多项技术..."
                    rows={2} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">希望对接的机构类型</label>
                  <div className="flex flex-wrap gap-2">
                    {['高校/研究院', '材料企业', '临床医院', '检测机构', '投资方'].map(opt => (
                      <button key={opt} type="button" onClick={() => toggleMultiSelect('targetInstitution', opt)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all ${reqForm.targetInstitution.includes(opt) ? 'bg-[#0052D9] border-[#0052D9] text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-[#0052D9]'}`}>{opt}</button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">联系人 <span className="text-red-500">*</span></label>
                    <input type="text" value={reqForm.contactPerson} onChange={e => setReqForm(prev => ({ ...prev, contactPerson: e.target.value }))}
                      placeholder="如：张经理" required
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">联系电话 <span className="text-red-500">*</span></label>
                    <input type="text" value={reqForm.contactPhone} onChange={e => setReqForm(prev => ({ ...prev, contactPhone: e.target.value }))}
                      placeholder="如：13812345678" required
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                  </div>
                </div>
                <div className="flex justify-end pt-1">
                  <button type="submit" className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-xs rounded-lg cursor-pointer transition-colors flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5" />提交需求
                  </button>
                </div>
              </form>
            )
          )}

          {/* Tab: 修改资料 */}
          {activeTab === 'edit_profile' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">机构名称</label>
                <div className="px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-600 bg-slate-50 font-medium">
                  心脏大血管外科微创诊疗湖北省工程研究中心
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">机构地址</label>
                <input type="text"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">机构简介</label>
                <textarea rows={4}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">联系人</label>
                  <input type="text"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">联系电话</label>
                  <input type="text"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                </div>
              </div>
              <div className="flex justify-end pt-1">
                <button className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-xs rounded-lg cursor-pointer transition-colors">
                  保存资料
                </button>
              </div>
            </div>
          )}

          {/* Tab: 搜索记录 */}
          {activeTab === 'search_records' && (
            <div>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50">
                    <th className="py-2.5 px-4 font-bold text-slate-500">搜索关键词</th>
                    <th className="py-2.5 px-4 font-bold text-slate-500">分析类型</th>
                    <th className="py-2.5 px-4 font-bold text-slate-500">搜索时间</th>
                    <th className="py-2.5 px-4 font-bold text-slate-500 text-right">匹配结果数</th>
                  </tr>
                </thead>
                <tbody>
                  {searchRecords.map((rec, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-semibold text-slate-800">{rec.keyword}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold ${
                          rec.type === '项目分析' ? 'bg-emerald-50 text-emerald-700' :
                          rec.type === '企业深度分析' ? 'bg-blue-50 text-blue-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>{rec.type}</span>
                      </td>
                      <td className="py-3 px-4 text-slate-400 font-mono">{rec.time}</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-800">{rec.results}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {/* 项目跟踪弹窗 */}
        {showProjectTracker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
            <div className="w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
                <h3 className="text-base font-black text-slate-900">项目跟踪 — 碧泰生物</h3>
                <button onClick={() => setShowProjectTracker(false)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <svg className="w-5 h-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* 项目概览 */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                  <h4 className="text-sm font-black text-slate-800 mb-3">项目概览</h4>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div><span className="text-xs text-slate-400">企业</span><p className="font-bold text-slate-800 mt-0.5">碧泰生物</p></div>
                    <div><span className="text-xs text-slate-400">行业</span><p className="font-bold text-slate-800 mt-0.5">生物医药</p></div>
                    <div><span className="text-xs text-slate-400">中心客服（机构）</span><p className="font-bold text-slate-800 mt-0.5">张经理</p></div>
                    <div><span className="text-xs text-slate-400">最新动态</span><p className="font-bold text-amber-600 mt-0.5">已触达企业，近期进行产线考察和线下沟通</p></div>
                  </div>
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-700">
                    💡 火炬中心平台可以在以下各流程中提供咨询服务
                  </div>
                  {/* 流程节点条 */}
                  <div className="flex items-center justify-center mt-4 py-3">
                    {['触达', '沟通', '考察', '技术评审', '签约', '投后'].map((n, i) => (
                      <React.Fragment key={n}>
                        <span className="text-sm font-bold text-[#0052D9] bg-[#E8F0FE] border border-[#0052D9]/20 px-5 py-2.5">{n}</span>
                        {i < 5 && <span className="text-slate-400 text-lg font-bold mx-8">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* 动态记录 + 火炬服务 两栏 */}
                <div className="grid grid-cols-3 gap-6">
                  {/* 左侧：动态记录表单 */}
                  <div className="col-span-2 space-y-4">
                    <h4 className="text-sm font-black text-slate-800">添加动态记录</h4>
                    <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-500 shrink-0">事件类型</span>
                        <select className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-hidden focus:border-[#0052D9]">
                          {['电话沟通', '线下拜访', '会议研讨', '文件往来', '技术审核', '签约/付款', '宣传推广', '内部研讨', '其他'].map(t => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-500 shrink-0">标题</span>
                        <input type="text" placeholder="请输入标题"
                          className="flex-1 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-hidden focus:border-[#0052D9]" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-500 block mb-1">详细内容</span>
                        <textarea rows={3}
                          className="w-full text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-hidden focus:border-[#0052D9] resize-y" />
                        <div className="flex items-center justify-between mt-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500 hover:text-[#0052D9] cursor-pointer">📎 上传文件</span>
                            <span className="text-xs text-slate-500 hover:text-[#0052D9] cursor-pointer">📷 照片</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button className="px-4 py-1.5 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">保存发布</button>
                      </div>
                    </div>

                    {/* 记录列表 */}
                    <h4 className="text-sm font-black text-slate-800 pt-2">历史记录</h4>
                    <div className="space-y-2">
                      {[
                        { type: '线下拜访', time: '2026-06-18 15:30', agent: '', content: '参观GMP车间，企业拥有完整的生物制剂生产线，设备状态良好...' },
                        { type: '文件往来', time: '2026-06-17 10:00', agent: '', content: '已接受《项目商业计划书》，产品管线覆盖肿瘤免疫治疗4个在研品种...' },
                        { type: '电话沟通', time: '2026-06-15 14:20', agent: '张经理', content: '与企业实控人就估值区间进行了初步沟通...' },
                      ].map((rec, i) => (
                        <div key={i} className="bg-white border border-slate-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-slate-400">{rec.time}</span>
                            {rec.agent && <span className="text-xs text-slate-400">({rec.agent})</span>}
                            <span className="text-xs font-bold text-slate-700 ml-1">【{rec.type}】</span>
                          </div>
                          <p className="text-sm text-slate-700">{rec.content}</p>
                          <button className="text-[10px] text-[#0052D9] font-bold hover:underline mt-1 cursor-pointer">[详情]</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 右侧：火炬服务 */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-black text-slate-800">火炬平台服务</h4>
                    <div className="space-y-2">
                      {[
                        { step: '① 触达', desc: '提供《企业背调简表》《产业市场分析报告》、协助触达企业高管等。' },
                        { step: '② 沟通', desc: '提供《投资条款清单（TS）》参考模板、行业赛道分析数据、包。' },
                        { step: '③ 考察', desc: '提供《技术/财务尽调清单》、《现场考察记录标准化表格》。' },
                        { step: '④ 技术审核', desc: '调动火炬专家库（高校/研究院）进行技术先进性评审，出具《第三方技术评估意见书》。' },
                        { step: '⑤ 签约', desc: '提供《投资协议》法务审核服务（火炬合作律所）、签约仪式策划/场地。' },
                        { step: '⑥ 投后', desc: '提供火炬公众号/合作媒体发稿、对接后续政策补贴、项目申报通道。' },
                      ].map((svc, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                          <p className="text-xs font-bold text-[#0052D9]">{svc.step}</p>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{svc.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
    </>
  );
}
