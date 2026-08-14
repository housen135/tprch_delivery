/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-100 text-slate-600">
      <div className="mx-auto max-w-6xl px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* 品牌 */}
        <div className="text-base font-black text-[#1A1A1A] tracking-tight">浙江火炬中心</div>

        {/* 地址 + 电话 */}
        <div className="flex flex-col md:flex-row md:items-center gap-x-12 gap-y-4 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-slate-400">公司地址</div>
              <div className="mt-1 text-slate-600 leading-relaxed">杭州市古翠路80号浙江科技产业大厦17楼</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-slate-400">联系我们</div>
              <div className="mt-1 text-slate-600">0571-88867561</div>
            </div>
          </div>
        </div>

        {/* 官方公众号 */}
        <div className="flex items-center gap-3">
          <img
            src="/qrCode.d86dd636.jpg"
            alt="官方公众号二维码"
            className="w-16 h-16 object-contain border border-slate-100 rounded-sm p-1"
          />
          <div className="text-xs text-slate-400">官方公众号</div>
        </div>
      </div>
    </footer>
  );
}
