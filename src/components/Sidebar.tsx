/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  Flame,
  UserCog,
  Briefcase,
  Building2,
} from 'lucide-react';
import { PageID } from '../types';

interface SidebarProps {
  currentPage: PageID;
  setCurrentPage: (page: PageID) => void;
}

export function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { id: 'home' as PageID, label: '首页', icon: Home, desc: '嘉兴两新融合赋能平台' },
    { id: 'workspace' as PageID, label: '用户工作台', icon: UserCog, desc: '企业资料与需求管理' },
    { id: 'institution_workspace' as PageID, label: '机构工作台', icon: Building2, desc: '机构事项与资料管理' },
    { id: 'ops_workspace' as PageID, label: '运营人员工作台', icon: Briefcase, desc: '需求运营与客户管理' },
    { id: 'admin' as PageID, label: '后台管理', icon: LayoutDashboard, desc: '浙江火炬驾驶舱仪表盘' },
  ];

  return (
    <motion.div 
      animate={{ width: isExpanded ? 240 : 72 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative shrink-0 h-screen bg-white border-r border-[#E5E7EB] flex flex-col items-center py-5 justify-between text-slate-500 z-30 shadow-none overflow-x-hidden"
    >
      {/* Upper Logo Section */}
      <div className="w-full flex flex-col items-center">
        <div className="w-full px-4 flex items-center justify-between mb-8 overflow-hidden">
          <div className="flex items-center gap-3">
            {/* Visual Torch Icon representing Zhejiang Torch Center */}
            <div className="relative shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-[#0052D9] shadow-xs text-white">
              <Flame className="w-5 h-5" />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-white rounded-full border border-slate-200 flex items-center justify-center text-[8px] font-bold text-[#0052D9]">
                AI
              </div>
            </div>
            {isExpanded && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col whitespace-nowrap"
              >
                <span className="font-bold text-[#1A1A1A] tracking-wider text-sm">浙江省火炬中心</span>
                <span className="text-[10px] text-slate-400">AI大模型支撑大脑</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full px-3 mb-6">
          <div className="h-px bg-slate-100" />
        </div>

        {/* Navigation Items */}
        <nav className="w-full flex flex-col gap-1.5 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center px-3.5 py-3 rounded-xl transition-all relative ${
                    isActive 
                      ? 'bg-[#F0F5FF] font-semibold text-[#0052D9] border-l-2 border-[#0052D9]' 
                      : 'hover:bg-slate-50 hover:text-[#0052D9]'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="ml-3.5 flex flex-col items-start whitespace-nowrap overflow-hidden"
                    >
                      <span className="text-sm">{item.label}</span>
                      <span className="text-[9px] text-slate-400 font-normal leading-none mt-0.5">{item.desc}</span>
                    </motion.div>
                  )}
                </button>

                {/* Hover Tooltip when collapsed */}
                {!isExpanded && (
                  <div className="absolute left-16 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-slate-900 text-slate-200 text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl border border-slate-800 flex flex-col gap-0.5 pointer-events-none">
                    <span className="font-semibold text-white">{item.label}</span>
                    <span className="text-[10px] text-slate-400">{item.desc}</span>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Expand/Collapse Toggle Button */}
      <div className="w-full px-3 mt-auto">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors bg-slate-100/50"
        >
          {isExpanded ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </motion.div>
  );
}
