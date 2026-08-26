/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
  Boxes,
  User,
  History,
  Ban,
  ChevronRight,
  ClipboardCheck,
  Check,
} from 'lucide-react';

interface ProductItem { name: string; description: string; }
interface HonorItem { name: string; year: string; }
interface PatentItem { number: string; name: string; date: string; }
interface CopyrightItem { number: string; name: string; date: string; }

type PublishStatus = '发布中' | '审核中' | '已撤销';

interface PublishRecord {
  id: string;
  type: 'demand' | 'supply';
  title: string;
  date: string;
  status: PublishStatus;
  details: { label: string; value: string }[];
}

const PUBLISH_STATUS: Record<PublishStatus, { color: string; icon: React.ElementType }> = {
  '发布中': { color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle },
  '审核中': { color: 'bg-amber-50 text-amber-700', icon: Clock },
  '已撤销': { color: 'bg-slate-100 text-slate-500', icon: Ban },
};

function formatDate(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

type ReviewStatus = '待审核' | '已通过' | '已驳回';
type ReviewType = 'register' | 'demand' | 'supply';

interface ReviewItem {
  id: string;
  type: ReviewType;
  title: string;
  time: string;
  status: ReviewStatus;
  details: { label: string; value: string }[];
}

const REVIEW_STATUS: Record<ReviewStatus, { color: string; icon: React.ElementType }> = {
  '待审核': { color: 'bg-amber-50 text-amber-700', icon: Clock },
  '已通过': { color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle },
  '已驳回': { color: 'bg-slate-100 text-slate-500', icon: Ban },
};

const REVIEW_TYPE: Record<ReviewType, { label: string; color: string; icon: React.ElementType }> = {
  register: { label: '用户注册', color: 'bg-blue-50 text-blue-700', icon: User },
  demand: { label: '需求填报', color: 'bg-violet-50 text-violet-700', icon: Send },
  supply: { label: '资源供给', color: 'bg-emerald-50 text-emerald-700', icon: Boxes },
};

interface WorkspacePageProps {
  companyName: string;
  searchHistory?: string[];
  initialTab?: TabId;
}

type TabId = 'profile' | 'requirement' | 'resource_supply' | 'publish_history' | 'review' | 'history';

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

function DetailDrawer({ title, onClose, children, footer }: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col drawer-slide-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <h3 className="text-base font-black text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-5">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-slate-100 shrink-0 flex items-center justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

function MetaBadge({ icon: Icon, color, children }: { icon: React.ElementType; color: string; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${color}`}>
      <Icon className="w-3 h-3" />{children}
    </span>
  );
}

export function WorkspacePage({ companyName, searchHistory = [], initialTab = 'profile' }: WorkspacePageProps) {
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // 外部请求切换标签（如首页「发布需求」→ 需求填报）时跟随
  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  // Basic info
  const [basicInfo, setBasicInfo] = useState({
    companyFullName: companyName,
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

  // 发布记录
  const [publishRecords, setPublishRecords] = useState<PublishRecord[]>([
    { id: 'FB20260805001', type: 'demand', title: '三层复合小口径血管支架及其制备技术', date: '2026-08-05', status: '发布中', details: [
      { label: '需求方向', value: '三层复合小口径血管支架及其制备技术' },
      { label: '具体技术痛点', value: '瓣叶材料长期抗钙化与耐久性不足' },
      { label: '期望成果形式', value: '联合研发、技术转让' },
      { label: '所需人才/团队类型', value: '高分子材料方向博士团队' },
      { label: '联系人', value: '王科技' },
    ]},
    { id: 'FB20260721002', type: 'supply', title: '介入瓣膜材料与输送系统技术服务', date: '2026-07-21', status: '审核中', details: [
      { label: '行业/领域', value: '生物医药、新材料' },
      { label: '技术能力', value: '瓣膜预制、压缩装置、锁合机构' },
      { label: '提供的产品/服务', value: '经导管瓣膜系统技术方案' },
    ]},
    { id: 'FB20260630003', type: 'demand', title: '高导热陶瓷基板产业化工艺专家', date: '2026-06-30', status: '已撤销', details: [
      { label: '需求方向', value: '高导热陶瓷基板产业化工艺专家' },
      { label: '所需人才/团队类型', value: '陶瓷材料方向专家' },
    ]},
  ]);
  const [openDrawer, setOpenDrawer] = useState<{ kind: 'publish'; record: PublishRecord } | { kind: 'review'; record: ReviewItem } | null>(null);

  // 审核管理
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([
    { id: 'SH20260817001', type: 'register', title: '杭州新锐医疗器械有限公司 — 企业注册申请', time: '2026-08-17 09:24', status: '待审核', details: [
      { label: '企业名称', value: '杭州新锐医疗器械有限公司' },
      { label: '统一社会信用代码', value: '91330100MA2XXXXXX' },
      { label: '联系人', value: '陈经理' },
      { label: '联系电话', value: '13957120001' },
      { label: '联系邮箱', value: 'contact@xinruimed.com' },
      { label: '企业地址', value: '浙江省杭州市余杭区未来科技城' },
    ]},
    { id: 'SH20260817002', type: 'demand', title: '可降解镁合金支架表面改性工艺', time: '2026-08-17 10:05', status: '待审核', details: [
      { label: '需求方向', value: '可降解镁合金支架表面改性工艺' },
      { label: '具体技术痛点', value: '镁合金降解速率与耐蚀性难以平衡' },
      { label: '期望成果形式', value: '联合研发、样品/样机' },
      { label: '联系人', value: '李工' },
      { label: '联系电话', value: '13858000123' },
    ]},
    { id: 'SH20260816003', type: 'supply', title: '医用高分子材料合成与加工服务', time: '2026-08-16 16:40', status: '待审核', details: [
      { label: '行业/领域', value: '生物医药、新材料' },
      { label: '技术能力', value: '医用级聚氨酯、聚乳酸合成与成型' },
      { label: '提供的产品/服务', value: '定制化医用材料合成与加工' },
      { label: '团队介绍', value: '10 人材料学研发团队，博士 3 人' },
    ]},
    { id: 'SH20260815004', type: 'register', title: '苏州康合生物科技有限公司 — 企业注册申请', time: '2026-08-15 11:12', status: '已通过', details: [
      { label: '企业名称', value: '苏州康合生物科技有限公司' },
      { label: '联系人', value: '赵总' },
      { label: '联系电话', value: '13512340002' },
    ]},
  ]);

  // Requirements
  const [reqForm, setReqForm] = useState({
    direction: '', painPoints: '', expectedOutcome: [] as string[],
    talentNeeded: '', existingBasis: '', targetInstitution: [] as string[],
    contactPerson: '', contactPhone: '',
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);

  // 资源供给 —— 表单
  const [resourceForm, setResourceForm] = useState({
    industries: [] as string[],
    techAbility: '',
    products: '',
    teamIntro: '',
  });
  const [resourceSubmitted, setResourceSubmitted] = useState(false);
  const [customIndustryInput, setCustomIndustryInput] = useState('');

  const INDUSTRY_OPTIONS = ['集成电路', '新材料', '数字经济', '光伏', '环保能源', '高端装备', '生物医药'];
  const toggleIndustry = (value: string) => {
    setResourceForm(prev => ({
      ...prev,
      industries: prev.industries.includes(value) ? prev.industries.filter(v => v !== value) : [...prev.industries, value],
    }));
  };
  // 用户自定义行业/领域：输入后回车或点添加，追加为可选 chip
  const addCustomIndustry = () => {
    const val = customIndustryInput.trim();
    if (!val) return;
    if (!resourceForm.industries.includes(val)) {
      setResourceForm(prev => ({ ...prev, industries: [...prev.industries, val] }));
    }
    setCustomIndustryInput('');
  };
  // 渲染的行业 chip：预设项 + 已选的自定义项（去重）
  const industryChips = Array.from(new Set([...INDUSTRY_OPTIONS, ...resourceForm.industries]));
  const handleResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resourceForm.industries.length === 0) return;
    setPublishRecords(prev => [{
      id: `FB${Date.now()}`, type: 'supply',
      title: resourceForm.techAbility.trim() || resourceForm.products.trim() || resourceForm.industries.join('、'),
      date: formatDate(new Date()), status: '审核中',
      details: [
        { label: '行业/领域', value: resourceForm.industries.join('、') },
        { label: '技术能力', value: resourceForm.techAbility || '—' },
        { label: '提供的产品/服务', value: resourceForm.products || '—' },
        { label: '团队介绍', value: resourceForm.teamIntro || '—' },
      ],
    }, ...prev]);
    setResourceSubmitted(true);
    setTimeout(() => {
      setResourceForm({ industries: [], techAbility: '', products: '', teamIntro: '' });
      setResourceSubmitted(false);
    }, 2000);
  };

  const handleSave = () => { setIsEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const revokeRecord = (id: string) => {
    setPublishRecords(prev => prev.map(r => r.id === id ? { ...r, status: '已撤销' } : r));
  };
  const decideReview = (id: string, decision: '已通过' | '已驳回') => {
    setReviewItems(prev => prev.map(r => r.id === id ? { ...r, status: decision } : r));
  };
  const handleRequirementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqForm.direction.trim() || !reqForm.contactPerson.trim() || !reqForm.contactPhone.trim()) return;
    setPublishRecords(prev => [{
      id: `FB${Date.now()}`, type: 'demand', title: reqForm.direction.trim(), date: formatDate(new Date()), status: '审核中',
      details: [
        { label: '需求方向', value: reqForm.direction },
        { label: '具体技术痛点', value: reqForm.painPoints || '—' },
        { label: '期望成果形式', value: reqForm.expectedOutcome.join('、') || '—' },
        { label: '所需人才/团队类型', value: reqForm.talentNeeded || '—' },
        { label: '已有基础', value: reqForm.existingBasis || '—' },
        { label: '希望对接的机构类型', value: reqForm.targetInstitution.join('、') || '—' },
        { label: '联系人', value: reqForm.contactPerson },
        { label: '联系电话', value: reqForm.contactPhone },
      ],
    }, ...prev]);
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
    { id: 'profile', label: '修改企业资料', icon: Edit3 },
    { id: 'requirement', label: '需求填报', icon: Send },
    { id: 'resource_supply', label: '资源供给', icon: Boxes },
    { id: 'publish_history', label: '发布记录', icon: History },
    { id: 'review', label: '审核管理', icon: ClipboardCheck },
    { id: 'history', label: '搜索记录', icon: Clock },
  ];

  return (
    <>
      <style>{`
        @keyframes drawer-slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .drawer-slide-in { animation: drawer-slide-in 0.25s ease-out; }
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
                  { label: '公司名称（全称）', key: 'companyFullName' as const, icon: Building2 },
                  { label: '联系人', key: 'contactPerson' as const, icon: User },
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

          {/* Tab: 资源供给 */}
          {activeTab === 'resource_supply' && (
            resourceSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto"><CheckCircle className="w-6 h-6" /></div>
                <h4 className="text-sm font-black text-slate-900">资源供给发布成功</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">您的技术能力、产品与服务信息已提交，将进入资源库供精准匹配。</p>
              </div>
            ) : (
              <form onSubmit={handleResourceSubmit} className="space-y-4">
                {/* 行业/领域（可填多个） */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">行业/领域 <span className="text-red-500">*</span>（可多选，也可自定义添加）</label>
                  <div className="flex flex-wrap gap-2">
                    {industryChips.map(opt => {
                      const isCustom = !INDUSTRY_OPTIONS.includes(opt);
                      const isSel = resourceForm.industries.includes(opt);
                      return (
                        <button key={opt} type="button" onClick={() => toggleIndustry(opt)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all flex items-center gap-1 ${isSel ? 'bg-[#0052D9] border-[#0052D9] text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-[#0052D9]'} ${isCustom && !isSel ? 'border-dashed' : ''}`}>
                          {opt}
                          {isCustom && <X className="w-2.5 h-2.5 opacity-60" />}
                        </button>
                      );
                    })}
                  </div>
                  {/* 自定义添加 */}
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      value={customIndustryInput}
                      onChange={(e) => setCustomIndustryInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addCustomIndustry(); } }}
                      placeholder="输入其他行业/领域，回车添加"
                      className="flex-1 max-w-xs px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0052D9] font-medium"
                    />
                    <button
                      type="button"
                      onClick={addCustomIndustry}
                      className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-[#F0F5FF] hover:text-[#0052D9] text-slate-600 text-xs font-semibold border border-slate-200 cursor-pointer transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />添加
                    </button>
                  </div>
                </div>

                {/* 技术能力 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">技术能力</label>
                  <textarea value={resourceForm.techAbility} onChange={e => setResourceForm(prev => ({ ...prev, techAbility: e.target.value }))}
                    placeholder="填写您的高新技术或者科技成果"
                    rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>

                {/* 提供的产品/服务 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">提供的产品/服务</label>
                  <textarea value={resourceForm.products} onChange={e => setResourceForm(prev => ({ ...prev, products: e.target.value }))}
                    placeholder="请填写您的能提供的产品、产品参数或者服务内容"
                    rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>

                {/* 团队介绍 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">团队介绍</label>
                  <textarea value={resourceForm.teamIntro} onChange={e => setResourceForm(prev => ({ ...prev, teamIntro: e.target.value }))}
                    placeholder="介绍您的团队"
                    rows={3} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>

                <div className="flex justify-end pt-1">
                  <button type="submit" className="px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-xs rounded-lg cursor-pointer transition-colors flex items-center gap-1.5">
                    <Boxes className="w-3.5 h-3.5" />发布资源
                  </button>
                </div>
              </form>
            )
          )}

          {/* Tab: 发布记录 */}
          {activeTab === 'publish_history' && (
            <div className="space-y-4">
              <div className="border border-slate-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-200">
                      {['标题', '类型', '状态', '发布日期', '操作'].map(h => (
                        <th key={h} className="py-3 px-4 font-bold text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {publishRecords.length === 0 ? (
                      <tr><td colSpan={5} className="py-12 text-center text-slate-400 text-xs">暂无发布记录</td></tr>
                    ) : publishRecords.map((r, i) => {
                      const StatusIcon = PUBLISH_STATUS[r.status].icon;
                      const TypeIcon = r.type === 'demand' ? Send : Boxes;
                      const typeMeta = r.type === 'demand'
                        ? { label: '需求填报', color: 'bg-blue-50 text-blue-700' }
                        : { label: '资源供给', color: 'bg-violet-50 text-violet-700' };
                      return (
                        <tr key={r.id} onClick={() => setOpenDrawer({ kind: 'publish', record: r })}
                          className={`border-b border-slate-200 hover:bg-slate-50/50 cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800 max-w-xs truncate">{r.title}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${typeMeta.color}`}>
                              <TypeIcon className="w-3 h-3" />{typeMeta.label}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${PUBLISH_STATUS[r.status].color}`}>
                              <StatusIcon className="w-3 h-3" />{r.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-500 font-mono">{r.date}</td>
                          <td className="py-3 px-4">
                            {r.status !== '已撤销' ? (
                              <button onClick={(e) => { e.stopPropagation(); revokeRecord(r.id); }}
                                className="px-3 py-1.5 border border-slate-200 text-slate-500 text-[11px] font-semibold rounded-lg hover:text-red-500 hover:border-red-300 cursor-pointer transition-colors">
                                撤销
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-300">已撤销</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab: 审核管理 */}
          {activeTab === 'review' && (
            <div className="space-y-4">
              <div className="border border-slate-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-200">
                      {['提交时间', '类型', '内容', '状态', '操作'].map(h => (
                        <th key={h} className="py-3 px-4 font-bold text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reviewItems.length === 0 ? (
                      <tr><td colSpan={5} className="py-12 text-center text-slate-400 text-xs">暂无待审核内容</td></tr>
                    ) : reviewItems.map((r, i) => {
                      const StatusIcon = REVIEW_STATUS[r.status].icon;
                      const TypeIcon = REVIEW_TYPE[r.type].icon;
                      return (
                        <tr key={r.id} onClick={() => setOpenDrawer({ kind: 'review', record: r })}
                          className={`border-b border-slate-200 hover:bg-slate-50/50 cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="py-3 px-4 text-slate-500 font-mono whitespace-nowrap">{r.time}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold ${REVIEW_TYPE[r.type].color}`}>
                              <TypeIcon className="w-3 h-3" />{REVIEW_TYPE[r.type].label}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800 max-w-xs truncate">{r.title}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${REVIEW_STATUS[r.status].color}`}>
                              <StatusIcon className="w-3 h-3" />{r.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {r.status === '待审核' ? (
                              <div className="flex items-center gap-2">
                                <button onClick={(e) => { e.stopPropagation(); decideReview(r.id, '已通过'); }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg cursor-pointer transition-colors">
                                  <Check className="w-3 h-3" />通过
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); decideReview(r.id, '已驳回'); }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-200 text-slate-500 hover:text-red-500 hover:border-red-300 text-[11px] font-semibold rounded-lg cursor-pointer transition-colors">
                                  <X className="w-3 h-3" />不通过
                                </button>
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-300">已处理</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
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

      {/* 发布记录详情抽屉 */}
      {openDrawer?.kind === 'publish' && (
        <DetailDrawer title="发布详情" onClose={() => setOpenDrawer(null)}
          footer={openDrawer.record.status !== '已撤销' ? (
            <button onClick={() => { revokeRecord(openDrawer.record.id); setOpenDrawer(null); }}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-500 hover:text-red-500 hover:border-red-300 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
              撤销发布
            </button>
          ) : undefined}>
          <div className="space-y-4">
            <h4 className="text-base font-black text-slate-900 leading-snug">{openDrawer.record.title}</h4>
            <div className="flex flex-wrap items-center gap-2">
              <MetaBadge icon={openDrawer.record.type === 'demand' ? Send : Boxes}
                color={openDrawer.record.type === 'demand' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700'}>
                {openDrawer.record.type === 'demand' ? '需求填报' : '资源供给'}
              </MetaBadge>
              <MetaBadge icon={PUBLISH_STATUS[openDrawer.record.status].icon} color={PUBLISH_STATUS[openDrawer.record.status].color}>
                {openDrawer.record.status}
              </MetaBadge>
              <span className="text-xs text-slate-500 font-mono">{openDrawer.record.date}</span>
            </div>
            <hr className="border-slate-100" />
            <div className="space-y-3">
              {openDrawer.record.details.map(d => (
                <div key={d.label} className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-400">{d.label}</p>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">{d.value || '—'}</p>
                </div>
              ))}
            </div>
          </div>
        </DetailDrawer>
      )}

      {/* 审核详情抽屉 */}
      {openDrawer?.kind === 'review' && (
        <DetailDrawer title="审核详情" onClose={() => setOpenDrawer(null)}
          footer={openDrawer.record.status === '待审核' ? (
            <div className="flex items-center gap-2">
              <button onClick={() => { decideReview(openDrawer.record.id, '已驳回'); setOpenDrawer(null); }}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-500 hover:text-red-500 hover:border-red-300 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                <X className="w-3.5 h-3.5" />不通过
              </button>
              <button onClick={() => { decideReview(openDrawer.record.id, '已通过'); setOpenDrawer(null); }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">
                <Check className="w-3.5 h-3.5" />通过
              </button>
            </div>
          ) : undefined}>
          <div className="space-y-4">
            <h4 className="text-base font-black text-slate-900 leading-snug">{openDrawer.record.title}</h4>
            <div className="flex flex-wrap items-center gap-2">
              <MetaBadge icon={REVIEW_TYPE[openDrawer.record.type].icon} color={REVIEW_TYPE[openDrawer.record.type].color}>
                {REVIEW_TYPE[openDrawer.record.type].label}
              </MetaBadge>
              <MetaBadge icon={REVIEW_STATUS[openDrawer.record.status].icon} color={REVIEW_STATUS[openDrawer.record.status].color}>
                {openDrawer.record.status}
              </MetaBadge>
              <span className="text-xs text-slate-500 font-mono">{openDrawer.record.time}</span>
            </div>
            <hr className="border-slate-100" />
            <div className="space-y-3">
              {openDrawer.record.details.map(d => (
                <div key={d.label} className="space-y-1">
                  <p className="text-[11px] font-bold text-slate-400">{d.label}</p>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed whitespace-pre-wrap">{d.value || '—'}</p>
                </div>
              ))}
            </div>
          </div>
        </DetailDrawer>
      )}
    </>
  );
}
