/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Industry Chain Map (产业链图谱) Page
 */

import React, { useState } from 'react';
import { MapPin, Award } from 'lucide-react';

const MAJOR_INDUSTRIES = [
  '新一代信息技术', '高端装备制造', '新材料', '生物', '新能源汽车',
  '新能源', '节能环保', '航空航天', '海洋装备',
];

const SUB_INDUSTRIES = [
  { name: '智能制造装备产业', enterprises: '31837家', nodes: '82个' },
  { name: '航空装备产业', enterprises: '9256家', nodes: '59个' },
  { name: '卫星及应用产业', enterprises: '10562家', nodes: '48个' },
  { name: '轨道交通装备产业', enterprises: '28192家', nodes: '71个' },
  { name: '海洋工程装备产业', enterprises: '9422家', nodes: '142个' },
];

const COMPANIES = [
  { name: '杭州申昊科技股份有限公司', addr: '杭州市余杭区', desc: '智能巡检机器人与工业自动化解决方案提供商，产品涵盖配电房轮式巡检机器人、开关室操作机器人，入选省级高端装备供给清单。', qual: '专精特新小巨人', tech: '3D视觉导航、智能避障、远程操控', score: 4.8 },
  { name: '蓝芯科技（杭州）有限公司', addr: '杭州市余杭区', desc: '全球首款纯视觉人形机器人VersaBot研发企业，集成3D视觉导航、避障、抓取等多项高精尖视觉技术。', qual: '国家高新技术企业', tech: '纯视觉人形机器人、3D视觉抓取', score: 4.5 },
  { name: '浙江日发精机股份有限公司', addr: '杭州市萧山区', desc: '国内高端数控机床龙头企业之一，产品包括立式加工中心、龙门加工中心等，广泛应用于航空航天、汽车制造等领域。', qual: '上市公司', tech: '五轴联动加工中心、精密磨床', score: 4.6 },
  { name: '杭州集智机电股份有限公司', addr: '杭州市余杭区', desc: '国内首家主营全自动平衡机产品的A股上市企业，产品广泛应用于电机、汽车、高铁、航空航天等领域。', qual: '专精特新小巨人', tech: '全自动平衡机、振动检测', score: 4.3 },
  { name: '杭州微光电子股份有限公司', addr: '杭州市余杭区', desc: '工信部制造业单项冠军示范企业，专业从事电机、风机、微特电机、驱动与控制器、机器人与自动化装备的研发生产。', qual: '制造业单项冠军', tech: '微特电机、伺服驱动、自动化装备', score: 4.4 },
  { name: '浙江华瑞航空制造有限公司', addr: '杭州市钱塘区', desc: '专注于航空复合材料结构件的研发与制造，为国产大飞机C919及ARJ21提供关键零部件配套。', qual: '国家高新技术企业', tech: '碳纤维复合材料、航空结构件', score: 4.1 },
];

export function IndustryChainPage() {
  const [selectedMajor, setSelectedMajor] = useState<string>('高端装备制造');
  const [selectedSub, setSelectedSub] = useState<string>('智能制造装备产业');

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6 bg-slate-50/30">
      <h1 className="text-2xl font-black text-slate-900 tracking-tight">产业链图谱</h1>

      {/* Row 1: Major industries */}
      <div className="bg-white border border-[#E5E7EB] shadow-xs">
        <div className="grid grid-cols-3 md:grid-cols-9">
          {MAJOR_INDUSTRIES.map(item => (
            <button key={item} onClick={() => { setSelectedMajor(item); setSelectedSub(''); }}
              className={`py-4 px-2 text-xs font-semibold text-center cursor-pointer transition-all border-r border-b border-gray-100 !rounded-none ${
                selectedMajor === item ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Row 2: Sub-industries (if 高端装备制造 selected) */}
      {selectedMajor === '高端装备制造' && (
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">高端装备制造产业 · 二级产业</h3>
          <div className="flex flex-wrap gap-3">
            {SUB_INDUSTRIES.map(item => (
              <button key={item.name} onClick={() => setSelectedSub(item.name)}
                className={`px-6 py-4 text-center cursor-pointer transition-all border !rounded-none ${
                  selectedSub === item.name ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600'
                }`}>
                <p className="text-sm font-bold">{item.name}</p>
                <p className={`mt-1.5 space-y-1 text-xs ${selectedSub === item.name ? 'text-white/70' : 'text-slate-600'}`}>
                  <span className="block flex justify-between">企业<span className="text-xs font-bold ml-4">{item.enterprises}</span></span>
                  <span className="block flex justify-between">节点<span className="text-xs font-bold ml-4">{item.nodes}</span></span>
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content: Chain diagram + Company list */}
      {selectedSub === '智能制造装备产业' && (
        <div className="flex gap-6">
          {/* Left: Industry Chain Diagram */}
          <div className="w-[45%] space-y-4">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">智能制造装备产业链图谱</h3>
              <div className="space-y-4">
                {[
                  { title: '上游 · 核心部件与材料', color: 'border-l-2 border-purple-500', items: [
                    { label: '核心传动部件', subs: ['减速器', '丝杠导轨', '轴承'] },
                    { label: '感知/控制系统', subs: ['传感器', '伺服驱动', '控制器'] },
                    { label: '执行/交互组件', subs: ['电机', '液压件', '末端执行器'] },
                  ]},
                  { title: '中游 · 整机与系统集成', color: 'border-l-2 border-blue-500', items: [
                    { label: '数控机床', subs: ['加工中心', '精密磨床'] },
                    { label: '工业机器人', subs: ['六轴机器人', 'SCARA', '协作机器人'] },
                    { label: '3D打印设备', subs: ['SLM成型', 'SLA成型', 'FDM成型'] },
                    { label: '智能传感与控制装备', subs: ['PLC', 'DCS', '工业视觉'] },
                    { label: '智能仓储/物流装备', subs: ['AGV', '自动立体仓库'] },
                    { label: '智能检测/装配装备', subs: ['AOI检测', '三坐标测量'] },
                    { label: '智能专用设备', subs: ['光伏设备', '锂电设备', '半导体设备'] },
                  ]},
                  { title: '下游 · 应用领域', color: 'border-l-2 border-emerald-500', items: [
                    { label: '汽车制造', subs: ['整车产线', '零部件产线'] },
                    { label: '电子制造', subs: ['消费电子', '半导体封装'] },
                    { label: '航天航空', subs: ['精密加工', '航空装配'] },
                    { label: '生物医药', subs: ['医疗器械', '制药装备'] },
                    { label: '钢铁/化工', subs: ['流程自动化'] },
                    { label: '能源/工程机械', subs: ['重工装备制造'] },
                    { label: '物流/仓储', subs: ['自动分拣', '智能搬运'] },
                  ]},
                ].map(section => (
                  <div key={section.title} className={`${section.color} pl-3`}>
                    <p className="text-xs font-bold text-gray-800 mb-2">{section.title}</p>
                    <div className="space-y-2">
                      {section.items.map(item => (
                        <div key={item.label}>
                          <div className="bg-gray-100 rounded px-2.5 py-1.5 text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-blue-100 hover:text-blue-700 transition-colors">
                            {item.label}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1 ml-2">
                            {item.subs.map(sub => (
                              <span key={sub} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[9px] text-gray-500 cursor-pointer hover:border-blue-400 hover:text-blue-600 transition-colors">
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Company List */}
          <div className="flex-1 space-y-4">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                相关企业列表 <span className="text-gray-400 font-normal">({COMPANIES.length}家)</span>
              </h3>
              <div className="space-y-3">
                {COMPANIES.map((c, i) => (
                  <div key={i} className={`rounded-xl p-4 hover:shadow-sm transition-all ${i % 2 === 0 ? 'bg-white border border-gray-200' : 'bg-blue-50/30 border border-blue-100'} hover:border-blue-300`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{c.name}</h4>
                        <span className="flex items-center gap-1 text-[10px] text-gray-400 mt-0.5">
                          <MapPin className="w-3 h-3" />{c.addr}
                        </span>
                      </div>
                      <div className="shrink-0 ml-4">
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded text-[10px] font-bold">
                          火炬AI评分 {c.score}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed mb-2">{c.desc}</p>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-semibold">
                        <Award className="w-3 h-3" />{c.qual}
                      </span>
                      <span className="text-gray-400">|</span>
                      <span className="text-gray-700 font-medium">{c.tech}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
