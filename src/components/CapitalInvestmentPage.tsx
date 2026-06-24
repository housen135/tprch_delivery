/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Capital Investment (资本招商) Page
 */

import React, { useState } from 'react';
import { Search, MapPin, Calendar, TrendingUp, Building2, ChevronRight } from 'lucide-react';

interface InvestmentInstitution {
  name: string;
  fundScale: string;
  amount: string;
  totalInvestments: string;
  relatedCompanies: string[];
  investments: { name: string; desc: string }[];
  region: string;
  established: string;
  type: string;
}

const INSTITUTIONS: InvestmentInstitution[] = [
  {
    name: '深圳市创新投资集团有限公司',
    fundScale: '100亿以上',
    amount: '3,059.74亿元',
    totalInvestments: '2,129次',
    relatedCompanies: ['无锡红土创业投资有限公司', '南通红土伟达创业投资有限公司', '浙江红土创业投资有限公司'],
    investments: [
      { name: '芯耀辉科技有限公司', desc: '集成电路设计，深创投直投' },
      { name: '上海快仓自动化科技有限公司', desc: '智能仓储机器人，无锡红土等参与' },
      { name: '北京踏歌智行科技有限公司', desc: '矿区无人驾驶，深创投直投' },
      { name: '深圳未知君生物科技有限公司', desc: '微生物组创新药，深创投直投' },
      { name: '武汉库柏特科技有限公司', desc: '机器人操作系统，深创投直投' },
    ],
    region: '广东省',
    established: '1999-08-25',
    type: '本土',
  },
  {
    name: '腾讯投资',
    fundScale: '近亿人民币',
    amount: '14,361.99亿元',
    totalInvestments: '1,691次',
    relatedCompanies: ['南京领行股权投资管理有限公司', '林芝腾讯投资管理有限公司', '苏州腾讯产业投资有限公司'],
    investments: [
      { name: '北京智谱华章科技有限公司', desc: '智谱AI，腾讯多轮参投' },
      { name: '上海稀宇科技有限公司', desc: 'MiniMax，腾讯参投' },
      { name: '星环信息科技（上海）股份有限公司', desc: '企业级大数据平台，腾讯投资时尚未IPO' },
      { name: '北京云迹科技股份有限公司', desc: '商用服务机器人，林芝腾讯参与投资' },
      { name: '上海燧原科技股份有限公司', desc: 'AI芯片，腾讯产业基金参与多轮' },
    ],
    region: '深圳',
    established: '2008-01-01',
    type: '—',
  },
];

const INVESTMENT_STATS = [
  { name: '深创投', count: '1963家' },
  { name: '中国农发重点建设', count: '1624家' },
  { name: 'IDG资本', count: '1314家' },
  { name: '腾讯投资', count: '1130家' },
  { name: '红杉中国', count: '1115家' },
  { name: '真格基金', count: '1067家' },
  { name: '国家开发银行', count: '1063家' },
  { name: '紫金科创', count: '1051家' },
  { name: '南京创新投资集团', count: '989家' },
  { name: '毅达资本', count: '985家' },
  { name: '同创伟业', count: '907家' },
  { name: '中信证券', count: '871家' },
  { name: '中金资本', count: '869家' },
  { name: '东方富海', count: '803家' },
  { name: '顺为资本', count: '775家' },
  { name: '红杉资本中国', count: '754家' },
  { name: '君联资本', count: '748家' },
  { name: '英诺天使基金', count: '700家' },
  { name: '达晨财智', count: '699家' },
  { name: '松禾资本', count: '697家' },
  { name: '梅花创投', count: '671家' },
  { name: '元禾控股', count: '653家' },
  { name: '中科创星', count: '652家' },
  { name: '险峰K2VC', count: '638家' },
  { name: '创新工场', count: '634家' },
  { name: '华泰证券', count: '622家' },
  { name: '经纬中国', count: '614家' },
  { name: '启明创投', count: '607家' },
  { name: '海通开元', count: '601家' },
  { name: '经纬创投', count: '593家' },
  { name: '财通基金', count: '586家' },
  { name: '小米科技', count: '582家' },
  { name: '鼎晖投资', count: '577家' },
  { name: '高瓴创投', count: '565家' },
  { name: '启迪之星', count: '560家' },
  { name: '普华资本', count: '555家' },
  { name: '阿里巴巴', count: '551家' },
  { name: '金浦投资', count: '535家' },
  { name: '浦锋投资', count: '525家' },
];

export function CapitalInvestmentPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStats = INVESTMENT_STATS.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-6 bg-slate-50/30">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">投资机构</h1>
        <p className="text-sm text-slate-500 mt-1">资本招商 · 投资机构数据库</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="请输入机构名称"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-[#E5E7EB] rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all font-medium"
        />
      </div>

      {/* Stats summary */}
      <h3 className="text-sm font-bold text-slate-800">知名机构</h3>
      <div className="py-3">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {filteredStats.map((item, i) => (
            <span key={i} className="text-xs text-slate-600 font-medium">
              <strong className="text-slate-800">{item.name}</strong>
              <span className="text-slate-400 ml-1">{item.count}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Institution cards */}
      <div>
        {INSTITUTIONS.map((inst, idx) => (
          <div key={idx} className="bg-white border border-[#E5E7EB] border-b-0 last:border-b overflow-hidden hover:shadow-lg hover:border-[#0052D9]/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F0F5FF] flex items-center justify-center font-black text-sm text-[#0052D9]">
                  {inst.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-800 tracking-tight">{inst.name}</h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    管理基金目标规模：{inst.fundScale}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              {/* Investment stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">投资金额</p>
                  <p className="text-lg font-black text-emerald-600">{inst.amount}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">总投资次数</p>
                  <p className="text-lg font-black text-[#0052D9]">{inst.totalInvestments}</p>
                </div>
              </div>

              {/* Related companies */}
              <div className="mb-4">
                <p className="text-xs font-bold text-slate-700 mb-2">相关企业</p>
                <div className="flex flex-wrap gap-2">
                  {inst.relatedCompanies.map((company, i) => (
                    <span key={i} className="px-3 py-1.5 bg-[#F0F5FF] border border-[#D6E4FF] text-[#0052D9] text-[11px] font-semibold rounded-lg">
                      {company}
                    </span>
                  ))}
                </div>
              </div>

              {/* Investments */}
              <div className="mb-4">
                <p className="text-xs font-bold text-slate-700 mb-2">投资企业</p>
                <div className="space-y-1.5">
                  {inst.investments.map((inv, i) => (
                    <div key={i} className="flex items-start gap-2 px-3 py-2 bg-slate-50 rounded-lg text-xs">
                      <span className="font-bold text-slate-700 shrink-0">{inv.name}</span>
                      <span className="text-slate-400">—</span>
                      <span className="text-slate-500">{inv.desc}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-2 text-[10px] text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
                  查看更多 →
                </button>
              </div>

              {/* Meta info */}
              <div className="flex items-center gap-5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  所属地区：{inst.region}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  成立日期：{inst.established}
                </span>
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  投资类型：{inst.type}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination hint */}
      <div className="text-center text-xs text-slate-400 py-4">
        共 {INSTITUTIONS.length} 家投资机构 &nbsp;|&nbsp; 数据持续更新中
      </div>
    </div>
  );
}
