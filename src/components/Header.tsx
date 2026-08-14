/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogIn, LogOut, ChevronDown, User, Flame } from 'lucide-react';
import { PageID } from '../types';

interface HeaderProps {
  currentPage: PageID;
  setCurrentPage: (page: PageID) => void;
  loggedInCompany: string | null;
  onLogout: () => void;
  onOpenLogin: () => void;
}

const NAV_ITEMS: { label: string; page: PageID }[] = [
  { label: '首页', page: 'home' },
  { label: '两新搜索', page: 'search' },
  { label: '两新智库', page: 'think_tank' },
  { label: '双需对接', page: 'dual_demand' },
];

// 根据当前页面推导顶栏高亮项；不属于导航范围的页面（用户工作台、企业认证等）不高亮
function activeNavLabel(page: PageID): string | null {
  switch (page) {
    case 'home':
      return '首页';
    case 'think_tank':
      return '两新智库';
    case 'dual_demand':
      return '双需对接';
    case 'search':
    case 'enterprise':
    case 'enterprise_match':
    case 'demand_match':
    case 'tech_achievement':
    case 'talent_expert':
    case 'technology':
    case 'talent':
    case 'institution':
      return '两新搜索';
    default:
      return null;
  }
}

export function Header({ currentPage, setCurrentPage, loggedInCompany, onLogout, onOpenLogin }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const activeLabel = activeNavLabel(currentPage);

  return (
    <header className="relative sticky top-0 z-40 w-full bg-white border-b border-slate-100 shadow-xs px-6 h-16 flex items-center justify-between shrink-0">
      {/* 左侧品牌 */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#0052D9] flex items-center justify-center text-white shadow-xs shrink-0">
          <Flame className="w-4 h-4" />
        </div>
        <span className="text-base font-black text-[#1A1A1A] tracking-tight whitespace-nowrap">
          嘉兴经济技术开发区两新融合赋能平台
        </span>
      </div>

      {/* 居中导航 */}
      <nav className="flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => setCurrentPage(item.page)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
              activeLabel === item.label
                ? 'text-[#0052D9] bg-[#F0F5FF] font-semibold'
                : 'text-slate-600 hover:text-[#0052D9] hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* 右侧登录 */}
      <div className="relative flex items-center gap-4">
        {loggedInCompany ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#F0F5FF] hover:bg-[#E1ECFF] text-[#0052D9] border border-[#D6E4FF] rounded-full text-xs font-semibold cursor-pointer transition-all hover:shadow-xs"
            >
              <div className="w-5 h-5 rounded-full bg-[#0052D9] flex items-center justify-center text-white shrink-0">
                <User className="w-3 h-3" />
              </div>
              <span className="font-semibold text-[#0052D9] max-w-[180px] truncate">{loggedInCompany}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#0052D9] shrink-0 select-none ml-1" />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40 bg-transparent"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E5E7EB] rounded-xl shadow-lg z-50 py-1.5 overflow-hidden">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setCurrentPage('workspace');
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-[#0052D9]" />
                    <span>用户工作台</span>
                  </button>
                  <div className="h-px bg-slate-100 my-1" />
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 cursor-pointer flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>注销</span>
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenLogin}
            className="flex items-center gap-1.5 bg-[#0052D9] hover:bg-[#0042A9] text-white px-4 py-1.5 rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>登录企业账号</span>
          </button>
        )}
      </div>
    </header>
  );
}
