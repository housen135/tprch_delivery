/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Filter, 
  Bookmark, 
  Dna,
  HeartPulse
} from 'lucide-react';
import { INSTITUTION_DATABASE } from '../types';

export function InstitutionPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>('不限');
  const [selectedType, setSelectedType] = useState<string>('不限');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const regions = ['不限', '湖北省', '江西省', '上海市'];
  const types = ['不限', '工程研究中心', '重点实验室'];

  const filteredInstitutions = INSTITUTION_DATABASE.filter((inst) => {
    const matchRegion = selectedRegion === '不限' || inst.address.includes(selectedRegion);
    const matchType = selectedType === '不限' || inst.name.includes(selectedType);
    return matchRegion && matchType;
  });

  const handleApply = (name: string) => {
    setSuccessToast(`已为 杭州启明医疗 置送专科科研配对信笺至: ${name} 先期对接！`);
    setTimeout(() => {
      setSuccessToast(null);
    }, 3000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 bg-slate-50/30 relative">
      
      {/* Toast message alert wrapper */}
      {successToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#F0F5FF] border border-[#D6E4FF] px-6 py-3.5 rounded-xl shadow-md text-[#0052D9] text-xs font-bold leading-relaxed max-w-md text-center">
          {successToast}
        </div>
      )}

      {/* Visual Header Banner */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-xl font-black text-slate-900">
              国家及省级科研创新机构推介
            </h2>
            <p className="text-xs text-slate-400">
              创新合作主体：<strong className="text-[#0052D9] underline">杭州启明医疗器械股份有限公司</strong>
            </p>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-semibold bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>支持多学科心血管流固工程载体对接</span>
        </div>
      </div>

      {/* Filter panel */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Filter className="w-4.5 h-4.5 text-[#0052D9]" />
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">机构筛选过滤</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Region selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600">请选择地区</label>
            <div className="flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all ${
                    selectedRegion === reg
                      ? 'bg-[#0052D9] border-[#0052D9] text-white shadow-xs'
                      : 'bg-[#F0F5FF]/40 border-[#E5E7EB] text-slate-600 hover:border-[#0052D9] hover:text-[#0052D9]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Type selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600">请选择机构类型</label>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all ${
                    selectedType === type
                      ? 'bg-[#0052D9] border-[#0052D9] text-white shadow-xs'
                      : 'bg-[#F0F5FF]/40 border-[#E5E7EB] text-slate-600 hover:border-[#0052D9] hover:text-[#0052D9]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Institution List cards */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold bg-slate-50 p-2 rounded-lg justify-between">
          <div className="flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-[#0052D9]" />
            <span>适配推荐机构列表：为您筛选出 <strong className="text-[#0052D9]">{filteredInstitutions.length}</strong> 家合作研究室：</span>
          </div>
          <span className="text-[10px] text-slate-400">数据源: 浙江火炬联合创新战略发展池</span>
        </div>

        {/* Render Cards */}
        {filteredInstitutions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredInstitutions.map((inst, index) => (
              <div
                key={index}
                className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs hover:shadow-sm transition-all p-5.5 space-y-4 flex flex-col justify-between hover:border-[#0052D9] duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-[#0052D9] bg-[#F0F5FF] px-1.5 py-0.5 rounded-sm font-bold font-mono">
                      {inst.name.includes('工程') ? '国家/省级工程中心' : '重点科学实验室'}
                    </span>
                    <HeartPulse className="w-4.5 h-4.5 text-red-500/85 shrink-0" />
                  </div>
                  
                  <h4 className="text-sm font-black text-slate-900 hover:text-[#0052D9] transition-colors cursor-pointer leading-snug">
                    {inst.name}
                  </h4>
                  
                  <div className="flex items-start gap-1 text-xs text-slate-400 leading-normal font-semibold font-mono">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2 select-all">{inst.address}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 space-y-3">
                  <p className="text-xs text-slate-550 leading-relaxed font-semibold">
                    {inst.description}
                  </p>
                  
                  <button
                    onClick={() => handleApply(inst.name)}
                    className="w-full py-2 bg-[#F0F5FF] hover:bg-[#0052D9] hover:text-white border border-[#D6E4FF] text-[#0052D9] text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>投递实验室成果</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center text-xs font-semibold text-slate-450 space-y-2">
            <p className="text-slate-800">未检索到匹配的学术机构载体</p>
            <p className="text-slate-400 text-[11px]">可放宽左侧“地区”或“机构类型”筛选条件重试</p>
          </div>
        )}
      </div>

    </div>
  );
}
