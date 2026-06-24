/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BarChart3,
  Clock,
} from 'lucide-react';
import { INITIAL_HISTORY } from '../types';

interface AdminPageProps {
  currentPage: string;
  historyList: string[];
  onClearHistory: () => void;
}

export function AdminPage({ historyList, onClearHistory }: AdminPageProps) {
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<'kpi' | 'records'>('kpi');
  const [searchHistoryFilter, setSearchHistoryFilter] = useState('');
  const [logSubTab, setLogSubTab] = useState<'ops' | 'user' | 'ai' | 'error'>('ops');

  const filteredHistory = historyList.filter(item =>
    item.toLowerCase().includes(searchHistoryFilter.toLowerCase())
  );

  const ADMIN_TABS = [
    { id: 'kpi' as const, label: '数据统计', icon: BarChart3 },
    { id: 'records' as const, label: '检索日志', icon: Clock },
  ];

  const LOG_TABS = [
    { id: 'ops' as const, label: '操作日志' },
    { id: 'user' as const, label: '用户行为日志' },
    { id: 'ai' as const, label: 'AI调用日志' },
    { id: 'error' as const, label: '异常/错误日志' },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6 bg-slate-50/30">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">后台管理</h1>
      </div>

      {/* Outer tab card */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        {/* Outer tab bar */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          {ADMIN_TABS.map(tab => {
            const Icon = tab.icon;
            const isSel = activeAdminSubTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveAdminSubTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold transition-all cursor-pointer border-b-2 -mb-px ${
                  isSel ? 'border-[#0052D9] text-[#0052D9] bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}>
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {/* Sub page 1: KPI */}
          {activeAdminSubTab === 'kpi' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { val: '1,286', label: '用户数量', cap: '+128 本月新增' },
                  { val: '4,024', label: '认证企业数', cap: '+35 家本月新增' },
                  { val: '286,812', label: '检索次数', cap: '+18.4% 环比增长' },
                  { val: '↑ 23.5%', label: '30天流量趋势', cap: '较上月显著上升' },
                ].map((kpi, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs space-y-2">
                    <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{kpi.label}</span>
                    <p className="text-xl font-black text-slate-900">{kpi.val}</p>
                    <span className="text-[10px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-xs font-semibold">{kpi.cap}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2.5 flex items-center justify-between">
                    <span>1. 全平台AI匹配检索要素构成</span>
                    <span className="text-[10px] text-slate-400">近一个月</span>
                  </h3>
                  <div className="space-y-3 pt-2">
                    {[
                      { label: '找企业', val: '42%', width: 'w-[42%]', color: 'bg-[#0052D9]', count: '120,461' },
                      { label: '找技术', val: '23%', width: 'w-[23%]', color: 'bg-indigo-600', count: '65,966' },
                      { label: '找人才', val: '15%', width: 'w-[15%]', color: 'bg-cyan-600', count: '43,021' },
                      { label: '项目分析', val: '12%', width: 'w-[12%]', color: 'bg-emerald-600', count: '34,417' },
                      { label: '企业深度分析', val: '5%', width: 'w-[5%]', color: 'bg-amber-650', count: '14,340' },
                      { label: '找机构', val: '3%', width: 'w-[3%]', color: 'bg-rose-600', count: '8,607' },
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

                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-50 pb-2.5 flex items-center justify-between">
                    <span>2. 热门技术需求词云</span>
                    <span className="text-[10px] text-[#0052D9] font-bold bg-[#F0F5FF] px-1.5 py-0.5 rounded-sm">近30天</span>
                  </h3>
                  <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-3 py-6 px-2 min-h-[200px]">
                    {[
                      { text: 'SiC功率模块', size: 'text-xl', weight: 'font-black', color: 'text-[#0052D9]' },
                      { text: '氮化铝陶瓷', size: 'text-lg', weight: 'font-bold', color: 'text-indigo-600' },
                      { text: 'AMB覆铜板', size: 'text-base', weight: 'font-bold', color: 'text-slate-700' },
                      { text: '高分子瓣叶', size: 'text-xl', weight: 'font-black', color: 'text-emerald-600' },
                      { text: '经导管瓣膜', size: 'text-2xl', weight: 'font-black', color: 'text-[#0052D9]' },
                      { text: '真空热压烧结', size: 'text-sm', weight: 'font-semibold', color: 'text-amber-600' },
                      { text: 'AlN粉体', size: 'text-base', weight: 'font-bold', color: 'text-rose-600' },
                      { text: '3D打印支架', size: 'text-sm', weight: 'font-medium', color: 'text-slate-500' },
                      { text: '镍钛合金', size: 'text-lg', weight: 'font-bold', color: 'text-violet-600' },
                      { text: '局部放电检测', size: 'text-sm', weight: 'font-semibold', color: 'text-slate-500' },
                      { text: '车规级认证', size: 'text-base', weight: 'font-bold', color: 'text-orange-600' },
                      { text: 'Si₃N₄基板', size: 'text-lg', weight: 'font-bold', color: 'text-blue-600' },
                      { text: '封装技术', size: 'text-base', weight: 'font-semibold', color: 'text-slate-600' },
                      { text: '输送系统', size: 'text-sm', weight: 'font-medium', color: 'text-slate-500' },
                      { text: 'DBC陶瓷基板', size: 'text-lg', weight: 'font-bold', color: 'text-cyan-600' },
                    ].map((word, i) => (
                      <span key={i}
                        className={`${word.size} ${word.weight} ${word.color} hover:scale-110 transition-transform cursor-default leading-tight`}
                        style={{ transform: `rotate(${(i % 3 - 1) * 2}deg)` }}
                      >{word.text}</span>
                    ))}
                  </div>
                  <div className="text-[9px] text-slate-400 text-center border-t border-slate-50 pt-2">
                    基于近180天平台检索关键词频次生成 &nbsp;|&nbsp; 数据每月更新
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sub page 2: System Logs */}
          {activeAdminSubTab === 'records' && (
            <div>
              {/* Inner tab bar */}
              <div className="flex gap-2 flex-wrap mb-4">
                {LOG_TABS.map(tab => (
                  <button key={tab.id} onClick={() => setLogSubTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${logSubTab === tab.id ? 'bg-[#0052D9] text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0052D9]'}`}>{tab.label}</button>
                ))}
              </div>

              {logSubTab === 'ops' && (
                <table className="w-full text-left border-collapse text-xs border border-slate-200">
                  <thead><tr className="border-b border-slate-100 bg-slate-50/50"><th className="py-2 px-3 font-bold text-slate-500">管理员ID</th><th className="py-2 px-3 font-bold text-slate-500">操作时间</th><th className="py-2 px-3 font-bold text-slate-500">IP</th><th className="py-2 px-3 font-bold text-slate-500">操作动作</th></tr></thead>
                  <tbody>
                    {[
                      ['admin@torch_ai', '2026-06-05 10:15:22', '192.168.1.100', '核准通过了"杭州五渡科技有限公司"企业认证申请'],
                      ['auditor_zhang', '2026-06-04 16:48:05', '10.0.0.55', '驳回了"杭州极兔科技有限公司"资料'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-2 px-3 font-mono text-slate-700">{row[0]}</td><td className="py-2 px-3 text-slate-500 font-mono">{row[1]}</td><td className="py-2 px-3 text-slate-400 font-mono">{row[2]}</td><td className="py-2 px-3 text-slate-600">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {logSubTab === 'user' && (
                <table className="w-full text-left border-collapse text-xs border border-slate-200">
                  <thead><tr className="border-b border-slate-100 bg-slate-50/50"><th className="py-2 px-3 font-bold text-slate-500">用户ID</th><th className="py-2 px-3 font-bold text-slate-500">行为类型</th><th className="py-2 px-3 font-bold text-slate-500">搜索词</th><th className="py-2 px-3 font-bold text-slate-500">命中结果数</th><th className="py-2 px-3 font-bold text-slate-500">时间戳</th></tr></thead>
                  <tbody>
                    {[
                      ['user_0821', '找人才', '高分子瓣叶材料', '12', '2026-06-05 15:30:01'],
                      ['user_0821', '找技术', '原创新型抗钙化耐久性介入主动脉瓣膜研发', '1', '2026-06-05 15:30:45'],
                      ['user_5512', '上传文件', '杭州启明医疗器械股份有限公司', '1', '2026-06-05 13:15:33'],
                      ['user_5512', '项目分析', 'xxxxxxx', '5', '2026-06-05 11:08:20'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-2 px-3 font-mono text-slate-700">{row[0]}</td>
                        <td className="py-2 px-3"><span className="px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-blue-50 text-blue-600">{row[1]}</span></td>
                        <td className="py-2 px-3 text-slate-600 max-w-xs truncate">{row[2]}</td>
                        <td className="py-2 px-3 text-slate-500 text-center">{row[3]}</td>
                        <td className="py-2 px-3 text-slate-400 font-mono">{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {logSubTab === 'ai' && (
                <table className="w-full text-left border-collapse text-xs border border-slate-200">
                  <thead><tr className="border-b border-slate-100 bg-slate-50/50"><th className="py-2 px-3 font-bold text-slate-500">调用接口</th><th className="py-2 px-3 font-bold text-slate-500">输入内容</th><th className="py-2 px-3 font-bold text-slate-500">输出结果摘要</th><th className="py-2 px-3 font-bold text-slate-500">响应耗时</th><th className="py-2 px-3 font-bold text-slate-500">状态</th></tr></thead>
                  <tbody>
                    {[
                      ['技术匹配', '高分子瓣叶材料抗钙化', '匹配3项相关技术成果', '1.2s', '成功'],
                      ['政策推荐', '浙江省尖兵领雁项目', '匹配2项政策', '0.8s', '成功'],
                      ['人才推荐', '高分子材料博士 植介入器械', '匹配3位专家', '1.5s', '成功'],
                      ['企业深度分析', '浙江德汇电子陶瓷有限公司', '生成5模块深度报告', '8.4s', '成功'],
                      ['技术匹配', '氮化铝陶瓷覆铜板工艺', '匹配4项成果', '0.9s', '成功'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-2 px-3 font-medium text-slate-700">{row[0]}</td>
                        <td className="py-2 px-3 text-slate-500 max-w-[200px] truncate">{row[1]}</td>
                        <td className="py-2 px-3 text-slate-600">{row[2]}</td>
                        <td className="py-2 px-3 text-slate-400 font-mono">{row[3]}</td>
                        <td className="py-2 px-3"><span className="px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-emerald-50 text-emerald-600">{row[4]}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {logSubTab === 'error' && (
                <table className="w-full text-left border-collapse text-xs border border-slate-200">
                  <thead><tr className="border-b border-slate-100 bg-slate-50/50"><th className="py-2 px-3 font-bold text-slate-500">报错时间</th><th className="py-2 px-3 font-bold text-slate-500">错误码</th><th className="py-2 px-3 font-bold text-slate-500">堆栈信息</th><th className="py-2 px-3 font-bold text-slate-500">触发动作</th></tr></thead>
                  <tbody>
                    {[
                      ['2026-06-05 14:20:03', 'E1001', 'ConnectionTimeout at DataSource.getConnection()', 'POST /api/enterprise/search'],
                      ['2026-06-05 09:15:44', 'E2005', 'NullPointerException at ReportBuilder.generate()', 'POST /api/analysis/report'],
                      ['2026-06-04 18:02:11', 'E3012', 'RateLimitExceeded at APIGateway.forward()', 'GET /api/tech/match'],
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-2 px-3 text-slate-500 font-mono">{row[0]}</td>
                        <td className="py-2 px-3"><span className="px-1.5 py-0.5 rounded-sm text-[10px] font-mono font-bold bg-red-50 text-red-600">{row[1]}</span></td>
                        <td className="py-2 px-3 text-slate-500 font-mono text-[11px] max-w-[260px] truncate">{row[2]}</td>
                        <td className="py-2 px-3 text-slate-600">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
