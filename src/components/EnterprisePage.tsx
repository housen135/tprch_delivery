/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  MapPin,
  Globe,
  Phone,
  Mail,
  Calendar,
  Coins,
  ExternalLink,
  Award,
  Cpu,
  Lock,
  Compass,
  FileSignature,
  ScrollText,
  Tags,
  Code2
} from 'lucide-react';
import { 
  DEFAULT_ENTERPRISE, 
  SHAREHOLDERS_DATABASE, 
  HONORS_DATABASE, 
  PRODUCTS_DATABASE, 
  BIDS_DATABASE, 
  PATENTS_DATABASE, 
  TRADEMARKS_DATABASE, 
  SOFTWARE_COPYRIGHTS, 
  INNOVATION_PLATFORMS,
  PageID,
  PlatformCategory
} from '../types';

interface EnterprisePageProps {
  onNavigateToCategory: (category: PlatformCategory) => void;
}

const TECH_PROFILE_TAGS = [
  '功能化生物基质材料',
  '可植入材料',
  '高分子瓣叶材料',
  '促内皮化生物材料',
  '胶原蛋白纳米纤维填充',
  '复合交联生物瓣膜材料',
  '抗折痕的脱水交联生物材料',
  '生物组织预制品',
  '覆膜',
  '心包干膜',
  '紫外交联',
];

export function EnterprisePage({ onNavigateToCategory }: EnterprisePageProps) {
  const e = DEFAULT_ENTERPRISE;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 bg-slate-50/30">
      
      {/* Main Enterprise Card Intro */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        {/* Banner */}
        <div className="h-28 bg-[#0052D9] p-6 flex items-end justify-between text-white relative">
          <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-semibold text-white tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span></span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-[#F0F5FF] text-[#0052D9] border border-[#D6E4FF] flex items-center justify-center font-bold text-2xl tracking-normal shrink-0">
              启明
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">{e.name}</h2>
              <p className="text-xs text-blue-100 font-mono tracking-wide">{e.englishName}</p>
            </div>
          </div>
        </div>

        {/* Dynamic Tags */}
        <div className="p-6 pb-2 flex flex-wrap gap-2 border-b border-slate-50">
          {e.tags.green.map((tag, idx) => (
            <span key={idx} className="bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-lg">
              {tag}
            </span>
          ))}
          {e.tags.blue.map((tag, idx) => (
            <span key={idx} className="bg-blue-50 border border-blue-100/40 text-blue-700 text-xs font-bold px-3 py-1 rounded-lg">
              {tag}
            </span>
          ))}
          {e.tags.orange.map((tag, idx) => (
            <span key={idx} className="bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-lg">
              {tag}
            </span>
          ))}
        </div>

        {/* Table of Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
          {[
            { label: '统一社会信用代码', val: e.creditCode, icon: FileSignature },
            { label: '法定代表人', val: e.legalRepresentative, icon: Building2 },
            { label: '注册资本金', val: e.registeredCapital, icon: Coins },
            { label: '成立时间', val: e.establishDate, icon: Calendar },
            { label: '电话', val: e.phone, icon: Phone },
            { label: '邮箱', val: e.email, icon: Mail },
            { label: '网址', val: e.website, icon: Globe },
            { label: '地址', val: e.address, icon: MapPin },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-4.5 select-all hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold mb-1">
                  <Icon className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.label}</span>
                </div>
                <p className="text-xs text-slate-800 font-bold tracking-tight">{item.val}</p>
              </div>
            );
          })}
        </div>

        {/* Enterprise Bio */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">企业简介</h4>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            {e.description}
          </p>
        </div>

        {/* 技术画像 */}
        <div className="p-6 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">技术画像</h4>
          <div className="flex flex-wrap gap-2">
            {TECH_PROFILE_TAGS.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold px-2.5 py-1 rounded-sm text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 深度分析 Module */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <img src="/huoju.png" alt="火炬" className="w-5 h-5 object-contain" />
          <h3 className="text-base font-black text-[#0052D9]">两新融合赋能服务</h3>
        </div>

        {/* 3 Dynamic Matching Panels */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {[
          { label: '技术探索', theme: 'text-white bg-[#0052D9] border-[#0043B5]', cat: 'technology' as PlatformCategory, desc: '精准链接技术供需' },
          { label: '人才智库', theme: 'text-white bg-violet-500 border-violet-600', cat: 'talent' as PlatformCategory, desc: '汇聚全球创新英才' },
          { label: '机构导航', theme: 'text-white bg-rose-400 border-rose-500', cat: 'institution' as PlatformCategory, desc: '优选伙伴全程赋能' },
        ].map((panel, idx) => (
          <button
            key={idx}
            onClick={() => onNavigateToCategory(panel.cat)}
            className={`cursor-pointer group relative overflow-hidden rounded-xl p-4.5 border ${panel.theme} hover:shadow-md hover:brightness-110 transition-all hover:-translate-y-0.5 active:translate-y-0 duration-200 flex flex-col justify-between items-start h-28`}
          >
            {/* Visual reflection element */}
            <div className="absolute top-0 right-0 w-12 h-12 bg-white/10 rounded-full translate-x-3 -translate-y-3 group-hover:scale-150 transition-transform" />
            <span className="text-base font-black tracking-wide">{panel.label}</span>
            <span className="text-xs opacity-85 leading-tight font-semibold text-left">{panel.desc}</span>
            <ExternalLink className="absolute bottom-3 right-3 w-3.5 h-3.5 opacity-55 group-hover:opacity-100 transition-colors" />
          </button>
        ))}
        </div>
      </div>

      {/* Shareholders section */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Coins className="w-5 h-5 text-[#0052D9]" />
          <h3 className="text-base font-bold text-[#0052D9]">股东与股权</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">股东名称</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">持股比例</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">认缴出资额 (万元)</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">实缴出资额 (万元)</th>
              </tr>
            </thead>
            <tbody>
              {SHAREHOLDERS_DATABASE.map((sh, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-800">{sh.name}</td>
                  <td className="py-2.5 px-4 text-xs font-semibold text-emerald-700 font-mono">{sh.ratio}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-655">{sh.subscribedCapital}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-800">{sh.paidCapital}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Honors section */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-bold text-[#0052D9]">荣誉与资质</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">荣誉资质</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">资质级别</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">认批年份</th>
              </tr>
            </thead>
            <tbody>
              {HONORS_DATABASE.map((h, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-800">{h.title}</td>
                  <td className="py-2.5 px-4 text-xs">
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                      h.level === '国家级' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {h.level}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600">{h.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Business & tender list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Products */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Cpu className="w-4.5 h-4.5 text-[#0052D9]" />
            <h3 className="text-base font-bold text-[#0052D9]">业务与产品</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-55/35">
                  <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">产品名称</th>
                  <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">核心用途</th>
                  <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">准入状态</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS_DATABASE.map((prod, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="py-2.5 px-3 text-xs font-bold text-slate-800 font-mono">{prod.name}</td>
                    <td className="py-2.5 px-3 text-xs font-semibold text-slate-500">{prod.purpose}</td>
                    <td className="py-2.5 px-3 text-xs">
                      <span className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                        prod.status === '已上市' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {prod.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tender bids (Zero as requested) */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Lock className="w-4.5 h-4.5 text-amber-600" />
              <h3 className="text-base font-bold text-[#0052D9]">招投标</h3>
            </div>
            <div className="overflow-x-auto">
              {BIDS_DATABASE.length > 0 ? (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-55/35">
                      <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">发布日期</th>
                      <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">商务名称</th>
                      <th className="py-2.5 px-3 text-xs font-semibold text-slate-500">采购单元</th>
                    </tr>
                  </thead>
                  <tbody>{/* No bids */}</tbody>
                </table>
              ) : (
                <div className="text-center py-10 flex flex-col items-center justify-center gap-2">
                  <span className="text-xs font-bold text-slate-400">本项目近期未检出公开招投标事件</span>
                  <span className="text-[10px] text-slate-400 font-medium">中心将深度通过省专线获取脱敏私标数据</span>
                </div>
              )}
            </div>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-[10px] text-slate-400 leading-normal">
            * 提示：医疗器械产品招采购与医保挂网核算属局域保密数据。若拥有认证执照企业可在后台获得独家数据。
          </div>
        </div>

      </div>

      {/* 1. Patents */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ScrollText className="w-5 h-5 text-[#0052D9]" />
          <h3 className="text-base font-bold text-[#0052D9]">专利</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">专利名称</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">专利类型</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">申请/授权号</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">法律状态</th>
              </tr>
            </thead>
            <tbody>
              {PATENTS_DATABASE.map((p, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-bold text-slate-800">{p.name}</td>
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-550">{p.type}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600 select-all">{p.appId}</td>
                  <td className="py-2.5 px-4 text-xs">
                    <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-sm text-[10px] font-semibold border border-emerald-200">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Trademarks */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Tags className="w-5 h-5 text-[#0052D9]" />
          <h3 className="text-base font-bold text-[#0052D9]">商标</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">商标名称</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">国际分类</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">申请/注册号</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">申请/核批日期</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">商标状态</th>
              </tr>
            </thead>
            <tbody>
              {TRADEMARKS_DATABASE.map((t, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-bold text-indigo-700 font-mono">{t.name}</td>
                  <td className="py-2.5 px-4 text-xs text-slate-600 font-medium">{t.category}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600">{t.regId}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600">{t.date}</td>
                  <td className="py-2.5 px-4 text-xs">
                    <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-sm text-[10px] font-semibold border border-blue-200">
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Software Copyrights */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Code2 className="w-5 h-5 text-[#0052D9]" />
          <h3 className="text-base font-bold text-[#0052D9]">软件著作权</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">登记批准日期</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">软件系统全称</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">软件登记号</th>
              </tr>
            </thead>
            <tbody>
              {SOFTWARE_COPYRIGHTS.map((s, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600">{s.approveDate}</td>
                  <td className="py-2.5 px-4 text-xs font-bold text-slate-800">{s.name}</td>
                  <td className="py-2.5 px-4 text-xs font-mono text-slate-600">{s.regId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Innovation Platforms */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-xs p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Compass className="w-5 h-5 text-[#0052D9]" />
          <h3 className="text-base font-bold text-[#0052D9]">创新平台</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-55/35">
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">创新平台载体全称</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">载体级别</th>
                <th className="py-2.5 px-4 text-xs font-semibold text-slate-500">注册省份</th>
              </tr>
            </thead>
            <tbody>
              {INNOVATION_PLATFORMS.map((plat, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 text-xs font-bold text-emerald-800">{plat.name}</td>
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-650">{plat.level}</td>
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-500">{plat.province}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* End of innovation modules */}

    </div>
  );
}
