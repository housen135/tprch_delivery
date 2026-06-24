/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * List Detail (榜单详情) Page
 */

import React, { useState } from 'react';
import { ArrowLeft, MapPin, Award, Building2 } from 'lucide-react';

interface ListDetailPageProps {
  onNavigate?: (page: string) => void;
}

const COMPANY_DETAILS = [
  { name: '杭州安普鲁薄膜科技有限公司', addr: '杭州市余杭区', qual: '高新技术企业、创新型中小企业', product: '高性能聚酯薄膜、光学薄膜', industry: '新材料', score: 4.6 },
  { name: '杭州程天科技发展有限公司', addr: '杭州市滨江区', qual: '高新技术企业', product: '智能外骨骼机器人、康复辅具', industry: '智能制造装备', score: 4.8 },
  { name: '浙江豪中豪健康产品有限公司', addr: '温州市龙湾区', qual: '国家知识产权优势企业、院士/博士后工作站', product: '智能按摩器具、健康管理设备', industry: '大健康', score: 4.2 },
  { name: '浙江三时纪新材科技有限公司', addr: '湖州市长兴县', qual: '国家科技型中小企业、浙江省鲲鹏企业', product: '半导体封装基板材料', industry: '集成电路', score: 4.5 },
  { name: '浙江众凌科技有限公司', addr: '杭州市钱塘区', qual: '全球第二、国内第一的FMM供应商', product: '精密注塑模具及零部件', industry: '精密制造', score: 4.3 },
  { name: '杭州晨鹰军泰科技有限公司', addr: '杭州市西湖区', qual: '国家科技进步二等奖 ', product: '军用通信设备、电子对抗系统', industry: '电子信息', score: 4.1 },
  { name: '杭州杭途科技有限公司', addr: '杭州市萧山区', qual: '国家高新技术企业', product: '汽车电子控制单元、车载传感器', industry: '新能源汽车', score: 4.4 },
  { name: '浙江振有电子股份有限公司', addr: '杭州市富阳区', qual: '高新技术企业、国家绿色工厂 ', product: '多层印制电路板（PCB）', industry: '电子信息', score: 4.0 },
  { name: '安佐化学有限公司', addr: '嘉兴市平湖市', qual: '博士后工作站', product: '高性能工业胶粘剂', industry: '新材料', score: 4.2 },
  { name: '杭州得明电子有限公司', addr: '杭州市余杭区', qual: '浙江省科技型企业', product: '功率半导体器件', industry: '集成电路', score: 4.7 },
  { name: '浙江豪声电子科技股份有限公司', addr: '嘉兴市嘉善县', qual: '专精特新小巨人', product: '微型扬声器、声学模组', industry: '电子信息', score: 4.3 },
];

export function ListDetailPage({ onNavigate }: ListDetailPageProps) {
  const [selectedCompany, setSelectedCompany] = useState<typeof COMPANY_DETAILS[0] | null>(null);

  return (
    <div className="w-full max-w-5xl mx-auto px-12 py-6 space-y-6 bg-slate-50/30">
      {/* Header */}
      <div>
        <button onClick={() => window.history.back()}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 cursor-pointer transition-colors mb-2">
          <ArrowLeft className="w-4 h-4" />返回专题榜单
        </button>
        <div className="bg-gradient-to-br from-emerald-600/90 to-teal-800/90 rounded-2xl px-8 py-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
          <h1 className="text-2xl font-black text-white relative z-10">2025年专精特新小巨人（浙江）</h1>
        </div>
      </div>

      {/* Introduction */}
      <div className="px-1 pb-4 border-b-2 border-slate-200">
        <h3 className="text-sm font-bold text-slate-800 mb-2">榜单简介</h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          主办单位为中华人民共和国工业和信息化部，工信部负责对培育工作的宏观指导、统筹协调与监督检查，并直接负责"小巨人"企业的最终认定；各省、自治区、直辖市及计划单列市的中小企业主管部门负责本地区的培育和专精特新中小企业认定，同时承担"小巨人"申报的初审推荐工作。"专精特新"小巨人是国家为了培育一批在细分市场具备专业化、精细化、特色化、新颖化优势的"排头兵"企业而设立的最高级别资质。
        </p>
      </div>

      {/* Company details table */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b bg-slate-50/50">
          <h3 className="text-base font-black text-slate-800">上榜企业</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">共 {COMPANY_DETAILS.length} 家企业</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-bold">
                <th className="py-3 px-4 text-left">企业名称</th>
                <th className="py-3 px-4 text-left">地址</th>
                <th className="py-3 px-4 text-left">资质/荣誉</th>
                <th className="py-3 px-4 text-left">主营产品</th>
                <th className="py-3 px-4 text-left">行业领域</th>
                <th className="py-3 px-4 text-center">火炬AI评分</th>
              </tr>
            </thead>
            <tbody>
              {COMPANY_DETAILS.map((c, i) => (
                <tr key={i} className={`border-b border-slate-100 hover:bg-blue-50/30 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}>
                  <td className="py-3 px-4 font-bold text-slate-800">
                    <button onClick={() => onNavigate?.('enterprise')} className="hover:text-blue-600 hover:underline cursor-pointer transition-colors text-left">{c.name}</button>
                  </td>
                  <td className="py-3 px-4 text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />{c.addr}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-0.5">
                      {c.qual.split('、').map((q, qi) => (
                        <span key={qi} className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-semibold w-fit">
                          <Award className="w-3 h-3 shrink-0" />{q.trim()}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{c.product}</td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] w-fit">
                      <Building2 className="w-3 h-3" />{c.industry}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="px-2.5 py-1 bg-red-50 text-red-800 rounded text-[10px] font-bold">火炬AI评分 {c.score}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
