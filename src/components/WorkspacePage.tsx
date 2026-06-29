/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Award,
  ScrollText,
  Code2,
  FileText,
  Save,
  Edit3,
  Send,
  Clock,
  CheckCircle,
  Plus,
  X,
  Trash2,
  Sparkles,
  MessageCircle,
  Upload,
} from 'lucide-react';

interface ProductItem { name: string; description: string; }
interface HonorItem { name: string; year: string; }
interface PatentItem { number: string; name: string; date: string; }
interface CopyrightItem { number: string; name: string; date: string; }

interface WorkspacePageProps {
  companyName: string;
  searchHistory?: string[];
  initialTab?: TabId;
}

type TabId = 'demand_pool' | 'profile' | 'requirement' | 'history';

function AddModal({ open, title, fields, onSave, onClose }: {
  open: boolean; title: string;
  fields: { label: string; key: string; placeholder?: string }[];
  onSave: (data: Record<string, string>) => void;
  onClose: () => void;
}) {
  const [data, setData] = useState<Record<string, string>>({});
  if (!open) return null;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(data);
    setData({});
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E5E7EB]">
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
          <h4 className="text-sm font-bold text-slate-800">{title}</h4>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          {fields.map(f => (
            <div key={f.key} className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">{f.label}</label>
              <input type="text" value={data[f.key] || ''} onChange={e => setData(prev => ({ ...prev, [f.key]: e.target.value }))}
                placeholder={f.placeholder} required
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
            </div>
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-500 text-xs font-semibold rounded-lg cursor-pointer hover:bg-slate-50">取消</button>
            <button type="submit" className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">确认添加</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function WorkspacePage({ companyName, searchHistory = [], initialTab = 'profile' }: WorkspacePageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('demand_pool');
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Basic info
  const [basicInfo, setBasicInfo] = useState({
    contactPerson: '王科技', contactPhone: '13858000888',
    contactEmail: 'venus@venusmedtech.com', address: '浙江省杭州市滨江区江陵路88号2幢3楼311室'
  });

  // Addable items
  const [products, setProducts] = useState<ProductItem[]>([
    { name: 'VenusA-Valve', description: '经导管主动脉瓣膜系统' },
    { name: 'VenusP-Valve', description: '经导管肺动脉瓣膜系统' },
    { name: 'Cardiovalve', description: '经导管二尖瓣置换系统' },
  ]);
  const [honors, setHonors] = useState<HonorItem[]>([
    { name: '专精特新小巨人企业', year: '2023' },
    { name: '浙江省制造业单项冠军培育企业', year: '2023' },
  ]);
  const [patents, setPatents] = useState<PatentItem[]>([
    { number: 'CN202610312935.6', name: '一种引导人工植入物形变的压握套装', date: '2025-01-15' },
  ]);
  const [copyrights, setCopyrights] = useState<CopyrightItem[]>([
    { number: '2024SR0999964', name: '启明医疗仓库管理系统', date: '2024-07-15' },
  ]);
  const [modal, setModal] = useState<{ type: 'product' | 'honor' | 'patent' | 'copyright' } | null>(null);

  // Requirements
  const [reqForm, setReqForm] = useState({
    direction: '', painPoints: '', expectedOutcome: [] as string[],
    talentNeeded: '', existingBasis: '', targetInstitution: [] as string[],
    contactPerson: '', contactPhone: '',
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);
  const [showAchievementPanel, setShowAchievementPanel] = useState(false);

  const handleSave = () => { setIsEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2000); };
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
  const addItem = (type: string, data: Record<string, string>) => {
    switch (type) {
      case 'product': setProducts(prev => [...prev, { name: data.name, description: data.description }]); break;
      case 'honor': setHonors(prev => [...prev, { name: data.name, year: data.year }]); break;
      case 'patent': setPatents(prev => [...prev, { number: data.number, name: data.name, date: data.date }]); break;
      case 'copyright': setCopyrights(prev => [...prev, { number: data.number, name: data.name, date: data.date }]); break;
    }
  };
  const removeItem = (type: string, index: number) => {
    switch (type) {
      case 'product': setProducts(prev => prev.filter((_, i) => i !== index)); break;
      case 'honor': setHonors(prev => prev.filter((_, i) => i !== index)); break;
      case 'patent': setPatents(prev => prev.filter((_, i) => i !== index)); break;
      case 'copyright': setCopyrights(prev => prev.filter((_, i) => i !== index)); break;
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: 'demand_pool', label: '需求池', icon: Sparkles },
    { id: 'profile', label: '修改企业资料', icon: Edit3 },
    { id: 'requirement', label: '需求填报', icon: Send },
    { id: 'history', label: '搜索记录', icon: Clock },
  ];

  const DEMAND_NODES = ['需求提交', '受理', '分配', '处理', '沟通确认', '完成'];

  // Segment color palette: 6 nodes → 5 segments
  const SEGMENT_COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];
  // Node colors: 6 nodes
  const NODE_COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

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
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">用户工作台</h1>
        <p className="text-sm text-slate-500 mt-1">当前企业：<strong className="text-[#0052D9]">{companyName}</strong></p>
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

        {/* Tab content */}
        <div className="p-6">
          {/* Tab: Demand Pool */}
          {activeTab === 'demand_pool' && (
            <div className="space-y-4">
              {/* 为您推荐 */}
              <div className="bg-slate-50 border border-slate-200 px-6 py-5">
                <h3 className="text-sm font-black text-slate-800 mb-1">为您推荐</h3>
                <p className="text-xs text-slate-400 mb-4">根据您的历史搜索，自动为您推荐：</p>
                <div className="space-y-3">
                  {/* 成果推荐 */}
                  <div className="bg-white border border-slate-200 px-5 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-slate-800">原创新型抗钙化耐久性介入主动脉瓣膜研发</p>
                        <div className="flex items-center gap-x-3 mt-2">
                          <span className="text-xs text-slate-500">标签：<span className="font-semibold text-slate-700">瓣膜材料 生物医药</span></span>
                          <span className="text-xs text-slate-500">推送时间：<span className="font-semibold text-slate-700">2026-06-12</span></span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-4">
                        <button className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer transition-colors whitespace-nowrap">感兴趣 联系客服</button>
                        <button className="px-3 py-1.5 border border-slate-200 text-slate-500 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors whitespace-nowrap">不感兴趣</button>
                      </div>
                    </div>
                  </div>
                  {/* 专家推荐 */}
                  <div className="bg-white border border-slate-200 px-5 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-slate-800">章XX</p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                          <span className="text-xs text-slate-500">机构：<span className="font-semibold text-slate-700">XX医院</span></span>
                          <span className="text-xs text-slate-500">研究成果：<span className="font-semibold text-slate-700">人工心脏瓣膜的临床应用与改进、无源植介入器械微创化技术革新</span></span>
                        </div>
                        <div className="flex items-center gap-x-3 mt-1.5">
                          <span className="text-xs text-slate-500">标签：<span className="font-semibold text-slate-700">瓣膜材料 生物医药</span></span>
                          <span className="text-xs text-slate-500">推送时间：<span className="font-semibold text-slate-700">2026-06-13</span></span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-4">
                        <button className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer transition-colors whitespace-nowrap">感兴趣 联系客服</button>
                        <button className="px-3 py-1.5 border border-slate-200 text-slate-500 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors whitespace-nowrap">不感兴趣</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                {/* Card 1 */}
                <div className="bg-white border border-slate-200 shadow-xs">
                  {/* Header: 需求编号 */}
                  <div className="px-8 py-4 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">需求编号：<span className="text-slate-700 font-mono">HJ201606110021</span></span>
                  </div>
                  <div className="px-8 py-6 space-y-6">
                    {/* 内容摘要 */}
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">内容摘要</p>
                      <p className="text-base font-black text-slate-800 leading-snug">
                        三层复合小口径血管支架及其制备技术
                      </p>
                    </div>

                    <hr className="border-slate-100" />

                    {/* Row 1: 类型 — 状态 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">类型</span>
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold">找技术</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">状态</span>
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold">已分配</span>
                      </div>
                    </div>

                    {/* Row 2: 发起时间 — 处理时限 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">发起时间</span>
                        <span className="text-xs font-semibold text-slate-700">2026-06-11</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">处理时限</span>
                        <span className="text-xs font-bold text-amber-500">⚠ 剩余23h</span>
                      </div>
                    </div>

                    <hr className="border-slate-100" />

                    {/* 流程进度 */}
                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-4">流程进度</p>
                      {/* Node labels */}
                      <div className="flex items-start mb-1.5">
                        {DEMAND_NODES.map((node, i) => (
                          <span key={i} className="flex-1 text-center text-sm font-bold" style={{ color: i <= 4 ? NODE_COLORS[i] : '#9CA3AF' }}>
                            {node}
                          </span>
                        ))}
                      </div>
                      {/* Bar + Nodes */}
                      <div className="flex items-center px-1">
                        {DEMAND_NODES.map((_, i) => (
                          <React.Fragment key={i}>
                            {/* Node */}
                            <div className="relative flex items-center justify-center shrink-0" style={{ width: 20, height: 20 }}>
                              {i <= 4 ? (
                                <div className={`relative flex items-center justify-center ${i === 4 ? 'ripple-node' : ''}`}
                                  style={{ color: NODE_COLORS[4] } as React.CSSProperties}>
                                  <div className="rounded-full z-10" style={{ width: i === 4 ? 14 : 12, height: i === 4 ? 14 : 12, backgroundColor: NODE_COLORS[i] }} />
                                </div>
                              ) : (
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                              )}
                            </div>
                            {/* Segment */}
                            {i < 5 && (
                              <div className="flex-1 h-2 rounded-full mx-0.5" style={{ backgroundColor: i < 4 ? SEGMENT_COLORS[i] : '#E5E7EB' }} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <hr className="border-slate-100" />

                    {/* 信息条 */}
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">最新信息</p>
                      <button onClick={() => setShowAchievementPanel(true)}
                        className="w-full text-left p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors group">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-blue-800">查看推荐成果与备选方案联系方式</span>
                          <span className="text-xs text-blue-500 group-hover:text-blue-700 transition-colors">展开详情 →</span>
                        </div>
                        <p className="text-xs text-blue-600 mt-1">已匹配 1 项推荐成果，3 项备选方案</p>
                      </button>
                    </div>
                  </div>

                  {/* 操作按钮 */}
                  <div className="px-8 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <button className="flex items-center gap-1.5 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-semibold text-slate-600 hover:text-blue-600 hover:border-blue-400 cursor-pointer transition-colors bg-white">
                      <Upload className="w-4 h-4" />补充资料
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 cursor-pointer transition-colors">
                      <MessageCircle className="w-4 h-4" />联系客服
                    </button>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white border border-slate-200 shadow-xs">
                  {/* Header: 需求编号 */}
                  <div className="px-8 py-4 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">需求编号：<span className="text-slate-700 font-mono">HJ201606120001</span></span>
                  </div>
                  <div className="px-8 py-6 space-y-6">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">内容摘要</p>
                      <p className="text-base font-black text-slate-800 leading-snug">
                        尖兵领雁项目申报咨询
                      </p>
                    </div>

                    <hr className="border-slate-100" />

                    {/* Row 1: 类型 — 状态 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">类型</span>
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">找政策</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">状态</span>
                        <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold">处理中</span>
                      </div>
                    </div>

                    {/* Row 2: 发起时间 — 处理时限 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">发起时间</span>
                        <span className="text-xs font-semibold text-slate-700">2026-06-12</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500">处理时限</span>
                        <span className="text-xs font-bold text-red-500">⚠ 剩余8h</span>
                      </div>
                    </div>

                    <hr className="border-slate-100" />

                    {/* 流程进度 */}
                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-4">流程进度</p>
                      <div className="flex items-start mb-1.5">
                        {DEMAND_NODES.map((node, i) => (
                          <span key={i} className="flex-1 text-center text-sm font-bold" style={{ color: i <= 3 ? NODE_COLORS[i] : '#9CA3AF' }}>
                            {node}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center px-1">
                        {DEMAND_NODES.map((_, i) => (
                          <React.Fragment key={i}>
                            <div className="relative flex items-center justify-center shrink-0" style={{ width: 20, height: 20 }}>
                              {i <= 3 ? (
                                <div className={`relative flex items-center justify-center ${i === 3 ? 'ripple-node' : ''}`}
                                  style={{ color: NODE_COLORS[3] } as React.CSSProperties}>
                                  <div className="rounded-full z-10" style={{ width: i === 3 ? 14 : 12, height: i === 3 ? 14 : 12, backgroundColor: NODE_COLORS[i] }} />
                                </div>
                              ) : (
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                              )}
                            </div>
                            {i < 5 && (
                              <div className="flex-1 h-2 rounded-full mx-0.5" style={{ backgroundColor: i < 3 ? SEGMENT_COLORS[i] : '#E5E7EB' }} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <hr className="border-slate-100" />

                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">最新反馈</p>
                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-sm text-amber-800">已指定专属顾问，24小时内与您联系</p>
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
              </div>
            </div>
          )}

          {/* Tab: Profile */}
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="flex items-center justify-end gap-2">
                {saved && <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" />保存成功</span>}
                {isEditing ? (
                  <button onClick={handleSave} className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-xs rounded-lg cursor-pointer transition-colors flex items-center gap-1.5">
                    <Save className="w-3.5 h-3.5" />提交保存
                  </button>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="px-4 py-2 border border-slate-200 text-slate-600 hover:text-[#0052D9] hover:border-[#0052D9] font-semibold text-xs rounded-lg cursor-pointer transition-colors flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5" />编辑资料
                  </button>
                )}
              </div>

              {/* Basic fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {([
                  { label: '联系人', key: 'contactPerson' as const, icon: Building2 },
                  { label: '联系电话', key: 'contactPhone' as const, icon: Phone },
                  { label: '联系邮箱', key: 'contactEmail' as const, icon: Mail },
                  { label: '企业地址', key: 'address' as const, icon: MapPin },
                ]).map(f => {
                  const Icon = f.icon;
                  return (
                    <div key={f.key} className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"><Icon className="w-3.5 h-3.5 text-slate-400" />{f.label}</label>
                      {isEditing ? (
                        <input type="text" value={basicInfo[f.key]} onChange={e => setBasicInfo(prev => ({ ...prev, [f.key]: e.target.value }))}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
                      ) : (
                        <p className="text-xs text-slate-700 font-medium bg-slate-50 rounded-lg px-3 py-2 min-h-[36px] flex items-center">{basicInfo[f.key] || <span className="text-slate-400">未填写</span>}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Addable list sections */}
              {([
                { label: '主营产品', icon: FileText, type: 'product' as const, items: products, itemLabel: (i: ProductItem) => i.name, itemSub: (i: ProductItem) => i.description },
                { label: '荣誉资质', icon: Award, type: 'honor' as const, items: honors, itemLabel: (i: HonorItem) => i.name, itemSub: (i: HonorItem) => i.year },
                { label: '核心专利', icon: ScrollText, type: 'patent' as const, items: patents, itemLabel: (i: PatentItem) => `${i.number} ${i.name}`, itemSub: (i: PatentItem) => i.date },
                { label: '软件著作权', icon: Code2, type: 'copyright' as const, items: copyrights, itemLabel: (i: CopyrightItem) => `${i.number} ${i.name}`, itemSub: (i: CopyrightItem) => i.date },
              ]).map(section => {
                const SIcon = section.icon;
                return (
                  <div key={section.type} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500"><SIcon className="w-3.5 h-3.5 text-slate-400" />{section.label}</label>
                      {isEditing && (
                        <button onClick={() => setModal({ type: section.type })} className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-[#0052D9] hover:bg-[#F0F5FF] rounded-lg cursor-pointer transition-colors">
                          <Plus className="w-3.5 h-3.5" />添加
                        </button>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      {section.items.length === 0 ? (
                        <p className="text-xs text-slate-400 bg-slate-50 rounded-lg px-3 py-2">暂无数据</p>
                      ) : section.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2 text-xs">
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-slate-700 truncate">{section.itemLabel(item as any)}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">{section.itemSub(item as any)}</p>
                          </div>
                          {isEditing && (
                            <button onClick={() => removeItem(section.type, idx)} className="p-1 text-slate-400 hover:text-red-500 cursor-pointer shrink-0 ml-2">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab: Requirement */}
          {activeTab === 'requirement' && (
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

          {/* Tab: History */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              {([
                { cat: '找企业', color: 'text-[#0052D9]', items: [
                  { text: '杭州五渡科技有限公司', date: '2026/06/03' },
                  { text: '杭州技术转移转化有限公司', date: '2026/06/02' },
                  { text: '杭州阿里巴巴科技有限公司', date: '2026/06/01' },
                ]},
                { cat: '找技术', color: 'text-emerald-600', items: [
                  { text: '三层复合小口径血管支架及其制备技术', date: '2026/06/03' },
                  { text: '聚合物纤维骨架与脱细胞基质构成的杂化血管材料', date: '2026/06/02' },
                  { text: '先进纳米材料创新医疗器械产品', date: '2026/06/01' },
                ]},
                { cat: '找人才', color: 'text-violet-600', items: [
                  { text: '原创新型抗钙化耐久性介入主动脉瓣膜研发', date: '2026/06/03' },
                  { text: '主动脉瓣置换的多元辅助诊疗方案', date: '2026/06/02' },
                ]},
              ]).map(group => (
                <div key={group.cat}>
                  <h4 className={`text-sm font-black ${group.color} mb-2`}>{group.cat}</h4>
                  <div className="flex flex-col gap-1">
                    {group.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-lg text-xs text-slate-600 font-medium">
                        <span className="truncate mr-4">{item.text}</span>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">{item.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Modals */}
      <AddModal open={modal?.type === 'product'} title="添加主营产品"
        fields={[{ label: '产品名称', key: 'name', placeholder: '如：VenusA-Valve' }, { label: '产品简介', key: 'description', placeholder: '如：经导管主动脉瓣膜系统' }]}
        onSave={data => addItem('product', data)} onClose={() => setModal(null)} />
      <AddModal open={modal?.type === 'honor'} title="添加荣誉资质"
        fields={[{ label: '荣誉名称', key: 'name', placeholder: '如：专精特新小巨人企业' }, { label: '获得年份', key: 'year', placeholder: '如：2023' }]}
        onSave={data => addItem('honor', data)} onClose={() => setModal(null)} />
      <AddModal open={modal?.type === 'patent'} title="添加核心专利"
        fields={[{ label: '专利号', key: 'number', placeholder: '如：CN202610312935.6' }, { label: '专利名称', key: 'name', placeholder: '专利名称' }, { label: '申请日期', key: 'date', placeholder: '如：2025-01-15' }]}
        onSave={data => addItem('patent', data)} onClose={() => setModal(null)} />
      <AddModal open={modal?.type === 'copyright'} title="添加软件著作权"
        fields={[{ label: '登记号', key: 'number', placeholder: '如：2024SR0999964' }, { label: '软件名称', key: 'name', placeholder: '软件名称' }, { label: '登记日期', key: 'date', placeholder: '如：2024-07-15' }]}
        onSave={data => addItem('copyright', data)} onClose={() => setModal(null)} />

      {/* 成果匹配弹窗 */}
      {showAchievementPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <h3 className="text-base font-black text-slate-900">成果匹配详情</h3>
              <button onClick={() => setShowAchievementPanel(false)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">需求方向</h4>
                <p className="text-base font-black text-slate-800">三层复合小口径血管支架及其制备技术</p>
              </div>
              <hr className="border-slate-100" />
              <div>
                <h4 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-amber-500 rounded-full inline-block" />成果推荐
                </h4>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm font-bold text-slate-800">原创新型抗钙化耐久性介入主动脉瓣膜研发</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                    <span>南开大学</span>
                    <span>|</span>
                    <span>项目负责人：冷希岗、王志红</span>
                    <span>|</span>
                    <span>联系方式：135XXXXXXXX</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-slate-400 rounded-full inline-block" />成果备选
                </h4>
                <div className="space-y-2">
                  {[
                    { name: '主动脉瓣置换的多元辅助诊疗方案', inst: '北京工业大学', phone: '136XXXXXXXX' },
                    { name: '组织工程异种无支架生物瓣的研制及实验研究', inst: '同济大学', phone: '138XXXXXXXX' },
                    { name: '聚合物纤维骨架增强型体内工程化血管', inst: '南开大学', contact: '孔德领、王恺', phone: '139XXXXXXXX' },
                  ].map((alt, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-lg p-4">
                      <p className="text-sm font-bold text-slate-800">{alt.name}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                        <span>{alt.inst}</span>
                        {alt.contact && <><span>|</span><span>{alt.contact}</span></>}
                        <span>|</span>
                        <span>{alt.phone}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button onClick={() => setShowAchievementPanel(false)} className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">关闭</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
