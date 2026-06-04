/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  BarChart3, 
  CheckCircle, 
  Database, 
  FolderLock, 
  ArrowUpRight, 
  Sparkles, 
  Search, 
  FileCheck,
  Building,
  UserCheck,
  Clock,
  Trash2,
  Trash
} from 'lucide-react';
import { INITIAL_HISTORY } from '../types';

interface AdminPageProps {
  currentPage: string;
  historyList: string[];
  onClearHistory: () => void;
}

interface CorporationRecord {
  id: string;
  name: string;
  creditCode: string;
  status: '已认证' | '待审核' | '暂未认证';
  date: string;
  phone: string;
}

export function AdminPage({ historyList, onClearHistory }: AdminPageProps) {
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<'kpi' | 'users' | 'records'>('kpi');
  const [searchHistoryFilter, setSearchHistoryFilter] = useState('');
  
  // Simulated enterprise certification list
  const [corporations, setCorporations] = useState<CorporationRecord[]>([
    { id: '1', name: '杭州启明医疗器械股份有限公司', creditCode: '91330100691707450N', status: '已认证', date: '2026-06-01', phone: '0571-86759022' },
    { id: '2', name: '杭州五渡科技有限公司', creditCode: '91330100MA2GY0FL11', status: '已认证', date: '2026-05-28', phone: '13611112222' },
    { id: '3', name: '杭州阿里巴巴科技有限公司', creditCode: '91330100742112211A', status: '待审核', date: '2026-06-02', phone: '18888889999' },
    { id: '4', name: '杭州极兔科技有限公司', creditCode: '91330100MA2T1E001B', status: '暂未认证', date: '2026-06-02', phone: '15912345678' },
  ]);

  const handleApprove = (id: string) => {
    setCorporations(prev => prev.map(corp => {
      if (corp.id === id) {
        return { ...corp, status: '已认证' };
      }
      return corp;
    }));
  };

  const handleDecline = (id: string) => {
    setCorporations(prev => prev.map(corp => {
      if (corp.id === id) {
        return { ...corp, status: '暂未认证' };
      }
      return corp;
    }));
  };

  const filteredHistory = historyList.filter(item => 
    item.toLowerCase().includes(searchHistoryFilter.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 bg-slate-50/30">
      
      {/* Title */}
      <div className="bg-[#0052D9] text-white rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="space-y-1 z-10">
          <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
            <span>浙江省科技创星 · 火炬大脑智管驾驶舱</span>
            <Sparkles className="w-4 h-4 text-blue-200" />
          </h2>
          <p className="text-xs text-blue-100">
            赋能全省企业自建AI高新申报资质、无形资产估值与要素对接统计系统一站式治理后台。
          </p>
        </div>
        <div className="flex bg-white/20 p-1 rounded-xl gap-1.5 shrink-0 z-10 text-xs font-semibold backdrop-blur-xs">
          {[
            { id: 'kpi' as const, label: '统计大屏', icon: BarChart3 },
            { id: 'users' as const, label: '企业审核', icon: FileCheck },
            { id: 'records' as const, label: '检索日志', icon: Clock }
          ].map((sub) => {
            const Icon = sub.icon;
            const isSel = activeAdminSubTab === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setActiveAdminSubTab(sub.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  isSel ? 'bg-white text-[#0052D9] shadow-xs' : 'text-blue-100 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{sub.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub page 1: Platform Statistical Screen (统计大屏) */}
      {activeAdminSubTab === 'kpi' && (
        <div className="space-y-6">
          
          {/* Multi items KPI highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { val: '286,812 次', label: '累计AI要素检索', cap: '+18.4% 环比', color: 'text-[#0052D9] bg-[#F0F5FF]' },
              { val: '4,024 家', label: '已认证创新企业', cap: '+35 家新增', color: 'text-emerald-600 bg-emerald-50' },
              { val: '1,492 件', label: '核实投递科研专利', cap: 'TRL 5 占比极高', color: 'text-[#0052D9] bg-[#F0F5FF]/65' },
              { val: '280 位', label: '在库顶尖学者智囊', cap: '含浙大/交大科学家等', color: 'text-amber-500 bg-amber-50/50' },
            ].map((kpi, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs space-y-2">
                <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{kpi.label}</span>
                <p className="text-xl font-black text-slate-900">{kpi.val}</p>
                <span className="text-[10px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-xs font-semibold">{kpi.cap}</span>
              </div>
            ))}
          </div>

          {/* SVG data visualization vector charts representing search breakdowns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Search breakdowns */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2.5 flex items-center justify-between">
                <span>1. 全平台AI匹配检索要素构成</span>
                <span className="text-[10px] text-slate-400">实时计算</span>
              </h3>
              
              {/* Complex styled SVG Bar chart rendering search weights */}
              <div className="space-y-3 pt-2">
                {[
                  { label: '找企业 (Corporate Info)', val: '42%', width: 'w-[42%]', color: 'bg-[#0052D9]', count: '120,461' },
                  { label: '找技术 (Tech Breakthroughs)', val: '23%', width: 'w-[23%]', color: 'bg-indigo-600', count: '65,966' },
                  { label: '找人才 (Expert Talents)', val: '15%', width: 'w-[15%]', color: 'bg-cyan-600', count: '43,021' },
                  { label: '找政策 (Subsidy Policies)', val: '12%', width: 'w-[12%]', color: 'bg-emerald-600', count: '34,417' },
                  { label: '找资金 (Sci-Tech Loans)', val: '5%', width: 'w-[5%]', color: 'bg-amber-650', count: '14,340' },
                  { label: '找机构 (Labs Platforms)', val: '3%', width: 'w-[3%]', color: 'bg-rose-600', count: '8,607' },
                ].map((bar, i) => (
                  <div key={i} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-700">{bar.label}</span>
                      <span className="text-slate-400 font-mono">{bar.count} 次 ({bar.val})</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${bar.color} ${bar.width}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform query frequency curve chart drawn in raw SVG */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2.5 flex items-center justify-between">
                <span>2. 本季度AI大模型匹配计算频数曲线</span>
                <span className="text-[10px] text-[#0052D9] font-bold bg-[#F0F5FF] px-1.5 py-0.5 rounded-sm">数据极速更新</span>
              </h3>

              {/* Advanced SVG Vector drawing trend curves representing matching volumes */}
              <div className="relative pt-4 flex flex-col items-center">
                <svg className="w-full h-44 overflow-visible" viewBox="0 0 400 150">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0052D9" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#0052D9" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="70" x2="400" y2="70" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="120" x2="400" y2="120" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#e2e8f0" strokeWidth="1" />

                  {/* Shaded Area under Curve */}
                  <path 
                    d="M 10 130 C 60 100, 100 40, 150 50 C 200 60, 240 10, 280 20 C 320 30, 360 80, 390 15 L 390 150 L 10 150 Z" 
                    fill="url(#chartGlow)" 
                  />

                  {/* Curve Line */}
                  <path 
                    d="M 10 130 C 60 100, 100 40, 150 50 C 200 60, 240 10, 280 20 C 320 30, 360 80, 390 15" 
                    fill="none" 
                    stroke="#0052D9" 
                    strokeWidth="2.5" 
                    strokeLinecap="round"
                  />

                  {/* Data Points on top of Curve */}
                  <circle cx="10" cy="130" r="4" fill="#ffffff" stroke="#0052D9" strokeWidth="2" />
                  <circle cx="150" cy="50" r="4" fill="#ffffff" stroke="#0052D9" strokeWidth="2" />
                  <circle cx="280" cy="20" r="4" fill="#ffffff" stroke="#0052D9" strokeWidth="2" />
                  <circle cx="390" cy="15" r="4" fill="#ffffff" stroke="#0052D9" strokeWidth="2" />

                  {/* Labels */}
                  <text x="10" y="145" fontSize="8" fill="#94a3b8" fontFamily="monospace">三月</text>
                  <text x="150" y="145" fontSize="8" fill="#94a3b8" fontFamily="monospace">四月</text>
                  <text x="280" y="145" fontSize="8" fill="#94a3b8" fontFamily="monospace">五月</text>
                  <text x="360" y="145" fontSize="8" fill="#94a3b8" fontFamily="monospace">六月 (实时)</text>
                </svg>
                <div className="w-full flex items-center justify-between text-[9px] text-slate-400 mt-2 pl-2">
                  <span>* 每周日统一归档脱敏。算力节点状态：● 绿色健康</span>
                  <span>负载：极优 (0.28s-AI耗时)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Sub page 2: Corporations Cert Approval queue (企业认证审核) */}
      {activeAdminSubTab === 'users' && (
        <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest">企业入库授权及其资质审核</h3>
            <span className="text-[10px] text-[#0052D9] font-semibold bg-[#F0F5FF] px-2 py-1 rounded-md">仅管理员及火炬专员有此权力</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="py-2.5 px-4 font-bold text-slate-550">企业全称/入库实体</th>
                  <th className="py-2.5 px-4 font-bold text-slate-550">社会信用代码</th>
                  <th className="py-2.5 px-4 font-bold text-slate-550">经办人联系电话</th>
                  <th className="py-2.5 px-4 font-bold text-slate-550">提审提交日期</th>
                  <th className="py-2.5 px-4 font-bold text-slate-550">当前认证状态</th>
                  <th className="py-2.5 px-4 font-bold text-slate-550">行政事务操作</th>
                </tr>
              </thead>
              <tbody>
                {corporations.map((corp) => (
                  <tr key={corp.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-800">{corp.name}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{corp.creditCode}</td>
                    <td className="py-3 px-4 font-mono text-slate-550">{corp.phone}</td>
                    <td className="py-3 px-4 text-slate-400">{corp.date}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                        corp.status === '已认证'
                          ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-250'
                          : corp.status === '待审核'
                            ? 'bg-amber-50 text-amber-700 animate-pulse font-bold'
                            : 'bg-slate-100 text-slate-500'
                      }`}>
                        {corp.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex items-center gap-3">
                      {corp.status === '待审核' ? (
                        <>
                          <button
                            onClick={() => handleApprove(corp.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                          >
                            核准通过
                          </button>
                          <button
                            onClick={() => handleDecline(corp.id)}
                            className="border border-slate-200 text-slate-500 hover:bg-slate-100 text-[10px] px-2.5 py-1 rounded-md cursor-pointer ml-1"
                          >
                            驳回资料
                          </button>
                        </>
                      ) : corp.status === '已认证' ? (
                        <button
                          onClick={() => handleDecline(corp.id)}
                          className="text-amber-600 hover:underline hover:text-amber-800 text-[10px]"
                        >
                          收回认证
                        </button>
                      ) : (
                        <button
                          onClick={() => handleApprove(corp.id)}
                          className="text-[#0052D9] hover:underline hover:text-[#0042A9] text-[10px] cursor-pointer"
                        >
                          直接赋予核准
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sub page 3: Historicial searches audit trails (检索日志) */}
      {activeAdminSubTab === 'records' && (
        <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-[#0052D9]" />
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">全平台脱敏查询事件溯源日志</h3>
            </div>
            {historyList.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-xs font-semibold text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清退脱敏日志</span>
              </button>
            )}
          </div>

          {/* Search bar for search history */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="检索当前会话缓存日志中的词条内容..."
              value={searchHistoryFilter}
              onChange={(e) => setSearchHistoryFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-[#E5E7EB] rounded-xl text-xs font-medium placeholder:text-slate-400 focus:outline-hidden focus:border-[#0052D9] focus:ring-1 focus:ring-[#0052D9]/20 text-slate-800"
            />
          </div>

          <div className="space-y-2 max-h-[40vh] overflow-y-auto">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-100 flex items-center justify-between text-xs font-mono font-medium">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-500 text-[10px] flex items-center justify-center font-bold">
                      {idx+1}
                    </span>
                    <span className="text-slate-900 font-bold max-w-md truncate">{item}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold select-none">
                    <span>会话安全哈希: #{(1000 + idx).toString(16).toUpperCase()}</span>
                    <span>状态: OK</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 font-semibold">
                未检索到适配的日志条目
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
