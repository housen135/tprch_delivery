/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Ops Workspace (运营人员工作台) Page
 */

import React, { useState } from 'react';
import {
  Sparkles,
  Users,
  Send,
  BarChart3,
  Search,
  ChevronDown,
  ChevronUp,
  Clock,
  X,
  Eye,
  ShieldCheck,
} from 'lucide-react';

type OpsTabId = 'demand_pool' | 'client_mgmt' | 'user_mgmt' | 'push_config' | 'stats';

interface DemandRecord {
  id: string;
  subject: string;
  clientName: string;
  type: string;
  status: string;
  deadline: string;
  actions?: string[];
}

interface ClientRecord {
  id: string;
  name: string;
  type: string;
  tags: string;
  relatedDemand: string;
}

interface ClientDetailData {
  fullName: string;
  tags: string;
  type: string;
  region: string;
  contactPerson: string;
  contactPhone: string;
  registerTime: string;
  lastLogin: string;
  interactionProfile: {
    userPortrait: string;
    activeLevel: string;
    visitFreq30d: string;
    avgStay: string;
    preference: string;
    keywords: string;
  };
  recentActivity: {
    time: string;
    type: string;
    detail: string;
  }[];
  historyDemandCount: { total: number; completed: number; cancelled: number; inProgress: number };
  latestDemandId: string;
  historyDemands: { id: string; subject: string; type: string; status: string; time: string; result?: string }[];
}

const CLIENT_DETAILS: Record<string, ClientDetailData> = {
  'C001': {
    fullName: '杭州启明医疗器械股份有限公司',
    tags: '生物医药、医疗器械',
    type: '企业客户',
    region: '杭州市滨江区',
    contactPerson: '王总',
    contactPhone: '13787651234',
    registerTime: '2026-04-01',
    lastLogin: '2026-06-10 10:21:34',
    interactionProfile: {
      userPortrait: '高成长、寻求技术、B轮融资',
      activeLevel: '活跃度高',
      visitFreq30d: '21次',
      avgStay: '5分20秒',
      preference: '找技术',
      keywords: '液压驱动、可植入材料、纳米纤维',
    },
    recentActivity: [
      { time: '2026-06-10', type: '找技术', detail: "搜索'三层复合血管支架材料'" },
      { time: '2026-06-10', type: '浏览成果', detail: "浏览'原创新型抗钙化耐久性介入主动脉瓣膜研发'" },
      { time: '2026-06-10', type: '浏览专家', detail: "浏览'章同华——长海医院胸心外科教授'" },
    ],
    historyDemandCount: { total: 4, completed: 2, cancelled: 1, inProgress: 1 },
    latestDemandId: 'HJ201606110021',
    historyDemands: [
      { id: 'HJ202604010003', subject: '经导管二尖瓣修复系统研发', type: '找技术', status: '已完成', time: '2026-04-01', result: '匹配浙江大学机械工程学院团队' },
      { id: 'HJ202603150002', subject: '生物可吸收血管支架临床评价', type: '找人才', status: '已完成', time: '2026-03-15', result: '匹配浙江大学机械工程学院团队' },
      { id: 'HJ202602200001', subject: '心脏瓣膜疲劳测试设备采购', type: '找技术', status: '已撤销', time: '2026-02-20', result: '客户主动撤销' },
    ],
  },
};

interface CorporationRecord {
  id: string;
  name: string;
  creditCode: string;
  status: '已认证' | '待审核' | '暂未认证';
  date: string;
  phone: string;
}

const MOCK_CORPORATIONS: CorporationRecord[] = [
  { id: '1', name: '杭州启明医疗器械股份有限公司', creditCode: '91330100691707450N', status: '已认证', date: '2026-06-01', phone: '0571-86759022' },
  { id: '2', name: '杭州五渡科技有限公司', creditCode: '91330100MA2GY0FL11', status: '已认证', date: '2026-05-28', phone: '13611112222' },
  { id: '3', name: '杭州阿里巴巴科技有限公司', creditCode: '91330100742112211A', status: '待审核', date: '2026-06-02', phone: '18888889999' },
  { id: '4', name: '杭州极兔科技有限公司', creditCode: '91330100MA2T1E001B', status: '暂未认证', date: '2026-06-02', phone: '15912345678' },
];

const MOCK_DEMANDS: DemandRecord[] = [
  { id: 'HJ201606130042', subject: '招引分析-杭州市滨江区', clientName: '滨江物联网小镇', type: '招引分析', status: '需求提交', deadline: '剩余7h',actions: ['分配','处理'] },
  { id: 'HJ201606130041', subject: '投资分析-碧泰生物', clientName: 'XXXXXX银行', type: '投资分析', status: '需求提交', deadline: '剩余1天' },
  { id: 'HJ201606110021', subject: '三层复合小口径血管支架及其制备技术', clientName: '杭州启明医疗器械股份有限公司', type: '找技术', status: '分配', deadline: '剩余23h',actions: ['分配','处理'] },
  { id: 'HJ201606120001', subject: '尖兵领雁项目申报咨询', clientName: '杭州五渡科技有限公司', type: '找政策', status: '处理', deadline: '剩余8h' },
  { id: 'HJ202606150001', subject: '微流控芯片代工服务', clientName: '宁波新叶生物科技', type: '找技术', status: '需求提交', deadline: '剩余2h', actions: ['受理'] },
  { id: 'HJ202606150002', subject: '工业视觉缺陷检测算法', clientName: '苏州深视科技', type: '找技术', status: '处理', deadline: '剩余14h', actions: ['沟通确认'] },
  { id: 'HJ202606150003', subject: '机器人控制算法首席科学家', clientName: '杭州宇树科技', type: '找人才', status: '分配', deadline: '剩余1天', actions: ['分配','处理'] },
  { id: 'HJ202606140005', subject: '浙江省首台套装备认定咨询', clientName: '浙江力聚热能', type: '找政策', status: '需求提交', deadline: '剩余1天2h', actions: ['受理', '分配','处理'] },
  { id: 'HJ202606150004', subject: '项目分析-碳化硅衬底项目', clientName: '嘉兴博蓝特半导体', type: '项目分析', status: '需求提交', deadline: '剩余6h', actions: ['受理', '分配', '处理'] },
  { id: 'HJ202606150005', subject: '招商需求-智能网联汽车产业园', clientName: '苏州相城区招商局', type: '招商', status: '处理', deadline: '剩余2天', actions: ['沟通确认'] },
];

const CLIENT_TYPES = ['全部', '企业客户', '政府客户', '游客', '机构客户'];
const CLIENT_TIME_RANGES = ['全部', '近一周', '近三十天', '近90天'];
const CLIENT_REGIONS = ['全部', '杭州市', '宁波市', '上海市', '苏州市', '嘉兴市'];

const MOCK_CLIENTS: ClientRecord[] = [
  { id: 'C001', name: '杭州启明医疗', type: '企业客户', tags: '医疗器械、高成长', relatedDemand: '找技术-支架技术' },
  { id: 'C002', name: '滨江物联网小镇', type: '政府客户', tags: '产业园、招商中', relatedDemand: '招引分析-滨江' },
  { id: 'C003', name: 'XXXXXX银行', type: '机构客户', tags: '投资机构、A轮偏好', relatedDemand: '投资分析-碧泰生物' },
  { id: 'C004', name: '宁波新叶生物科技', type: '企业客户', tags: '生物医药、微流控', relatedDemand: '找技术-芯片代工' },
  { id: 'C005', name: '苏州相城区招商局', type: '政府客户', tags: '智能网联汽车', relatedDemand: '招商需求-产业园' },
  { id: 'C006', name: '杭州宇树科技', type: '游客', tags: '机器人、算法人才缺', relatedDemand: '找人才-硬件工程师' },
];

const DEMAND_TYPES = ['全部', '找政策', '找技术', '找人才', '投资分析', '项目分析', '招引分析', '招商'];
const DEMAND_STATUSES = ['全部', '需求提交', '受理', '分配', '处理', '沟通确认', '完成', '延期'];
const TIME_RANGES = ['全部', '近7天', '近一个月', '近半年'];

interface HistoryEvent {
  time: string;
  description: string;
}

const DEMAND_DETAIL_HISTORY: Record<string, HistoryEvent[]> = {
  'HJ201606110021': [
    { time: '2026-06-10 13:00', description: '客户通过"需求填报"提交此需求事项' },
    { time: '2026-06-10 15:00', description: '客户点击"联系客服"咨询处理进度' },
    { time: '2026-06-11 09:00', description: '王XX 操作"受理"并将此事项纳入处理队列' },
    { time: '2026-06-11 09:30', description: '王XX 操作"分配"至处理人 刘XX' },
  ],
  'HJ201606120001': [
    { time: '2026-06-12 08:00', description: '客户通过"需求填报"提交此需求事项' },
    { time: '2026-06-12 10:30', description: '李XX 操作"受理"并将此事项纳入处理队列' },
    { time: '2026-06-12 11:00', description: '李XX 操作"分配"至处理人 赵XX' },
    { time: '2026-06-12 14:00', description: '赵XX 开始"处理"，联系客户确认材料清单' },
  ],
  'HJ202606150003': [
    { time: '2026-06-14 09:00', description: '客户通过"需求填报"提交此需求事项' },
    { time: '2026-06-14 11:00', description: '张XX 操作"受理"并将此事项纳入处理队列' },
    { time: '2026-06-15 08:30', description: '张XX 操作"分配"至处理人 钱XX' },
  ],
  'HJ202606150005': [
    { time: '2026-06-13 14:00', description: '客户通过"需求填报"提交此需求事项' },
    { time: '2026-06-13 16:00', description: '陈XX 操作"受理"并将此事项纳入处理队列' },
    { time: '2026-06-14 10:00', description: '陈XX 操作"分配"至处理人 孙XX' },
  ],
};

interface StaffMember {
  id: string;
  name: string;
  role: string;
  roleType: string;
}

const MOCK_STAFF: StaffMember[] = [
  { id: 'S001', name: '王X', role: '科技咨询顾问', roleType: '咨询' },
  { id: 'S002', name: '李XX', role: '高级金融分析师', roleType: '金融' },
  { id: 'S003', name: '陈XX', role: '政府事务专员', roleType: '政府' },
  { id: 'S004', name: '张XX', role: '产业规划师', roleType: '规划' },
  { id: 'S005', name: '赵X', role: '科技咨询主管', roleType: '咨询' },
  { id: 'S006', name: '钱XX', role: '投资顾问', roleType: '金融' },
  { id: 'S007', name: '孙XX', role: '政策研究员', roleType: '政府' },
  { id: 'S008', name: '刘XX', role: '项目经理', roleType: '规划' },
];

const STAFF_ROLE_TYPES = ['全部', '咨询', '金融', '政府', '规划'];
const STATUS_ORDER = ['需求提交', '受理', '分配', '处理', '沟通确认', '完成', '延期'];

export function OpsWorkspacePage() {
  const [activeTab, setActiveTab] = useState<OpsTabId>('demand_pool');
  const [typeFilter, setTypeFilter] = useState('全部');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [timeFilter, setTimeFilter] = useState('全部');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<keyof DemandRecord | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  // Client management state
  const [clientTypeFilter, setClientTypeFilter] = useState('全部');
  const [clientTimeFilter, setClientTimeFilter] = useState('全部');
  const [clientRegionFilter, setClientRegionFilter] = useState('全部');
  const [clientSearchTerm, setClientSearchTerm] = useState('');
  const [clientSortKey, setClientSortKey] = useState<keyof ClientRecord | null>(null);
  const [clientSortAsc, setClientSortAsc] = useState(true);

  // Detail drawer state
  const [detailDemand, setDetailDemand] = useState<DemandRecord | null>(null);
  const [showReqForm, setShowReqForm] = useState(false);
  const [detailClient, setDetailClient] = useState<ClientDetailData | null>(null);
  const [viewingCorp, setViewingCorp] = useState<CorporationRecord | null>(null);
  const [assignDemandId, setAssignDemandId] = useState<string | null>(null);
  const [acceptedMsg, setAcceptedMsg] = useState<string | null>(null);
  const [demandActions, setDemandActions] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    MOCK_DEMANDS.forEach(d => {
      if (d.actions) initial[d.id] = [...d.actions];
    });
    return initial;
  });
  const [completedActions, setCompletedActions] = useState<Record<string, string[]>>({});
  const [confirmDemandId, setConfirmDemandId] = useState<string | null>(null);
  const [confirmResult, setConfirmResult] = useState<'完成' | '延期' | null>(null);
  const [confirmRemark, setConfirmRemark] = useState('');
  const [demandStatusOverrides, setDemandStatusOverrides] = useState<Record<string, string>>({});
  const [processDemandId, setProcessDemandId] = useState<string | null>(null);
  const [corporations, setCorporations] = useState<CorporationRecord[]>(MOCK_CORPORATIONS);

  const handleApprove = (id: string) => {
    setCorporations(prev => prev.map(corp => corp.id === id ? { ...corp, status: '已认证' as const } : corp));
  };
  const handleDecline = (id: string) => {
    setCorporations(prev => prev.map(corp => corp.id === id ? { ...corp, status: '暂未认证' as const } : corp));
  };

  const tabs: { id: OpsTabId; label: string; icon: React.ElementType }[] = [
    { id: 'demand_pool', label: '需求池', icon: Sparkles },
    { id: 'client_mgmt', label: '客户管理', icon: Users },
    { id: 'user_mgmt', label: '用户管理', icon: ShieldCheck },
    { id: 'push_config', label: '内部工具', icon: Send },
    { id: 'stats', label: '统计看板', icon: BarChart3 },
  ];

  const filteredDemands = MOCK_DEMANDS.filter(d => {
    if (typeFilter !== '全部' && d.type !== typeFilter) return false;
    if (statusFilter !== '全部' && d.status !== statusFilter) return false;
    if (searchTerm && !d.subject.includes(searchTerm) && !d.clientName.includes(searchTerm) && !d.id.includes(searchTerm)) return false;
    return true;
  });

  const sortedDemands = [...filteredDemands].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey] ?? '';
    const bVal = b[sortKey] ?? '';
    if (aVal < bVal) return sortAsc ? -1 : 1;
    if (aVal > bVal) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleSort = (key: keyof DemandRecord) => {
    if (sortKey === key) { setSortAsc(!sortAsc); } else { setSortKey(key); setSortAsc(true); }
  };

  const getNextStatuses = (current: string): string[] => {
    const idx = STATUS_ORDER.indexOf(current);
    if (idx === -1 || idx >= STATUS_ORDER.length - 1) return [];
    // For "需求提交", show 受理/分配/处理 at once
    if (current === '需求提交') {
      return STATUS_ORDER.slice(idx + 1, idx + 4);
    }
    return [STATUS_ORDER[idx + 1]];
  };

  // Placeholder handling for list actions
  const handleAction = (e: React.MouseEvent, id: string, action: string) => {
    e.stopPropagation();
    if (action === '受理') {
      setAcceptedMsg(id);
      setTimeout(() => setAcceptedMsg(null), 2000);
      setCompletedActions(prev => ({
        ...prev,
        [id]: [...(prev[id] || []), '受理'],
      }));
    } else if (action === '分配') {
      setAssignDemandId(id);
    } else if (action === '沟通确认') {
      setConfirmDemandId(id);
      setConfirmResult(null);
      setConfirmRemark('');
    } else if (action === '处理') {
      setProcessDemandId(id);
    }
  };
  const handleAssignStaff = (staffId: string) => {
    const id = assignDemandId;
    if (!id) return;
    setAssignDemandId(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6 bg-slate-50/30">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">运营人员工作台</h1>
        <p className="text-sm text-slate-500 mt-1">需求运营 · 客户管理 · 推送配置</p>
      </div>

      {/* Tab card */}
      <div className="bg-white border border-[#E5E7EB] overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-[#E5E7EB] bg-slate-100">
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
          {/* Tab: 需求池 */}
          {activeTab === 'demand_pool' && (
            <div className="space-y-6">
              {/* Filters */}
              <div>
                {/* Row 1: 需求类型 + 状态 + 时间 */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-600 shrink-0">需求类型：</span>
                    <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                      className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                      {DEMAND_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-600 shrink-0">状态：</span>
                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                      className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                      {DEMAND_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-600 shrink-0">时间：</span>
                    <select value={timeFilter} onChange={e => setTimeFilter(e.target.value)}
                      className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                      {TIME_RANGES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                {/* Row 2: 搜索 */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-600 shrink-0">搜索：</span>
                  <div className="relative flex-1 max-w-2xl">
                    <Search className="absolute left-1 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                      placeholder="主题 / 客户 / 编号模糊搜索"
                      className="w-full pl-7 pr-2 py-2 text-sm font-medium text-slate-700 bg-transparent border-b border-slate-300 outline-hidden focus:border-[#0052D9]" />
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* Table */}
              <div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
                      {[
                        { key: 'id', label: '编号' },
                        { key: 'subject', label: '主题摘要' },
                        { key: 'clientName', label: '客户名称' },
                        { key: 'type', label: '需求类型' },
                        { key: 'status', label: '当前状态' },
                        { key: 'deadline', label: '处理时限' },
                      ].map(col => (
                        <th key={col.key}
                          onClick={() => handleSort(col.key as keyof DemandRecord)}
                          className="py-4 px-5 font-bold text-[#334155] cursor-pointer hover:text-[#0052D9] select-none">
                          <div className="flex items-center gap-1.5 text-sm">
                            {col.label}
                            {sortKey === col.key ? (
                              sortAsc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <span className="w-3.5 h-3.5" />
                            )}
                          </div>
                        </th>
                      ))}
                      <th className="py-4 px-5 font-bold text-slate-500 text-center text-sm">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedDemands.map((d, i) => {
                      const actions = demandActions[d.id] || getNextStatuses(d.status);
                      return (
                        <tr key={d.id} onClick={() => setDetailDemand(d)}
                          className={`border-b border-slate-200 hover:bg-blue-50/30 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="py-4 px-5 font-mono text-slate-600 font-semibold text-sm">{d.id}</td>
                          <td className="py-4 px-5 font-semibold text-slate-800 max-w-xs truncate text-sm">{d.subject}</td>
                          <td className="py-4 px-5 text-slate-600 text-sm">{d.clientName}</td>
                          <td className="py-4 px-5 text-sm text-slate-800">{d.type}</td>
                          <td className="py-4 px-5 text-sm text-slate-800">{demandStatusOverrides[d.id] || d.status}</td>
                          <td className="py-4 px-5">
                            <span className={`text-xs font-bold flex items-center gap-1 ${
                              d.deadline.startsWith('剩余') && !d.deadline.includes('天') ? 'text-red-500' :
                              d.deadline.startsWith('剩余') ? 'text-amber-500' :
                              'text-slate-400'
                            }`}>
                              {d.deadline.startsWith('剩余') && !d.deadline.includes('已完成') && <Clock className="w-3.5 h-3.5" />}
                              {d.deadline}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-center">
                            {actions.length > 0 ? (
                              <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-500 whitespace-nowrap">
                                {actions.map(ns => {
                                  const isCompleted = (completedActions[d.id] || []).includes(ns);
                                  if (isCompleted) {
                                    return <span key={ns} className="text-emerald-600">[已{ns}]</span>;
                                  }
                                  return (
                                    <button key={ns} onClick={(e) => handleAction(e, d.id, ns)}
                                      className="hover:text-[#0052D9] cursor-pointer transition-colors">
                                      [{ns}]
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="text-center text-sm text-slate-400 pt-2">
                共 {filteredDemands.length} 条需求
              </div>
            </div>
          )}

          {/* Tab: 客户管理 */}
          {activeTab === 'client_mgmt' && (() => {
            const filteredClients = MOCK_CLIENTS.filter(c => {
              if (clientTypeFilter !== '全部' && c.type !== clientTypeFilter) return false;
              if (clientSearchTerm && !c.name.includes(clientSearchTerm) && !c.id.includes(clientSearchTerm) && !c.tags.includes(clientSearchTerm) && !c.relatedDemand.includes(clientSearchTerm)) return false;
              return true;
            });
            const sortedClients = [...filteredClients].sort((a, b) => {
              if (!clientSortKey) return 0;
              const aVal = a[clientSortKey] ?? '';
              const bVal = b[clientSortKey] ?? '';
              if (aVal < bVal) return clientSortAsc ? -1 : 1;
              if (aVal > bVal) return clientSortAsc ? 1 : -1;
              return 0;
            });
            const handleClientSort = (key: keyof ClientRecord) => {
              if (clientSortKey === key) { setClientSortAsc(!clientSortAsc); } else { setClientSortKey(key); setClientSortAsc(true); }
            };
            return (
              <div className="space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-600 shrink-0">客户类型：</span>
                      <select value={clientTypeFilter} onChange={e => setClientTypeFilter(e.target.value)}
                        className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                        {CLIENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-600 shrink-0">注册时间：</span>
                      <select value={clientTimeFilter} onChange={e => setClientTimeFilter(e.target.value)}
                        className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                        {CLIENT_TIME_RANGES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-600 shrink-0">地区：</span>
                      <select value={clientRegionFilter} onChange={e => setClientRegionFilter(e.target.value)}
                        className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[100px]">
                        {CLIENT_REGIONS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-600 shrink-0">搜索：</span>
                    <div className="relative flex-1 max-w-2xl">
                      <Search className="absolute left-1 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input type="text" value={clientSearchTerm} onChange={e => setClientSearchTerm(e.target.value)}
                        placeholder="客户名称 / 编号 / 标签模糊搜索"
                        className="w-full pl-7 pr-2 py-2 text-sm font-medium text-slate-700 bg-transparent border-b border-slate-300 outline-hidden focus:border-[#0052D9]" />
                    </div>
                  </div>
                </div>

                <hr className="border-slate-200" />

                <div>
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
                        {[
                          { key: 'id' as keyof ClientRecord, label: '客户编号' },
                          { key: 'name' as keyof ClientRecord, label: '客户名称' },
                          { key: 'type' as keyof ClientRecord, label: '客户类型' },
                          { key: 'tags' as keyof ClientRecord, label: '标签' },
                          { key: 'relatedDemand' as keyof ClientRecord, label: '最近需求事项' },
                        ].map(col => (
                          <th key={col.key}
                            onClick={() => handleClientSort(col.key)}
                            className="py-4 px-5 font-bold text-[#334155] cursor-pointer hover:text-[#0052D9] select-none">
                            <div className="flex items-center gap-1.5 text-sm">
                              {col.label}
                              {clientSortKey === col.key ? (
                                clientSortAsc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <span className="w-3.5 h-3.5" />
                              )}
                            </div>
                          </th>
                        ))}
                        <th className="py-4 px-5 font-bold text-[#334155] text-center text-sm">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedClients.map((c, i) => (
                        <tr key={c.id} onClick={() => setDetailClient(CLIENT_DETAILS[c.id] || null)}
                          className={`border-b border-slate-200 hover:bg-blue-50/30 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="py-4 px-5 font-mono text-slate-600 font-semibold text-sm">{c.id}</td>
                          <td className="py-4 px-5 font-semibold text-slate-800 text-sm">{c.name}</td>
                          <td className="py-4 px-5 text-sm text-slate-800">{c.type}</td>
                          <td className="py-4 px-5 text-sm text-slate-600">{c.tags}</td>
                          <td className="py-4 px-5 text-sm text-slate-600">{c.relatedDemand}</td>
                          <td className="py-4 px-5 text-center">
                            <button className="text-xs font-bold text-slate-500 hover:text-[#0052D9] cursor-pointer transition-colors">
                              [详情]
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="text-center text-sm text-slate-400 pt-2">
                  共 {filteredClients.length} 个客户
                </div>
              </div>
            );
          })()}

          {/* Tab: 用户管理 */}
          {activeTab === 'user_mgmt' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3">企业入库授权及其资质审核</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50">
                      <th className="py-2.5 px-4 font-bold text-slate-500">企业全称/入库实体</th>
                      <th className="py-2.5 px-4 font-bold text-slate-500">社会信用代码</th>
                      <th className="py-2.5 px-4 font-bold text-slate-500">经办人联系电话</th>
                      <th className="py-2.5 px-4 font-bold text-slate-500">提审提交日期</th>
                      <th className="py-2.5 px-4 font-bold text-slate-500">当前认证状态</th>
                      <th className="py-2.5 px-4 font-bold text-slate-500">行政事务操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {corporations.map((corp) => (
                      <tr key={corp.id} className="border-b border-slate-200 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-800">{corp.name}</td>
                        <td className="py-3 px-4 font-mono text-slate-500">{corp.creditCode}</td>
                        <td className="py-3 px-4 font-mono text-slate-500">{corp.phone}</td>
                        <td className="py-3 px-4 text-slate-400">{corp.date}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                            corp.status === '已认证'
                              ? 'bg-emerald-50 text-emerald-700'
                              : corp.status === '待审核'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-slate-100 text-slate-500'
                          }`}>
                            {corp.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {corp.status === '待审核' ? (
                              <>
                                <button onClick={() => setViewingCorp(corp)}
                                  className="text-[#0052D9] hover:underline font-semibold text-[10px] cursor-pointer">
                                  查看审核资料
                                </button>
                                <button onClick={() => handleApprove(corp.id)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] px-2.5 py-1 rounded-md transition-colors cursor-pointer">
                                  核准通过
                                </button>
                                <button onClick={() => handleDecline(corp.id)}
                                  className="border border-slate-200 text-slate-500 hover:bg-slate-100 text-[10px] px-2.5 py-1 rounded-md cursor-pointer">
                                  驳回资料
                                </button>
                              </>
                            ) : corp.status === '已认证' ? (
                              <button onClick={() => handleDecline(corp.id)}
                                className="text-amber-600 hover:underline hover:text-amber-800 text-[10px] cursor-pointer">
                                收回认证
                              </button>
                            ) : (
                              <button onClick={() => handleApprove(corp.id)}
                                className="text-[#0052D9] hover:underline hover:text-[#0042A9] text-[10px] cursor-pointer">
                                直接赋予核准
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab: 内部工具 */}
          {activeTab === 'push_config' && (
            <div className="space-y-10">
              {/* AI人才 */}
              <div>
                <h3 className="text-base font-black text-slate-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-[#0052D9] rounded-full inline-block" />AI 人才
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group">
                    <p className="text-base font-bold text-slate-800 group-hover:text-[#0052D9] transition-colors mb-2">海外人才匹配</p>
                    <p className="text-xs text-slate-400">Overseas Talent</p>
          
                    <div className="mt-3">
                      <span className="text-[10px] font-bold text-[#0052D9] bg-blue-50 px-2 py-0.5 rounded-sm">2000万+ 数据库</span>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group">
                    <p className="text-base font-bold text-slate-800 group-hover:text-[#0052D9] transition-colors mb-2">智能简历解析</p>
                    <p className="text-xs text-slate-400">Resume Parsing</p>
                    
                    <div className="mt-3">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">秒级解析</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI评审 */}
              <div>
                <h3 className="text-base font-black text-slate-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-amber-500 rounded-full inline-block" />AI 评审
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { title: '项目上传', desc: '批量导入待评审项目列表，支持excel格式自动解析。', tag: '点击导入' },
                    { title: '评审方案', desc: '配置评审流程、评分维度、权重设置，生成评审方案。', tag: '方案模板' },
                    { title: '项目分组', desc: '按行业/领域自动分组项目，支持自定义分组规则。', tag: '智能分组' },
                    { title: '专家抽取', desc: '从专家库中智能抽取匹配专家，支持自由选择。', tag: '智能匹配' },
                  ].map((r, i) => (
                    <div key={i} className="bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group">
                      <p className="text-base font-bold text-slate-800 group-hover:text-[#0052D9] transition-colors mb-2">{r.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
                      <div className="mt-3">
                        <span className="text-[10px] font-bold text-[#0052D9] bg-[#F0F5FF] px-2 py-0.5 rounded-sm">{r.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI报告撰写 */}
              <div>
                <h3 className="text-base font-black text-slate-900 mb-5 flex items-center gap-2">
                  <span className="w-1 h-5 bg-emerald-500 rounded-full inline-block" />AI 报告撰写
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: '可行性报告', desc: '自动生成项目可行性分析报告，覆盖市场、技术、财务等多维度评估。', tag: '智能大纲' },
                    { title: '验收报告', desc: '根据项目里程碑自动生成验收报告，对接模板库，一键输出归档。', tag: '模板库' },
                  ].map((r, i) => (
                    <div key={i} className="bg-white border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group">
                      <p className="text-base font-bold text-slate-800 group-hover:text-[#0052D9] transition-colors mb-2">{r.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
                      <div className="mt-3">
                        <span className="text-[10px] font-bold text-[#0052D9] bg-[#F0F5FF] px-2 py-0.5 rounded-sm">{r.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 提示 */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-400 text-center">
                以上工具由火炬 AI 大模型驱动，点击卡片进入对应功能模块
              </div>
            </div>
          )}

          {/* Tab: 统计看板 (placeholder) */}
          {activeTab === 'stats' && (
            <div className="py-12 text-center text-sm text-slate-400 font-semibold">
              统计看板模块建设中...
            </div>
          )}
        </div>

        {/* Detail Drawer */}
        {detailDemand && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setDetailDemand(null)} />
            <div className="fixed top-0 right-0 h-full w-[520px] bg-white border-l border-slate-200 z-50 overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">需求详情</h3>
                <button onClick={() => setDetailDemand(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                {/* 基本信息 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">基本信息</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-slate-400">需求编号</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{detailDemand.id}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">当前状态</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{detailDemand.status}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">需求类型</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{detailDemand.type}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">处理时限</span>
                      <p className={`text-sm font-bold mt-0.5 ${detailDemand.deadline.startsWith('剩余') && !detailDemand.deadline.includes('天') ? 'text-red-500' : detailDemand.deadline.startsWith('剩余') ? 'text-amber-500' : 'text-slate-800'}`}>
                        <Clock className="w-3.5 h-3.5 inline mr-1" />
                        {detailDemand.deadline}
                      </p>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 客户信息 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">客户信息</h4>
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-slate-800">{detailDemand.clientName}</p>
                      <p className="text-xs text-slate-400 mt-0.5">客户编号关联</p>
                    </div>
                    <button className="text-xs font-bold text-[#0052D9] hover:underline cursor-pointer">
                      查看客户详情信息
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 需求方向 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">需求方向</h4>
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3">
                    <p className="text-sm font-bold text-slate-800">{detailDemand.subject}</p>
                    <button onClick={() => setShowReqForm(true)}
                      className="text-xs font-bold text-[#0052D9] hover:underline cursor-pointer shrink-0 ml-4">
                      查看需求填报详情
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 历史交互 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">历史交互</h4>
                  {DEMAND_DETAIL_HISTORY[detailDemand.id] ? (
                    <div className="relative pl-5 border-l-2 border-slate-200 space-y-4">
                      {DEMAND_DETAIL_HISTORY[detailDemand.id].map((evt, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-[#0052D9] border-2 border-white" />
                          <p className="text-xs font-semibold text-slate-400">{evt.time}</p>
                          <p className="text-sm text-slate-700 mt-1">{evt.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400">暂无历史交互记录</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
        {/* Client Detail Drawer */}
        {detailClient && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setDetailClient(null)} />
            <div className="fixed top-0 right-0 h-full w-[520px] bg-white border-l border-slate-200 z-50 overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">客户详情</h3>
                <button onClick={() => setDetailClient(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                {/* 客户名称 */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-black text-slate-900">{detailClient.fullName}</p>
                  </div>
                  <button className="text-xs font-bold text-[#0052D9] hover:underline cursor-pointer shrink-0">
                    跳转公司页面
                  </button>
                </div>

                <hr className="border-slate-100" />

                {/* 标签 + 类型 + 地区 + 联系人 */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-400">标签</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold text-slate-800">{detailClient.tags}</span>
                      <button className="text-xs text-[#0052D9] hover:underline cursor-pointer">编辑标签</button>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">类型</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{detailClient.type}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">地区</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{detailClient.region}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">注册时间</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{detailClient.registerTime}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400">联系人</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{detailClient.contactPerson}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{detailClient.contactPhone}</p>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 登录与活动 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">最近登录</h4>
                  <p className="text-sm font-bold text-slate-800">{detailClient.lastLogin}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">交互行为分析</h4>
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 shrink-0">用户画像：</span>
                      <span className="font-bold text-slate-800">{detailClient.interactionProfile.userPortrait}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-400">活跃度：</span>
                        <span className="font-bold text-slate-800">{detailClient.interactionProfile.activeLevel}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-400">近30天访问：</span>
                        <span className="font-bold text-slate-800">{detailClient.interactionProfile.visitFreq30d}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-400">平均停留：</span>
                        <span className="font-bold text-slate-800">{detailClient.interactionProfile.avgStay}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 shrink-0">偏好：</span>
                      <span className="font-bold text-[#0052D9]">{detailClient.interactionProfile.preference}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 shrink-0">关键词：</span>
                      <span className="font-bold text-slate-800">{detailClient.interactionProfile.keywords}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">最近活动</h4>
                  <div className="space-y-2">
                    {detailClient.recentActivity.map((act, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span className="text-xs text-slate-400 shrink-0">{act.time}</span>
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-bold">{act.type}</span>
                        <span className="text-slate-700">{act.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 需求统计 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">历史需求事项统计</h4>
                  <div className="flex gap-4">
                    <div className="bg-slate-50 rounded-lg px-4 py-3 text-center flex-1">
                      <p className="text-xl font-black text-slate-800">{detailClient.historyDemandCount.total}</p>
                      <p className="text-xs text-slate-400 mt-0.5">总计</p>
                    </div>
                    <div className="bg-emerald-50 rounded-lg px-4 py-3 text-center flex-1">
                      <p className="text-xl font-black text-emerald-700">{detailClient.historyDemandCount.completed}</p>
                      <p className="text-xs text-emerald-600 mt-0.5">已完成</p>
                    </div>
                    <div className="bg-red-50 rounded-lg px-4 py-3 text-center flex-1">
                      <p className="text-xl font-black text-red-600">{detailClient.historyDemandCount.cancelled}</p>
                      <p className="text-xs text-red-500 mt-0.5">已撤销</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg px-4 py-3 text-center flex-1">
                      <p className="text-xl font-black text-blue-700">{detailClient.historyDemandCount.inProgress}</p>
                      <p className="text-xs text-blue-600 mt-0.5">进行中</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    最新需求事项：<span className="font-mono font-bold text-slate-800">{detailClient.latestDemandId}</span>
                  </p>
                </div>

                <hr className="border-slate-100" />

                {/* 历史事项列表 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">历史事项列表</h4>
                  <div className="space-y-2">
                    {detailClient.historyDemands.map(d => (
                      <div key={d.id} className="bg-slate-50 rounded-lg px-4 py-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-slate-500">{d.id}</span>
                          <span className={`text-xs font-bold ${
                            d.status === '已完成' ? 'text-emerald-600' :
                            d.status === '已撤销' ? 'text-red-500' :
                            'text-blue-600'
                          }`}>{d.status}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 mt-1">{d.subject}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                          <span>{d.time}</span>
                          <span>{d.type}</span>
                          {d.result && <span className="text-slate-500">— {d.result}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Req Form Modal */}
        {showReqForm && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowReqForm(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] max-h-[85vh] overflow-y-auto bg-white border border-slate-200 z-50 shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">需求填报详情</h3>
                <button onClick={() => setShowReqForm(false)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">需求方向 <span className="text-red-500">*</span></label>
                  <input type="text" readOnly value="三层复合小口径血管支架及其制备技术"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">具体技术痛点</label>
                  <textarea readOnly rows={3}
                    value="1. 传统单层血管支架力学支撑不足，径向支撑力衰减快；2. 小口径（<6mm）血管移植物远期通畅率低；3. 支架-血管界面内皮化速度慢，易形成血栓"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium resize-y" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">期望成果形式</label>
                  <div className="flex flex-wrap gap-2">
                    {['联合研发', '样品/样机', '测试报告'].map(opt => (
                      <span key={opt} className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#0052D9] text-white">{opt}</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">所需人才/团队类型</label>
                  <input type="text" readOnly value="高分子材料、生物工程、血管介入器械方向的博士或科研团队"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">已有基础</label>
                  <textarea readOnly rows={2}
                    value="公司已具备心血管植介入器械GMP生产线，掌握瓣膜支架激光切割、电化学抛光、热处理定型等核心工艺"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium resize-y" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">希望对接的机构类型</label>
                  <div className="flex flex-wrap gap-2">
                    {['高校/研究院', '材料企业', '临床医院'].map(opt => (
                      <span key={opt} className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#0052D9] text-white">{opt}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">联系人</label>
                    <input type="text" readOnly value="林总"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">联系电话</label>
                    <input type="text" readOnly value="0571-86759022"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 bg-slate-50 font-medium" />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {/* 审核资料弹窗 */}
        {viewingCorp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
            <div className="w-full max-w-lg bg-white shadow-xl overflow-hidden border border-[#E5E7EB]">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">审核资料 — {viewingCorp.name}</h3>
                <button onClick={() => setViewingCorp(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer">✕</button>
              </div>
              <div className="p-5 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="font-bold text-slate-500">企业名称：</span><span className="text-slate-800">{viewingCorp.name}</span></div>
                  <div><span className="font-bold text-slate-500">统一信用代码：</span><span className="text-slate-800 font-mono">{viewingCorp.creditCode}</span></div>
                  <div><span className="font-bold text-slate-500">联系人：</span><span className="text-slate-800">{viewingCorp.phone}</span></div>
                  <div><span className="font-bold text-slate-500">提交日期：</span><span className="text-slate-400">{viewingCorp.date}</span></div>
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <p className="font-bold text-slate-500 mb-2">提交的认证材料：</p>
                  <div className="grid grid-cols-3 gap-3">
                    {['营业执照', '身份证', '授权书（加盖公章）'].map(doc => (
                      <div key={doc} className="border rounded-lg p-4 text-center space-y-1 bg-slate-50">
                        <span className="text-lg">📄</span>
                        <p className="text-[10px] text-slate-600 font-semibold">{doc}</p>
                        <p className="text-[9px] text-slate-400">已上传</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button onClick={() => { handleDecline(viewingCorp.id); setViewingCorp(null); }}
                    className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold rounded-lg cursor-pointer">驳回</button>
                  <button onClick={() => { handleApprove(viewingCorp.id); setViewingCorp(null); }}
                    className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">核准通过</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 人员分配弹窗 */}
        {assignDemandId && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setAssignDemandId(null)} />
            <div className="fixed top-0 right-0 h-full w-[480px] bg-white border-l border-slate-200 z-50 overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">分配处理人员</h3>
                <button onClick={() => setAssignDemandId(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-400">需求编号：<span className="font-mono font-bold text-slate-700">{assignDemandId}</span></p>
                {/* 岗位分类快捷筛选 */}
                <div className="flex flex-wrap gap-2">
                  {STAFF_ROLE_TYPES.map(rt => (
                    <button key={rt}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                        rt === '全部' ? 'bg-[#0052D9] border-[#0052D9] text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-[#0052D9]'
                      }`}>{rt}</button>
                  ))}
                </div>
                {/* 人员列表 */}
                <div className="space-y-2">
                  {MOCK_STAFF.map(staff => (
                    <div key={staff.id} onClick={() => handleAssignStaff(staff.id)}
                      className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3 hover:bg-blue-50/50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#0052D9]/10 text-[#0052D9] flex items-center justify-center text-sm font-bold">
                          {staff.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{staff.name}</p>
                          <p className="text-xs text-slate-400">{staff.role}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                        staff.roleType === '咨询' ? 'bg-blue-50 text-blue-700' :
                        staff.roleType === '金融' ? 'bg-amber-50 text-amber-700' :
                        staff.roleType === '政府' ? 'bg-emerald-50 text-emerald-700' :
                        'bg-violet-50 text-violet-700'
                      }`}>{staff.roleType}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* 沟通确认弹窗 */}
        {confirmDemandId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
            <div className="w-full max-w-md bg-white shadow-xl border border-[#E5E7EB]">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">沟通确认</h3>
                <button onClick={() => setConfirmDemandId(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer">✕</button>
              </div>
              <div className="p-5 space-y-5">
                <div>
                  <p className="text-xs font-bold text-slate-700 mb-3">此需求工单状态：</p>
                  <div className="flex gap-3">
                    <button onClick={() => setConfirmResult('完成')}
                      className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold border-2 cursor-pointer transition-all ${
                        confirmResult === '完成' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-500 hover:border-emerald-300'
                      }`}>
                      ✓ 已完成
                    </button>
                    <button onClick={() => setConfirmResult('延期')}
                      className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold border-2 cursor-pointer transition-all ${
                        confirmResult === '延期' ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-slate-200 text-slate-500 hover:border-amber-300'
                      }`}>
                      ⏳ 延期
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-2 block">
                    备注 <span className="text-red-500">*</span>
                  </label>
                  <textarea value={confirmRemark} onChange={e => setConfirmRemark(e.target.value)}
                    placeholder="请输入处理备注..."
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium resize-y" />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button onClick={() => setConfirmDemandId(null)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold rounded-lg cursor-pointer">取消</button>
                  <button onClick={() => {
                    if (!confirmResult || !confirmRemark.trim()) return;
                    if (confirmResult === '完成') {
                      setCompletedActions(prev => ({
                        ...prev,
                        [confirmDemandId]: [...(prev[confirmDemandId] || []), '沟通确认'],
                      }));
                    }
                    setDemandStatusOverrides(prev => ({
                      ...prev,
                      [confirmDemandId]: confirmResult,
                    }));
                    setConfirmDemandId(null);
                  }}
                    disabled={!confirmResult || !confirmRemark.trim()}
                    className={`px-4 py-2 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors ${
                      confirmResult && confirmRemark.trim() ? 'bg-[#0052D9] hover:bg-[#0042A9]' : 'bg-slate-300 cursor-not-allowed'
                    }`}>确认提交</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 处理面板 */}
        {processDemandId && (() => {
          const demand = MOCK_DEMANDS.find(d => d.id === processDemandId) || MOCK_DEMANDS[2];
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
              <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white shadow-2xl border border-slate-200">
                <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
                  <h3 className="text-base font-black text-slate-900">处理事项</h3>
                  <button onClick={() => setProcessDemandId(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
                <div className="p-6 space-y-6">
                  {/* 需求方向 */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">需求方向</h4>
                    <p className="text-base font-black text-slate-800">{demand.subject}</p>
                    <p className="text-xs text-slate-400 mt-1">客户：{demand.clientName}</p>
                  </div>

                  <hr className="border-slate-100" />

                  {/* 成果推荐 */}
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
                      <div className="flex gap-2 mt-3">
                      </div>
                    </div>
                  </div>

                  {/* 成果备选 */}
                  <div>
                    <h4 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-slate-400 rounded-full inline-block" />成果备选
                    </h4>
                    <div className="space-y-2">
                      {[
                        { name: '主动脉瓣置换的多元辅助诊疗方案', inst: '北京工业大学', contact: '', phone: '136XXXXXXXX' },
                        { name: '组织工程异种无支架生物瓣的研制及实验研究', inst: '同济大学', contact: '', phone: '138XXXXXXXX' },
                        { name: '聚合物纤维骨架增强型体内工程化血管', inst: '南开大学', contact: '孔德领、王恺', phone: '139XXXXXXXX' },
                      ].map((alt, i) => (
                        <div key={i} className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold text-slate-800">{alt.name}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                              <span>{alt.inst}</span>
                              {alt.contact && <><span>|</span><span>{alt.contact}</span></>}
                              <span>|</span>
                              <span>{alt.phone}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                    <button onClick={() => setProcessDemandId(null)}
                      className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold rounded-lg cursor-pointer">关闭</button>
                    <button onClick={() => {
                      setCompletedActions(prev => ({ ...prev, [processDemandId]: [...(prev[processDemandId] || []), '处理'] }));
                      setProcessDemandId(null);
                    }}
                      className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors">完成处理</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* 已受理 Toast */}
        {acceptedMsg && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-emerald-600 text-white text-sm font-bold rounded-lg shadow-lg animate-pulse">
            已受理
          </div>
        )}

      </div>
    </div>
  );
}
