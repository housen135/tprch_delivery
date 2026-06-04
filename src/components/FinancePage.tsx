/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Sparkles,
  Building2,
  FileCheck,
  HelpCircle,
  Gem,
  Calculator,
  ArrowRight
} from 'lucide-react';
import { FINANCE_DATABASE, FinanceItem } from '../types';

export function FinancePage() {
  const [activeFinanceTab, setActiveFinanceTab] = useState<'credit' | 'guarantee' | 'equity'>('credit');
  const [selectedProduct, setSelectedProduct] = useState<FinanceItem | null>(null);
  const [isEstimatedSuccess, setIsEstimatedSuccess] = useState(false);

  const handleEstimateSubmit = () => {
    setIsEstimatedSuccess(true);
    setTimeout(() => {
      setSelectedProduct(null);
      setIsEstimatedSuccess(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-8 relative bg-white">

      {/* Background image at top */}
      <div className="absolute top-0 left-0 w-full h-[50vh] pointer-events-none">
        <img src="/finance.png" alt="" className="w-full h-full object-cover" />
        <div
          className="absolute bottom-0 left-0 w-full h-[55%]"
          style={{ background: 'linear-gradient(to bottom, transparent 0%, white 100%)' }}
        />
      </div>

      {/* Content layer above background */}
      <div className="relative z-10 space-y-8">

        {/* Centered title over the image */}
        <div className="absolute top-0 left-0 w-full h-[50vh] flex items-center justify-center pointer-events-none">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-wide drop-shadow-lg text-center">
            优质金融产品<br className="sm:hidden" />加速企业成长
          </h1>
        </div>

        {/* Spacer to push content below the image */}
        <div className="h-[50vh] pointer-events-none" />

        {/* Info bar below image */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            信用适配主体：<strong className="text-[#0052D9] underline">杭州启明医疗器械股份有限公司</strong>
          </p>
          <div className="text-[10px] text-slate-400 font-semibold bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          </div>
        </div>

      {/* 3 Three Panel Labels */}
      <div className="grid grid-cols-3 gap-4 bg-white/80 backdrop-blur-xs p-1 rounded-2xl border border-slate-100 shadow-xs">
        {[
          { id: 'credit' as const, label: '科创信贷' },
          { id: 'guarantee' as const, label: '担保抵押' },
          { id: 'equity' as const, label: '股权服务' },
        ].map((item) => {
          const isSelected = activeFinanceTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveFinanceTab(item.id);
                setSelectedProduct(null);
              }}
              className={`flex items-center justify-center py-3 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#0052D9] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Data Panel render */}
      <div className="space-y-6">
        
        {/* Tab 1: Credit List (科创信贷) */}
        {activeFinanceTab === 'credit' && (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold bg-slate-50 p-2 rounded-lg">
              <Sparkles className="w-4 h-4 text-[#0052D9]" />
            </div>

            <div className="flex flex-col gap-4">
              {FINANCE_DATABASE.map((f, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E5E7EB] hover:border-[#0052D9] rounded-2xl p-5 shadow-xs hover:shadow-sm transition-all duration-200"
                >
                  {/* Top row: Bank name + Limit */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h4 className="text-lg font-black text-slate-900 tracking-tight">{f.bank}</h4>
                      <p className="text-sm font-bold text-[#0052D9] mt-0.5">{f.product}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-black text-emerald-600 tracking-tight">{f.limit}</span>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">授信限额</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-500 leading-relaxed mb-4 bg-slate-50 rounded-xl p-3">
                    {f.description}
                  </p>

                  {/* Bottom row: badges + action */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#F0F5FF] text-[#0052D9] text-[10px] font-bold px-2.5 py-1 rounded-lg">
                        {f.type}
                      </span>
                      <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                        <span className="text-slate-400">期限</span> {f.term}
                      </span>
                      <span className="text-xs text-slate-500 border-l border-slate-200 pl-2">
                        {f.repayment}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(f)}
                      className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer transition-colors flex items-center gap-1.5"
                    >
                      测算申请
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Guarantees (担保抵押) */}
        {activeFinanceTab === 'guarantee' && (
          <div className="py-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center mx-auto shadow-xs border border-[#D6E4FF]">
              <FileCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-sm font-black text-slate-800">浙江省知识产权专利质量质押平台对接中</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                杭州启明医疗由于拥有 CN202610312935.6 核心专利「一种引导人工植入物形变的压握套装」，可直接申请省内专利权评估代担保。无需提供不动产作为抵押品，大幅节省现金流。
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Equity (股权服务) */}
        {activeFinanceTab === 'equity' && (
          <div className="py-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F0F5FF] text-[#0052D9] flex items-center justify-center mx-auto shadow-xs border border-[#D6E4FF]">
              <Gem className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-sm font-black text-slate-800">多资本引智入浙科创对接会</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                本月浙江火炬科创投、滨江区科技产业引导成长基金、红杉中国生物医疗发展基金特针对生命健康行业设立了 5B 规模 of 引资渠道。启明医疗支持直接递交路演诊断评估报告。
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Credit estimation simulation dialog if clicks test estimate */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-[#E5E7EB] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm">企业 AI 资产折现值测算</h3>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
              >
                关闭
              </button>
            </div>
            
            {isEstimatedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900">测算申请提交成功</h4>
                <p className="text-xs text-slate-400">测算数据已顺畅报送省科技金融专线较验，服务专员王力将跟进对接。</p>
              </div>
            ) : (
              <>
                <div className="space-y-3.5 text-xs text-slate-500 font-semibold leading-relaxed">
                  <p>您选定的测算渠道: <span className="font-bold text-slate-900">{selectedProduct.bank} - {selectedProduct.product}</span></p>
                  
                  <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-slate-700 border border-slate-100 font-mono">
                    <p>📊 1. 启明医疗无形资产评分: <span className="font-bold text-[#0052D9]">92/100</span></p>
                    <p>🎖️ 2. 省级单项冠军认定溢加系数: <span className="font-bold text-emerald-600">x1.35</span></p>
                    <p>⚡ 3. 技术流模型测算预计融资额度: <span className="font-bold text-blue-700 text-sm">26,000,000 元</span></p>
                  </div>

                  <div className="p-3 bg-[#F0F5FF] border border-[#D6E4FF] text-[#0052D9] rounded-lg text-xs flex items-start gap-2">
                    <Calculator className="w-4.5 h-4.5 shrink-0 text-[#0052D9]" />
                    <span>模型反馈：由于杭州启明医疗拥有省级单项冠军、国家级小巨人双重信用池豁免条件，极速线上审批已预授。</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2 border border-slate-200 text-slate-500 hover:text-slate-800 rounded-lg text-xs cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleEstimateSubmit}
                    className="px-4 py-2 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold rounded-lg text-xs shadow-xs cursor-pointer"
                  >
                    一键派送授信申请
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      </div>{/* End content layer */}

    </div>
  );
}
