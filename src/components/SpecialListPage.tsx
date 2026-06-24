/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Special List (专题榜单) Page
 */

import { ChevronRight, Trophy } from 'lucide-react';

interface SpecialListPageProps {
  onNavigate?: (page: string) => void;
}

const LISTS = [
  {
    title: '2025中国民营企业500强',
    bg: 'from-blue-600/90 to-blue-800/90',
    shadow: 'shadow-blue-200',
    companies: ['京东集团', '阿里巴巴（中国）有限公司', '恒力集团有限公司'],
  },
  {
    title: '2025中国制造业500强',
    bg: 'from-purple-600/90 to-purple-800/90',
    shadow: 'shadow-purple-200',
    companies: ['中国石油化工集团', '中国宝武钢铁集团', '恒力集团'],
  },
  {
    title: '2025浙江专精特新小巨人',
    bg: 'from-emerald-600/90 to-teal-800/90',
    shadow: 'shadow-emerald-200',
    companies: ['杭州安普鲁薄膜科技有限公司', '浙江豪中豪健康产品有限公司', '芯越微电子材料（嘉兴）有限公司'],
  },
  {
    title: '2025江苏专精特新小巨人',
    bg: 'from-cyan-600/90 to-blue-800/90',
    shadow: 'shadow-cyan-200',
    companies: ['盖茨优霓塔传动系统（苏州）有限公司', '苏州禾昌聚合材料股份有限公司', '泰兴联创绝缘材料有限公司'],
  },
  {
    title: '领航者·2025低空经济TOP100',
    bg: 'from-sky-600/90 to-indigo-800/90',
    shadow: 'shadow-sky-200',
    companies: ['零重力飞机工业(合肥)有限公司', '龙兴(杭州)航空电子有限公司', '天翎科航空科技(上海)有限公司'],
  },
  {
    title: '2025中国汽车零部件百强榜',
    bg: 'from-orange-600/90 to-red-800/90',
    shadow: 'shadow-orange-200',
    companies: ['宁德时代', '潍柴集团', '华域汽车'],
  },
  {
    title: '2025集成电路创新百强',
    bg: 'from-indigo-600/90 to-violet-800/90',
    shadow: 'shadow-indigo-200',
    companies: ['海光信息', '中芯国际', '北方华创'],
  },
  {
    title: '第三届粤港澳大湾区新材料创新企业50强',
    bg: 'from-teal-600/90 to-emerald-800/90',
    shadow: 'shadow-teal-200',
    companies: ['金发科技股份有限公司', '深圳新宙邦科技股份有限公司', '广州天赐高新材料股份有限公司'],
  },
  {
    title: '毕马威中国长三角新材料新质领袖榜单',
    bg: 'from-rose-600/90 to-pink-800/90',
    shadow: 'shadow-rose-200',
    companies: ['江苏恒神股份有限公司', '浙江华正新材料股份有限公司', '上海凯赛生物技术股份有限公司'],
  },
];

export function SpecialListPage({ onNavigate }: SpecialListPageProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-12 py-6 space-y-6 bg-slate-50/30">
      <div className="flex items-center gap-3">
        <Trophy className="w-6 h-6 text-amber-500" />
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">专题榜单</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {LISTS.map((list, i) => (
          <div key={i} className={`rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg ${list.shadow} min-h-[380px] flex flex-col`}>
            {/* Gradient header */}
            <div className={`bg-gradient-to-br ${list.bg} px-6 py-8 relative overflow-hidden backdrop-blur-sm`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
              <div className="absolute top-4 right-8 w-8 h-8 bg-white/5 rounded-full" />
              <h3 className="text-base font-bold text-white leading-snug relative z-10 mt-2">{list.title}</h3>
            </div>
            {/* Content */}
            <div className="bg-white/80 backdrop-blur-sm px-6 py-5 flex flex-col flex-1 border-x border-b border-white/50">
              <div className="space-y-2.5 flex-1">
                {list.companies.map((company, j) => (
                  <div key={j} className="flex items-center gap-2.5 px-3 py-2.5 bg-white/80 rounded-lg text-xs shadow-sm border border-gray-100">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0">{j + 1}</span>
                    <span className="text-slate-700 font-medium truncate">{company}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onNavigate?.('list_detail')}
                className="w-full flex items-center justify-center gap-1 py-2.5 mt-3 border border-slate-200 rounded-lg text-xs text-slate-500 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 cursor-pointer transition-colors">
                查看更多 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
