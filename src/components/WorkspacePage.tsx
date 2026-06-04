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
  Trash2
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

type TabId = 'profile' | 'requirement' | 'history';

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
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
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
    talentNeeded: '', existingBasis: '', targetInstitution: [] as string[], contact: '',
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);

  const handleSave = () => { setIsEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const handleRequirementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.direction.trim() || !reqForm.contact.trim()) return;
    setReqSubmitted(true);
    setTimeout(() => {
      setReqForm({ direction: '', painPoints: '', expectedOutcome: [], talentNeeded: '', existingBasis: '', targetInstitution: [], contact: '' });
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
    { id: 'profile', label: '修改企业资料', icon: Edit3 },
    { id: 'requirement', label: '需求填报', icon: Send },
    { id: 'history', label: '搜索记录', icon: Clock },
  ];

  return (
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
                    {['联合研发', '技术转让', '专利授权', '样品/样机', '测试报告'].map(opt => (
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
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">联系人/方式 <span className="text-red-500">*</span></label>
                  <input type="text" value={reqForm.contact} onChange={e => setReqForm(prev => ({ ...prev, contact: e.target.value }))}
                    placeholder="如：张经理，手机/邮箱 1234567890" required
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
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
    </div>
  );
}
