/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Calendar, 
  Building, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck, 
  X, 
  CheckCircle, 
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { POLICIES_DATABASE, PolicyItem } from '../types';

export function PolicyPage() {
  const [activeConsultPolicy, setActiveConsultPolicy] = useState<PolicyItem | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Consult fields
  const [contactName, setContactName] = useState('王科技');
  const [contactPhone, setContactPhone] = useState('13858000888');
  const [consultNotes, setConsultNotes] = useState('希望能配对专家论证意见，直接进行项目一表通办申报。');

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setActiveConsultPolicy(null);
      setFormSubmitted(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 relative bg-white">

      {/* Background image at top */}
      <div className="absolute top-0 left-0 w-full h-[50vh] pointer-events-none">
        <img src="/policy.png" alt="" className="w-full h-full object-cover" />
      </div>

      {/* Content layer above background */}
      <div className="relative z-10 space-y-8">

        {/* Centered title over the image */}
        <div className="absolute top-0 left-0 w-full h-[50vh] flex items-center justify-center pointer-events-none">
          <h2 className="text-4xl md:text-5xl font-black text-[#0052D9] tracking-wide drop-shadow-sm">
            惠企政策快速申领
          </h2>
        </div>

        {/* Spacer to push content below the image */}
        <div className="h-[50vh] pointer-events-none" />

        {/* Header info bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <p className="text-sm text-slate-500">
              申报主体：<strong className="text-[#0052D9] underline">杭州启明医疗器械股份有限公司</strong>
            </p>
          </div>
          <div className="text-[10px] text-slate-400 font-semibold bg-[#F0F5FF]/80 text-[#0052D9] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-[#D6E4FF]">
            <ShieldCheck className="w-4 h-4 text-[#0052D9] shrink-0" />
            <span></span>
          </div>
        </div>

      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold bg-slate-50 p-2 rounded-lg">
          <Sparkles className="w-4 h-4 text-[#0052D9]" />
          <span>已为您适配的 2 篇核心推荐申领科技政策：</span>
        </div>

        {/* Policy list */}
        <div className="flex flex-col gap-4">
          {POLICIES_DATABASE.map((p) => (
            <div
              key={p.id}
              className="bg-white p-5 border border-[#E5E7EB] rounded-2xl shadow-xs hover:shadow-sm transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3.5 flex-1">
                <div className="inline-flex items-center gap-1 bg-[#F0F5FF] text-[#0052D9] text-[10px] font-bold px-2 py-0.5 rounded-sm">
                  一等推荐：最高 1000 万资助
                </div>
                
                <h3 className="text-sm font-black text-slate-900 leading-snug hover:text-[#0052D9] transition-colors cursor-pointer">
                  {p.title}
                </h3>
                
                <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-400 font-semibold font-mono">
                  <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" /> 发布单位: {p.source}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> 发布时间: {p.date}</span>
                </div>
              </div>

              {/* Action Button Far Right */}
              <button
                onClick={() => {
                  setActiveConsultPolicy(p);
                  setFormSubmitted(false);
                }}
                className="px-4.5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-semibold text-xs rounded-xl shadow-xs shrink-0 cursor-pointer transition-colors flex items-center gap-1.5 self-start md:self-center"
              >
                <span>政策申领咨询服务</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Consult Form Interaction Modal */}
      <AnimatePresence>
        {activeConsultPolicy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E5E7EB]"
            >
              <div className="p-6 pb-4 border-b border-slate-100 flex items-center justify-between bg-white text-slate-800">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#0052D9]" />
                  <h3 className="font-bold text-sm truncate max-w-[340px]">申领咨询: {activeConsultPolicy.title}</h3>
                </div>
                <button
                  onClick={() => setActiveConsultPolicy(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 mx-auto">
                      <CheckCircle className="w-6 h-6 animate-pulse" />
                    </div>
                    <h4 className="text-base font-black text-slate-900">咨询受理派单成功</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      浙江省科技政务大脑已接收到您的适配申报材料，浙江火炬服务专员王力将在1个工作日内致电协助！
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleConsultSubmit} className="space-y-4 text-xs font-semibold">
                    <div className="p-4 bg-[#F0F5FF] border border-[#D6E4FF] rounded-xl space-y-1 text-[#0052D9] leading-normal mb-2">
                      <p className="font-bold">企业画像评级已通过省内校验：</p>
                      <p>✅ 杭州启明医疗器械为国家级小巨人，支持本条项目政策免申领直接代垫返还。</p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">经办人姓名</label>
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">联系电话</label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">企业疑问/补充诉求描述</label>
                      <textarea
                        rows={3}
                        value={consultNotes}
                        onChange={(e) => setConsultNotes(e.target.value)}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium"
                      />
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-normal">浙江火炬为您提供数据安全法保护</span>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                      >
                        确认派单申领专家
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      </div>{/* End content layer */}

    </div>
  );
}
