/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogIn, LogOut, ChevronDown, User, ShieldCheck, HeartPulse } from 'lucide-react';
import { PageID } from '../types';

interface HeaderProps {
  loggedInCompany: string | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  setCurrentPage: (page: PageID) => void;
  onSearchZhejiangVenus: (category: 'enterprise' | 'technology' | 'talent' | 'policy' | 'finance' | 'institution') => void;
}

export function Header({ loggedInCompany, onLogout, onOpenLogin, setCurrentPage, onSearchZhejiangVenus }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        {/* Clean left side of the header */}
      </div>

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
                    <span>公司信息</span>
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setCurrentPage('certification');
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-2"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0052D9]" />
                    <span>企业认证</span>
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
