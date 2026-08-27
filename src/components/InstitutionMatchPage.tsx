/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Landmark, ExternalLink, MapPin, ArrowLeft } from 'lucide-react';
import { INSTITUTION_LIBRARY } from './ThinkTankPage';

interface InstitutionMatchPageProps {
  /** 搜索关键词（机构导航的输入） */
  keyword: string;
  /** 返回上一页 */
  onBack: () => void;
  /** 选中某机构，进入其详情 */
  onSelectInstitution: (name: string) => void;
}

/* 把文本中的关键词（如机构名称）标红 */
function highlight(text: string, kw: string): React.ReactNode {
  const key = kw?.trim();
  if (!key) return text;
  const idx = text.indexOf(key);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-red-600">{text.slice(idx, idx + key.length)}</span>
      {text.slice(idx + key.length)}
    </>
  );
}

export function InstitutionMatchPage({ keyword, onBack, onSelectInstitution }: InstitutionMatchPageProps) {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 + 标题 + 当前搜索词 */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回
        </button>
        <div className="text-sm text-slate-500">
          机构导航 · 为您匹配到
          <span className="font-bold text-[#0052D9] mx-1">{INSTITUTION_LIBRARY.length}</span>
          家与
          <span className="font-bold text-slate-900 mx-1">「{keyword}」</span>
          相关的机构
        </div>
      </div>

      {/* 所有匹配机构 —— 单行一条，垂直排列 */}
      <div className="flex flex-col gap-3">
        {INSTITUTION_LIBRARY.map((inst, idx) => (
          <motion.div
            key={inst.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.04 * idx }}
            className="bg-white border border-[#E5E7EB] rounded-xl shadow-xs hover:shadow-md hover:border-[#D6E4FF] transition-all cursor-pointer px-5 py-4 flex items-start gap-4"
            onClick={() => onSelectInstitution(inst.name)}
          >
            {/* 机构图标 */}
            <div className="w-10 h-10 rounded-lg bg-[#F0F5FF] text-[#0052D9] border border-[#D6E4FF] flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" />
            </div>

            {/* 信息主体 */}
            <div className="flex-1 min-w-0">
              {/* 机构名称 + 类型 */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-[15px] font-bold text-slate-900">
                  {highlight(inst.name, keyword)}
                </span>
                <span className="text-[10px] font-bold rounded px-1.5 py-0.5 text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF]">
                  {inst.types}
                </span>
              </div>

              {/* 所在地 */}
              <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="font-medium">{highlight(inst.address, keyword)}</span>
              </div>

              {/* 机构简介 */}
              <p className="text-xs text-slate-500 leading-relaxed mt-2 line-clamp-2">
                {highlight(inst.desc, keyword)}
              </p>
            </div>

            <ExternalLink className="w-4 h-4 text-slate-300 shrink-0 self-center" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
