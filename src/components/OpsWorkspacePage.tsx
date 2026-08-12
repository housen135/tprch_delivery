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
  FileText,
  Upload,
  Check,
  Loader2,
  ArrowLeft,
  Download,
} from 'lucide-react';

type OpsTabId = 'demand_pool' | 'client_mgmt' | 'user_mgmt' | 'push_config' | 'stats' | 'doc_mgmt';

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

interface FootprintRecord {
  id: string;
  name: string;
  date: string;
  action: string;
  detail: string;
  targetName: string;
  targetType: string;
  ip?: string;
  device?: string;
}

const MOCK_FOOTPRINTS: FootprintRecord[] = [
  { id: 'FP002', name: '张XX', date: '2026-07-01 14:00', action: '上传文件', detail: '上传了《XXXXX项目》的原始文件', targetName: 'XXXXX项目', targetType: '原始文件', ip: '192.168.1.101',  },
  { id: 'FP003', name: '张XX', date: '2026-06-30 19:00', action: '上传文件', detail: '上传了《XXXXX有限公司》生成项目分析报告', targetName: 'XXXXX有限公司', targetType: '原始文件', ip: '192.168.1.102', },
  { id: 'FP007', name: '张XX', date: '2026-06-28 10:00', action: '上传文件', detail: '上传了《XXXX有限公司》的项目原始文件', targetName: 'XXXX有限公司', targetType: '原始文件', ip: '192.168.1.88', },
  { id: 'FP008', name: '张XX', date: '2026-06-28 15:00', action: '申请原始文件', detail: '对原始文件《XXXXXX》申请了查看的权限', targetName: 'HJ202606150003', targetType: '原始文件', ip: '10.0.0.72', }
];

interface CorporationRecord {
  id: string;
  name: string;
  creditCode: string;
  status: '已认证' | '待审核' | '暂未认证';
  date: string;
  phone: string;
}

// ===== 文档管理 types =====
interface DocRecord {
  id: number;
  department: string;
  projectSource: string;
  fileName: string;
  uploadPerson: string;
  uploadTime: string;
  reportStatus: '生成报告' | '生成中' | '查看';
  fileStatus: '申请' | '已申请' | '查看';
  pdfUrl?: string;
}

const MOCK_DOCS: DocRecord[] = [
  { id: 1, department: '科技金融事业部', projectSource: '2026年萧山区5213人才第一批项目评审', fileName: 'XXXX股份有限公司', uploadPerson: '李XXX', uploadTime: '2026-07-01', reportStatus: '查看', fileStatus: '查看' },
  { id: 2, department: '科技金融事业部', projectSource: '2026年萧山区5213人才第一批项目评审', fileName: 'XXXXX项目', uploadPerson: '李XXX', uploadTime: '2026-07-01', reportStatus: '生成中', fileStatus: '申请' },
  { id: 3, department: '科技金融事业部', projectSource: '2026年萧山区5213人才第一批项目评审', fileName: 'XXXXX项目', uploadPerson: '李XXX', uploadTime: '2026-07-01', reportStatus: '查看', fileStatus: '申请' },
  { id: 4, department: '科技金融事业部', projectSource: '2026年西湖区西湖英才第一批项目评审', fileName: 'XXXXX项目', uploadPerson: '李XXX', uploadTime: '2026-07-01', reportStatus: '生成报告', fileStatus: '已申请' },
  { id: 5, department: '科技咨询事业部', projectSource: '2026年衢州市第二批南孔精英项目评审', fileName: 'XXXX有限公司', uploadPerson: '张XX', uploadTime: '2026-07-03', reportStatus: '查看', fileStatus: '查看' },
];

const DOC_DEPARTMENTS = ['全部', '科技金融事业部', '科技咨询事业部', '人才科创事业部', '园区成果事业部'];

const MOCK_CORPORATIONS: CorporationRecord[] = [
  { id: '1', name: '杭州启明医疗器械股份有限公司', creditCode: '91330100691707450N', status: '已认证', date: '2026-06-01', phone: '0571-86759022' },
  { id: '2', name: '杭州五渡科技有限公司', creditCode: '91330100MA2GY0FL11', status: '已认证', date: '2026-05-28', phone: '13611112222' },
  { id: '3', name: '杭州阿里巴巴科技有限公司', creditCode: '91330100742112211A', status: '待审核', date: '2026-06-02', phone: '18888889999' },
  { id: '4', name: '杭州极兔科技有限公司', creditCode: '91330100MA2T1E001B', status: '暂未认证', date: '2026-06-02', phone: '15912345678' },
];

const MOCK_DEMANDS: DemandRecord[] = [
  { id: 'HJ201606130042', subject: '滨江区智能制造数字化改造方案', clientName: '滨江物联网小镇', type: '找技术', status: '需求提交', deadline: '剩余7h',actions: ['分配','处理'] },
  { id: 'HJ201606130041', subject: '心血管介入器械专利布局咨询', clientName: '上海微创心通医疗科技', type: '找技术', status: '需求提交', deadline: '剩余1天' },
  { id: 'HJ201606110021', subject: '三层复合小口径血管支架及其制备技术', clientName: '杭州启明医疗器械股份有限公司', type: '找技术', status: '分配', deadline: '剩余23h',actions: ['分配','处理'] },
  { id: 'HJ201606120001', subject: '高导热陶瓷基板产业化工艺专家', clientName: '杭州五渡科技有限公司', type: '找人才', status: '处理', deadline: '剩余8h' },
  { id: 'HJ202606150001', subject: '微流控芯片代工服务', clientName: '宁波新叶生物科技', type: '找技术', status: '需求提交', deadline: '剩余2h', actions: ['受理'] },
  { id: 'HJ202606150002', subject: '工业视觉缺陷检测算法', clientName: '苏州深视科技', type: '找技术', status: '处理', deadline: '剩余14h', actions: ['沟通确认'] },
  { id: 'HJ202606150003', subject: '机器人控制算法首席科学家', clientName: '杭州宇树科技', type: '找人才', status: '分配', deadline: '剩余1天', actions: ['分配','处理'] },
  { id: 'HJ202606140005', subject: '生物材料表面改性技术专家', clientName: '浙江力聚热能', type: '找人才', status: '需求提交', deadline: '剩余1天2h', actions: ['受理', '分配','处理'] },
  { id: 'HJ202606150004', subject: '碳化硅衬底检测设备技术咨询', clientName: '嘉兴博蓝特半导体', type: '找技术', status: '需求提交', deadline: '剩余6h', actions: ['受理', '分配', '处理'] },
  { id: 'HJ202606150005', subject: '智能网联汽车感知算法专家', clientName: '苏州相城区招商局', type: '找人才', status: '处理', deadline: '剩余2天', actions: ['沟通确认'] },
];

const CLIENT_TYPES = ['全部', '企业客户', '政府客户', '游客', '机构客户'];
const CLIENT_TIME_RANGES = ['全部', '近一周', '近三十天', '近90天'];
const CLIENT_REGIONS = ['全部', '杭州市', '宁波市', '上海市', '苏州市', '嘉兴市'];

const MOCK_CLIENTS: ClientRecord[] = [
  { id: 'C001', name: '杭州启明医疗', type: '企业客户', tags: '医疗器械、高成长', relatedDemand: '找技术-支架技术' },
  { id: 'C002', name: '滨江物联网小镇', type: '政府客户', tags: '产业园、科技园区', relatedDemand: '找技术-数字化改造' },
  { id: 'C003', name: '上海微创心通医疗科技', type: '企业客户', tags: '医疗器械、介入瓣膜', relatedDemand: '找技术-专利布局' },
  { id: 'C004', name: '宁波新叶生物科技', type: '企业客户', tags: '生物医药、微流控', relatedDemand: '找技术-芯片代工' },
  { id: 'C005', name: '苏州相城区招商局', type: '政府客户', tags: '智能网联汽车', relatedDemand: '找人才-感知算法' },
  { id: 'C006', name: '杭州宇树科技', type: '游客', tags: '机器人、算法人才缺', relatedDemand: '找人才-硬件工程师' },
];

const DEMAND_TYPES = ['全部', '找技术', '找人才'];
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

  // ===== 文档管理 state =====
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadProjectSource, setUploadProjectSource] = useState('');
  const [uploadGenerateReport, setUploadGenerateReport] = useState(false);
  const [uploadFileName, setUploadFileName] = useState('');
  const [showReportTypeDropdown, setShowReportTypeDropdown] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState('项目分析报告');
  const [docs, setDocs] = useState<DocRecord[]>(MOCK_DOCS);
  const [docDeptFilter, setDocDeptFilter] = useState('全部');
  const [docSourceFilter, setDocSourceFilter] = useState('');
  const [docTimeFilter, setDocTimeFilter] = useState('');
  const [docPage, setDocPage] = useState(1);
  const [selectedDocIds, setSelectedDocIds] = useState<Set<number>>(new Set());
  const [viewingReportDoc, setViewingReportDoc] = useState<DocRecord | null>(null);
  const [viewingFileDoc, setViewingFileDoc] = useState<DocRecord | null>(null);
  const [showFileModal, setShowFileModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [footprintDetail, setFootprintDetail] = useState<FootprintRecord | null>(null);
  const PAGE_SIZE = 3;

  // 所有项目来源（去重）
  const allDocSources = Array.from(new Set(docs.map(d => d.projectSource)));

  // 筛选
  const filteredDocs = docs
    .filter(d => {
      if (docDeptFilter !== '全部' && d.department !== docDeptFilter) return false;
      if (docSourceFilter && !d.projectSource.includes(docSourceFilter)) return false;
      if (docTimeFilter && !d.uploadTime.includes(docTimeFilter)) return false;
      return true;
    })
    .sort((a, b) => b.uploadTime.localeCompare(a.uploadTime));

  const totalPages = Math.ceil(filteredDocs.length / PAGE_SIZE);
  const pagedDocs = filteredDocs.slice((docPage - 1) * PAGE_SIZE, docPage * PAGE_SIZE);

  const toggleSelectDoc = (id: number) => {
    setSelectedDocIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSelectAllPage = () => {
    const pageIds = new Set(pagedDocs.map(d => d.id));
    const allSelected = pagedDocs.every(d => selectedDocIds.has(d.id));
    setSelectedDocIds(prev => {
      const next = new Set(prev);
      if (allSelected) {
        pageIds.forEach(id => next.delete(id));
      } else {
        pageIds.forEach(id => next.add(id));
      }
      return next;
    });
  };

  const handleBatchApply = () => {
    if (selectedDocIds.size === 0) {
      setToastMsg('请选择对应项目');
      setTimeout(() => setToastMsg(null), 2500);
      return;
    }
    const selectedDocs = docs.filter(d => selectedDocIds.has(d.id));
    const appliedNames = selectedDocs.map(d => d.fileName);
    setDocs(prev => prev.map(d =>
      selectedDocIds.has(d.id) ? { ...d, fileStatus: '已申请' as const } : d
    ));
    setToastMsg(`已经提交 ${appliedNames.join('、')}等原文权限的申请`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleBatchGenerateReport = () => {
    if (selectedDocIds.size === 0) {
      setToastMsg('请选择对应项目');
      setTimeout(() => setToastMsg(null), 2500);
      return;
    }
    setDocs(prev => prev.map(d =>
      selectedDocIds.has(d.id) && d.reportStatus === '生成报告' ? { ...d, reportStatus: '生成中' as const } : d
    ));
  };

  const handleReportAction = (doc: DocRecord) => {
    if (doc.reportStatus === '生成报告') {
      setDocs(prev => prev.map(d => d.id === doc.id ? { ...d, reportStatus: '生成中' as const } : d));
    } else if (doc.reportStatus === '查看') {
      setViewingReportDoc(doc);
    }
  };

  const handleFileAction = (doc: DocRecord) => {
    if (doc.fileStatus === '申请') {
      setDocs(prev => prev.map(d => d.id === doc.id ? { ...d, fileStatus: '已申请' as const } : d));
      setToastMsg(`已经提交 ${doc.fileName}等原文权限的申请`);
      setTimeout(() => setToastMsg(null), 3000);
    } else if (doc.fileStatus === '查看') {
      window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank');
    }
  };

  const handleUpload = () => {
    if (!uploadProjectSource.trim()) return;
    const newDoc: DocRecord = {
      id: docs.length + 1,
      department: '科技金融事业部',
      projectSource: uploadProjectSource,
      fileName: uploadFileName || '未命名文件',
      uploadPerson: '当前用户',
      uploadTime: new Date().toISOString().slice(0, 10),
      reportStatus: uploadGenerateReport ? '生成中' : '生成报告',
      fileStatus: '申请',
    };
    setDocs(prev => [newDoc, ...prev]);
    setShowUploadModal(false);
    setUploadProjectSource('');
    setUploadGenerateReport(false);
    setUploadFileName('');
  };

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
    { id: 'doc_mgmt', label: '文档管理', icon: FileText },
    { id: 'stats', label: '个人足迹', icon: BarChart3 },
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
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">业务人员工作台</h1>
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

          {/* Tab: 个人足迹 */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
                      <th className="py-4 px-5 font-bold text-[#334155] text-sm w-16">序号</th>
                      <th className="py-4 px-5 font-bold text-[#334155] text-sm">姓名</th>
                      <th className="py-4 px-5 font-bold text-[#334155] text-sm">日期</th>
                      <th className="py-4 px-5 font-bold text-[#334155] text-sm">动作</th>
                      <th className="py-4 px-5 font-bold text-[#334155] text-center text-sm">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_FOOTPRINTS.map((fp, i) => (
                      <tr key={fp.id}
                        className={`border-b border-slate-200 hover:bg-blue-50/30 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                        <td className="py-4 px-5 text-slate-600 font-semibold text-sm">{i + 1}</td>
                        <td className="py-4 px-5 font-semibold text-slate-800 text-sm">{fp.name}</td>
                        <td className="py-4 px-5 text-slate-600 text-sm">{fp.date}</td>
                        <td className="py-4 px-5 text-sm">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-50 text-[#0052D9]">{fp.action}</span>
                        </td>
                        <td className="py-4 px-5 text-center">
                          <button
                            onClick={() => setFootprintDetail(fp)}
                            className="text-xs font-bold text-[#0052D9] hover:text-[#0042A9] cursor-pointer transition-colors"
                          >
                            [详情]
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-center text-sm text-slate-400 pt-2">
                共 {MOCK_FOOTPRINTS.length} 条足迹记录
              </div>
            </div>
          )}

          {/* Tab: 文档管理 */}
          {activeTab === 'doc_mgmt' && (
            <div className="space-y-6">
              {/* 上传按钮 + 批量操作 */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-bold rounded-lg cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  上传文件
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleBatchApply}
                    className="px-4 py-2 border border-[#0052D9] text-[#0052D9] hover:bg-blue-50 text-sm font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    批量申请
                  </button>
                  <button
                    onClick={handleBatchGenerateReport}
                    className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    批量生成报告
                  </button>
                </div>
              </div>

              {/* 筛选 */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-600 shrink-0">部门：</span>
                  <select value={docDeptFilter} onChange={e => { setDocDeptFilter(e.target.value); setDocPage(1); }}
                    className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[140px]">
                    {DOC_DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-600 shrink-0">项目来源：</span>
                  <select value={docSourceFilter} onChange={e => { setDocSourceFilter(e.target.value); setDocPage(1); }}
                    className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9] cursor-pointer min-w-[200px]">
                    <option value="">全部</option>
                    {allDocSources.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-600 shrink-0">上传时间：</span>
                  <input type="date" value={docTimeFilter} onChange={e => { setDocTimeFilter(e.target.value); setDocPage(1); }}
                    className="text-sm font-semibold text-slate-700 bg-transparent border-b border-slate-300 px-1 py-2 outline-hidden focus:border-[#0052D9]" />
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* 列表 */}
              <div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm w-10">
                        <div
                          onClick={toggleSelectAllPage}
                          className={`w-4 h-4 border-2 rounded cursor-pointer flex items-center justify-center mx-auto transition-colors ${
                            pagedDocs.length > 0 && pagedDocs.every(d => selectedDocIds.has(d.id))
                              ? 'bg-[#0052D9] border-[#0052D9]'
                              : 'border-slate-300 hover:border-[#0052D9]'
                          }`}
                        >
                          {pagedDocs.length > 0 && pagedDocs.every(d => selectedDocIds.has(d.id)) && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                      </th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm w-12">序号</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm">所属部门</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm">项目来源</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm">文件名称</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm">上传人员</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm">上传时间</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm text-center">分析报告</th>
                      <th className="py-4 px-3 font-bold text-[#334155] text-sm text-center">原始文件</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedDocs.map((d, i) => {
                      const globalIdx = (docPage - 1) * PAGE_SIZE + i + 1;
                      const isSelected = selectedDocIds.has(d.id);
                      return (
                        <tr key={d.id}
                          className={`border-b border-slate-200 hover:bg-blue-50/30 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                          <td className="py-4 px-3 text-center">
                            <div
                              onClick={() => toggleSelectDoc(d.id)}
                              className={`w-4 h-4 border-2 rounded cursor-pointer flex items-center justify-center mx-auto transition-colors ${
                                isSelected ? 'bg-[#0052D9] border-[#0052D9]' : 'border-slate-300 hover:border-[#0052D9]'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                          </td>
                          <td className="py-4 px-3 text-slate-600 font-semibold text-sm">{globalIdx}</td>
                          <td className="py-4 px-3 text-slate-600 text-sm">{d.department}</td>
                          <td className="py-4 px-3 text-slate-600 text-sm">{d.projectSource}</td>
                          <td className="py-4 px-3 font-semibold text-slate-800 text-sm">{d.fileName}</td>
                          <td className="py-4 px-3 text-slate-600 text-sm">{d.uploadPerson}</td>
                          <td className="py-4 px-3 text-slate-600 text-sm">{d.uploadTime}</td>
                          <td className="py-4 px-3 text-center">
                            {d.reportStatus === '生成中' ? (
                              <span className="text-xs font-bold text-slate-400 inline-flex items-center gap-1">
                                <Loader2 className="w-3 h-3 animate-spin" />生成中
                              </span>
                            ) : (
                              <button
                                onClick={() => handleReportAction(d)}
                                className="text-xs font-bold text-[#0052D9] hover:text-[#0042A9] cursor-pointer transition-colors"
                              >
                                {d.reportStatus}
                              </button>
                            )}
                          </td>
                          <td className="py-4 px-3 text-center">
                            {d.fileStatus === '已申请' ? (
                              <span className="text-xs font-bold text-slate-400 inline-flex items-center gap-1">
                                <Loader2 className="w-3 h-3 animate-spin" />已申请
                              </span>
                            ) : (
                              <button
                                onClick={() => handleFileAction(d)}
                                className="text-xs font-bold text-[#0052D9] hover:text-[#0042A9] cursor-pointer transition-colors"
                              >
                                {d.fileStatus === '申请' ? '申请' : '查看'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* 分页 */}
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>共 {filteredDocs.length} 条，第 {docPage}/{totalPages || 1} 页</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDocPage(p => Math.max(1, p - 1))}
                    disabled={docPage <= 1}
                    className="px-3 py-1 border border-slate-200 rounded text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    上一页
                  </button>
                  <button
                    onClick={() => setDocPage(p => Math.min(totalPages || 1, p + 1))}
                    disabled={docPage >= (totalPages || 1)}
                    className="px-3 py-1 border border-slate-200 rounded text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    下一页
                  </button>
                </div>
              </div>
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

        {/* 上传文件弹窗 */}
        {showUploadModal && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowUploadModal(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] bg-white border border-slate-200 z-50 shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">上传项目原始文件</h3>
                <button onClick={() => setShowUploadModal(false)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-5">
                {/* 上传图标区域 */}
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-[#0052D9] transition-colors cursor-pointer bg-slate-50/50">
                  <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-700">点击上传项目原始文件</p>
                </div>
                <p className="text-xs text-slate-400 text-center">
                  将文件名称改为规范公司或者项目名称，便于使用
                </p>

                {/* 项目来源/批次 */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    项目来源/批次 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={uploadProjectSource}
                    onChange={e => setUploadProjectSource(e.target.value)}
                    placeholder="XXXX计划"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium"
                  />
                </div>

                {/* 上传后立即生成报告 */}
                <label className="flex items-center gap-2 cursor-pointer select-none group">
                  <div className={`w-4 h-4 border-2 rounded flex items-center justify-center flex-shrink-0 transition-colors ${uploadGenerateReport ? 'bg-[#0052D9] border-[#0052D9]' : 'border-slate-300 group-hover:border-[#0052D9]'}`}>
                    {uploadGenerateReport && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <input
                    type="checkbox"
                    checked={uploadGenerateReport}
                    onChange={e => {
                      setUploadGenerateReport(e.target.checked);
                      if (!e.target.checked) setShowReportTypeDropdown(false);
                    }}
                    className="sr-only"
                  />
                  <span className="text-sm font-bold text-slate-700">上传后立即生成报告</span>
                </label>

                {/* 报告类型下拉 */}
                {uploadGenerateReport && (
                  <div className="relative">
                    <button
                      onClick={() => setShowReportTypeDropdown(!showReportTypeDropdown)}
                      className="w-full flex items-center justify-between px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:border-[#0052D9] bg-white cursor-pointer transition-colors"
                    >
                      <span>{selectedReportType}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showReportTypeDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {showReportTypeDropdown && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowReportTypeDropdown(false)} />
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-20 overflow-hidden">
                          <div
                            onClick={() => {
                              setSelectedReportType('项目分析报告');
                              setShowReportTypeDropdown(false);
                            }}
                            className="px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-blue-50 cursor-pointer transition-colors flex items-center gap-2"
                          >
                            <div className={`w-4 h-4 border-2 rounded flex items-center justify-center flex-shrink-0 ${selectedReportType === '项目分析报告' ? 'bg-[#0052D9] border-[#0052D9]' : 'border-slate-300'}`}>
                              {selectedReportType === '项目分析报告' && <Check className="w-3 h-3 text-white" />}
                            </div>
                            项目分析报告
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* 上传按钮 */}
                <button
                  onClick={handleUpload}
                  disabled={!uploadProjectSource.trim()}
                  className={`w-full py-2.5 text-white text-sm font-bold rounded-lg cursor-pointer transition-colors ${
                    uploadProjectSource.trim()
                      ? 'bg-[#0052D9] hover:bg-[#0042A9]'
                      : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  上传
                </button>
              </div>
            </div>
          </>
        )}

        {/* 报告查看页面 */}
        {viewingReportDoc && (
          <>
            <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 z-10">
                <button
                  onClick={() => setViewingReportDoc(null)}
                  className="flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0052D9] cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  返回
                </button>
                <h3 className="text-base font-black text-slate-900">{viewingReportDoc.fileName} — 分析报告</h3>
              </div>

              {/* Report content — simplified EnterpriseAnalysisPage style */}
              <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
                {/* Report header */}
                <div className="bg-white border rounded-sm overflow-hidden">
                  <div className="px-8 py-6 bg-gray-50/50">
                    <h2 className="text-xl font-bold text-gray-900">{viewingReportDoc.fileName}</h2>
                    <p className="text-xs text-gray-400 mt-1 font-mono">
                      报告日期：{viewingReportDoc.uploadTime} &nbsp;|&nbsp; 项目来源：{viewingReportDoc.projectSource} &nbsp;|&nbsp; 数据来源：火炬数据底座
                    </p>
                  </div>
                </div>

                {/* Module I: 企业概况 */}
                <div className="bg-white border rounded-sm overflow-hidden">
                  <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                    <div className="border-b-2 border-gray-800 pb-2 mb-6">
                      <h3 className="text-base font-bold text-gray-900">模块一 · 企业概况</h3>
                    </div>
                    <blockquote className="border-l-2 border-gray-300 pl-4 text-xs text-gray-500 mb-6">
                      本章基于工商登记数据分析{viewingReportDoc.fileName}的企业基本情况、股权结构、工商变更、融资情况、科创基础、涉诉处罚及基本面风险。
                    </blockquote>

                    <h4 className="font-bold text-gray-900 mb-3">1.1 企业基本信息</h4>
                    <p className="font-bold mb-2">{viewingReportDoc.fileName}</p>
                    <table className="w-full text-xs border-collapse mb-4">
                      <tbody>
                        {[['成立日期','2013-07-18'],['经营期限','2013-07-18 至 2043-07-17'],['注册资本','7,476.5706万元'],['注册地址','浙江省嘉兴市南湖区亚太路778号（嘉兴科技城）9号楼二层北'],['经营范围','电子陶瓷元器件的研发、生产、销售；电子元件及组件的销售；从事进出口业务；软件开发']].map(([k,v]) => (
                          <tr key={k} className="border-b border-gray-100"><td className="py-2 pr-4 text-gray-400 font-medium w-28">{k}</td><td className="py-2 font-medium text-gray-700">{v}</td></tr>
                        ))}
                      </tbody>
                    </table>

                    <h4 className="font-bold text-gray-900 mb-3 mt-6">1.2 股权结构</h4>
                    <table className="w-full text-xs border-collapse mb-3">
                      <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">指标</th><th className="py-1.5 text-left">数据</th></tr></thead>
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="py-1.5">股东总数</td><td className="py-1.5">17</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5">Top3合计持股比例</td><td className="py-1.5">63.63%</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5">投资机构数</td><td className="py-1.5">2</td></tr>
                      </tbody>
                    </table>

                    <h4 className="font-bold text-gray-900 mb-3 mt-6">1.3 科创基础</h4>
                    <p className="text-xs text-gray-600 mb-2">专利总数：93项（发明专利约35项，实用新型约45项）&nbsp;|&nbsp; 注册商标：11项</p>
                    <p className="text-xs text-gray-500">拥有完整的知识产权布局。核心技术团队以朱德权、黄世东、徐荣军为核心发明人。国内首批规模化量产AlN陶瓷电路板企业，技术先发优势显著。</p>

                    <h4 className="font-bold text-gray-900 mb-3 mt-6">1.4 基本面风险分析</h4>
                    <p className="text-xs text-gray-700 mb-2">综合风险评级：[中] &nbsp;|&nbsp; 基本面质量：[高] &nbsp;|&nbsp; 稳定性评级：[中]</p>
                  </div>
                </div>

                {/* Module II: 技术及市场分析 */}
                <div className="bg-white border rounded-sm overflow-hidden">
                  <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                    <div className="border-b-2 border-gray-800 pb-2 mb-6">
                      <h3 className="text-base font-bold text-gray-900">模块二 · 技术及市场分析</h3>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3">2.1 产品及技术分析</h4>
                    <div className="space-y-3 mb-4">
                      {[
                        ['活性金属钎焊氮化硅陶瓷覆铜板 [核心产品]','成长期','面向新能源汽车SiC功率模块的高可靠陶瓷封装基板，高抗弯强度、厚铜承载。'],
                        ['活性金属钎焊氮化铝陶瓷覆铜板 [核心产品]','成长期','以AlN陶瓷为基材的高导热覆铜板，适用于高压大功率电力电子器件。'],
                        ['氧化铝陶瓷覆铜板','成熟期','基于Al₂O₃的DBC覆铜板，兼具绝缘性、载流能力和成本优势。'],
                      ].map(([name,stage,desc]) => (
                        <div key={name} className="border rounded-sm p-3">
                          <div className="flex justify-between items-start mb-1">
                            <p className="font-bold text-xs text-gray-900">{name}</p>
                            <span className="text-[10px] text-gray-400 shrink-0 ml-2">{stage}</span>
                          </div>
                          <p className="text-xs text-gray-500">{desc}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="font-bold text-gray-900 mb-3 mt-6">2.2 行业及市场分析</h4>
                    <p className="text-xs text-gray-600 mb-3">行业定位：功率半导体封装材料行业，属于先进陶瓷材料和电子元器件的交叉领域。陶瓷覆铜板是功率半导体模块的关键封装材料。</p>
                    <table className="w-full text-xs border-collapse mb-4">
                      <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">产品/市场</th><th className="py-1.5 text-left">市场规模</th><th className="py-1.5 text-left">增长率</th></tr></thead>
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">陶瓷基板（整体）</td><td className="py-1.5">2024年全球约85.4亿美元</td><td className="py-1.5">CAGR 4.5%-6.5%</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">Si₃N₄ AMB基板</td><td className="py-1.5">高价值细分赛道，受SiC模块驱动</td><td className="py-1.5">高于行业平均</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Module III: 团队分析 */}
                <div className="bg-white border rounded-sm overflow-hidden">
                  <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                    <div className="border-b-2 border-gray-800 pb-2 mb-6">
                      <h3 className="text-base font-bold text-gray-900">模块三 · 团队分析</h3>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-3">3.1 技术负责人分析</h4>
                    <table className="w-full text-xs border-collapse mb-3">
                      <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">姓名</th><th className="py-1.5 text-center">专利数量</th><th className="py-1.5 text-left">年份跨度</th></tr></thead>
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">黄世东 *</td><td className="py-1.5 text-center">42</td><td className="py-1.5">2016-2025</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5">徐荣军</td><td className="py-1.5 text-center">19</td><td className="py-1.5">2020-2025</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5">季玮</td><td className="py-1.5 text-center">15</td><td className="py-1.5">2020-2025</td></tr>
                      </tbody>
                    </table>
                    <p className="text-xs text-gray-500">* 疑似技术负责人黄世东：在42项专利中出现，覆盖2016至2025年全部技术周期。</p>

                    <h4 className="font-bold text-gray-900 mb-3 mt-6">3.2 团队稳定性分析</h4>
                    <p className="text-xs text-gray-600">技术团队稳定性：[较高] 核心发明人持续活跃，第二梯队贡献稳定并有新成员不断加入。</p>
                  </div>
                </div>

                {/* Module IV: 综合评价 */}
                <div className="bg-white border rounded-sm overflow-hidden">
                  <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                    <div className="border-b-2 border-gray-800 pb-2 mb-6">
                      <h3 className="text-base font-bold text-gray-900">模块四 · 综合评价</h3>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">火炬综合评级：<strong>A级（置信度：中）</strong></p>
                    <table className="w-full text-xs border-collapse mb-4">
                      <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">维度</th><th className="py-1.5 text-left">评级</th><th className="py-1.5 text-left">依据摘要</th></tr></thead>
                      <tbody>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">基本情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">高新技术企业+专精特新</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">产品技术</td><td className="py-1.5">高</td><td className="py-1.5 text-gray-500">93项专利覆盖全产业链</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">市场情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">受益新能源汽车SiC增长</td></tr>
                        <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">团队情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">核心团队稳定运行</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 原始文件查看弹窗 */}
        {showFileModal && viewingFileDoc && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => { setShowFileModal(false); setViewingFileDoc(null); }} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] bg-white border border-slate-200 z-50 shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">原始文件 — {viewingFileDoc.fileName}</h3>
                <button onClick={() => { setShowFileModal(false); setViewingFileDoc(null); }} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-4 text-center">
                <div className="border rounded-lg p-12 bg-slate-50">
                  <Upload className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-700 mb-1">{viewingFileDoc.fileName}.pdf</p>
                  <p className="text-xs text-slate-400 mb-4">项目来源：{viewingFileDoc.projectSource}</p>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    查看 PDF
                  </a>
                  <p className="text-xs text-slate-400 mt-3">点击查看在新窗口打开PDF文件</p>
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => { setShowFileModal(false); setViewingFileDoc(null); }}
                    className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold rounded-lg cursor-pointer transition-colors"
                  >
                    关闭
                  </button>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); }}
                    className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-bold rounded-lg cursor-pointer transition-colors inline-flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    下载文件
                  </a>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 个人足迹详情弹窗 */}
        {footprintDetail && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setFootprintDetail(null)} />
            <div className="fixed top-0 right-0 h-full w-[480px] bg-white border-l border-slate-200 z-50 overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">操作详情</h3>
                <button onClick={() => setFootprintDetail(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                {/* 操作人 */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#0052D9]/10 text-[#0052D9] flex items-center justify-center text-xl font-bold shrink-0">
                    {footprintDetail.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-lg font-black text-slate-900">{footprintDetail.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{footprintDetail.date}</p>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 操作信息 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">操作信息</h4>
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 shrink-0">动作：</span>
                      <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-50 text-[#0052D9]">{footprintDetail.action}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">详情描述：</span>
                      <p className="text-sm font-semibold text-slate-800 mt-1">{footprintDetail.detail}</p>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 关联对象 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">关联对象</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-slate-400">目标名称</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{footprintDetail.targetName}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">目标类型</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{footprintDetail.targetType}</p>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                {/* 操作环境 */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">操作环境</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-slate-400">IP 地址</span>
                      <p className="text-sm font-mono font-bold text-slate-800 mt-0.5">{footprintDetail.ip || '—'}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">设备 / 浏览器</span>
                      <p className="text-sm font-bold text-slate-800 mt-0.5">{footprintDetail.device || '—'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 通知 Toast */}
        {toastMsg && (
          <div className="fixed top-6 right-6 z-50 px-5 py-3 bg-[#0052D9] text-white text-sm font-bold rounded-lg shadow-lg animate-pulse">
            {toastMsg}
          </div>
        )}

      </div>
    </div>
  );
}
