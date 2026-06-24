/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Sparkles, CheckCircle2, ArrowRight, User } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (companyName: string) => void;
  onShowCertification: () => void;
}

export function AuthModals({ isOpen, onClose, onLoginSuccess, onShowCertification }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login Form States
  const [loginPhone, setLoginPhone] = useState('13858000888');
  const [loginPassword, setLoginPassword] = useState('******');
  
  // Register Form States
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerCompany, setRegisterCompany] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone) {
      setErrorMsg('请输入手机号');
      return;
    }
    // Simulate login
    onLoginSuccess(loginPhone === '13858000888' ? '杭州启明医疗器械股份有限公司' : (registerCompany || '自主创业企业'));
    onClose();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerPhone || !registerCompany || !registerPassword) {
      setErrorMsg('请填写所有必填字段');
      return;
    }
    setErrorMsg('');
    onLoginSuccess(registerCompany);
    onClose();
    onShowCertification(); // Trigger certification redirect as requested
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-md overflow-hidden bg-white rounded-2xl shadow-xs border border-[#E5E7EB]"
      >
        {/* Modal Header */}
        <div className="relative p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#F0F5FF] text-[#0052D9]">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-950 text-lg">
              {activeTab === 'login' ? '火炬AI大模型 · 企业登录' : '创建科技企业账户'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex border border-[#E5E7EB] bg-slate-50/50 p-1 m-4 rounded-xl">
          <button
            onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'login' 
                ? 'bg-white text-[#0052D9] shadow-xs' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            企业快捷登录
          </button>
          <button
            onClick={() => { setActiveTab('register'); setErrorMsg(''); }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'register' 
                ? 'bg-white text-[#0052D9] shadow-xs' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            新企业注册
          </button>
        </div>

        {/* Error Bar */}
        {errorMsg && (
          <div className="mx-6 p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-lg text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 pt-2">
          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">手机号码</label>
                <input
                  type="text"
                  placeholder="请输入手机号"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0052D9] focus:ring-1 focus:ring-[#0052D9]/20 transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">登录密码</label>
                <input
                  type="password"
                  placeholder="请输入密码"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#0052D9] focus:ring-1 focus:ring-[#0052D9]/20 transition-all font-mono"
                />
              </div>
              <p className="text-right text-xs text-[#0052D9] hover:underline cursor-pointer">忘记密码？</p>
              <button
                type="submit"
                className="w-full mt-2 py-2 px-4 bg-[#0052D9] hover:bg-[#0042A9] text-white rounded-lg text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>立即登录</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">手机信号 (必填)</label>
                <input
                  type="tel"
                  placeholder="用于校验与接收短信"
                  value={registerPhone}
                  onChange={(e) => setRegisterPhone(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">企业全称 (必填)</label>
                <input
                  type="text"
                  placeholder="例如：杭州启明医疗器械股份有限公司"
                  value={registerCompany}
                  onChange={(e) => setRegisterCompany(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">设置密码 (必填)</label>
                <input
                  type="password"
                  placeholder="请输入至少6位密码"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-hidden focus:border-[#0052D9] transition-all font-mono"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-2 px-4 bg-[#0052D9] hover:bg-[#0042A9] text-white rounded-lg text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>提交并进入企业认证</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Enterprise Certification view
type CertMethod = 'digital' | 'document' | 'corporate' | null;

interface CertProps {
  companyName: string;
  onClose: () => void;
}

export function EnterpriseCertification({ companyName, onClose }: CertProps) {
  const [selectedMethod, setSelectedMethod] = useState<CertMethod>('digital');
  const [certCompany, setCertCompany] = useState(companyName);
  const [agreed, setAgreed] = useState(false);
  const [docFiles, setDocFiles] = useState<Record<string, File | null>>({ license: null, idCard: null, authLetter: null });
  const [corpAccount, setCorpAccount] = useState('');

  const [certSubmitted, setCertSubmitted] = useState(false);

  const handleCertSubmit = () => {
    setCertSubmitted(true);
  };

  const methods = [
    {
      id: 'digital' as const,
      title: '数字执照', icon: '📱',
      desc: '通过微信/支付宝小程序扫码授权，快速完成企业身份认证',
      color: 'border-[#E5E7EB]',
    },
    {
      id: 'document' as const,
      title: '证明材料', icon: '📄',
      desc: '上传营业执照、法人身份证等材料进行人工审核',
      color: 'border-[#E5E7EB]',
    },
    {
      id: 'corporate' as const,
      title: '对公账户', icon: '🏦',
      desc: '通过对公账户打款验证，确认企业银行账户真实性',
      color: 'border-[#E5E7EB]',
    },
  ];

  if (certSubmitted) {
    return (
      <div className="w-full max-w-2xl mx-auto my-8 space-y-6">
        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
          <div className="p-8 bg-[#0052D9] text-white">
            <h2 className="text-2xl font-bold tracking-tight mb-2">企业认证中心</h2>
            <p className="text-blue-100/90 text-sm">
              您当前正在为 <strong className="text-white underline">{companyName}</strong> 申请认证核实。
            </p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
          <div className="py-16 text-center space-y-5">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">您已提交认证资料</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              您的企业认证资料已成功提交至审核系统。我们的审核团队将在 <strong className="text-slate-700">1-3 个工作日内</strong> 完成审核，请耐心等待结果。
            </p>
            <p className="text-xs text-slate-400">审核结果将通过短信和系统消息通知您。</p>
            <button onClick={onClose}
              className="inline-flex px-6 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white font-bold text-sm rounded-xl cursor-pointer transition-colors mt-2">
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto my-8 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
        <div className="p-8 bg-[#0052D9] text-white">
          <h2 className="text-2xl font-bold tracking-tight mb-2">企业认证中心</h2>
          <p className="text-blue-100/90 text-sm">
            您当前正在为 <strong className="text-white underline">{companyName}</strong> 申请认证核实。
            请选择以下任一方式完成企业认证。
          </p>
        </div>
      </div>

      {/* Tabs + content in one card */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
        {/* Tab bar + skip link */}
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          {methods.map(m => {
            const active = selectedMethod === m.id;
            return (
              <button key={m.id} onClick={() => setSelectedMethod(m.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold transition-all cursor-pointer border-b-2 -mb-px ${
                  active ? 'border-[#0052D9] text-[#0052D9] bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}>
                <span>{m.icon}</span>
                <span>{m.title}</span>
              </button>
            );
          })}
        </div>

        {/* Shared content area */}
        <div className="p-6 space-y-5">
          {/* 企业名称 — shared */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">企业名称</label>
            <input type="text" value={certCompany} onChange={e => setCertCompany(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-medium" />
          </div>

          {/* Tab-specific content */}
          {selectedMethod === 'digital' && (
            /* QR Code area */
            <div className="flex gap-6 p-5 bg-slate-50 rounded-xl">
              <div className="w-36 h-36 bg-white border rounded-lg flex items-center justify-center shrink-0">
                <img src="/ma.png" alt="二维码" className="w-32 h-32 object-contain" />
              </div>
              <div className="space-y-3 flex-1">
                <h4 className="text-sm font-black text-slate-800">请使用「微信/支付宝」扫码进入小程序授权</h4>
                <div className="text-xs text-slate-500 leading-relaxed space-y-1.5">
                  <p className="font-bold text-slate-700">温馨提示：</p>
                  <p>1. 首次验证数字执照时，需在小程序下载执照，再进行扫码授权。<a href="#" className="text-[#0052D9] underline">查看流程指引</a></p>
                  <p>2. 企业为办事人授权时，授权事项请选择"电子商务-互联网认证服务-统一身份认证"。</p>
                </div>
              </div>
            </div>
          )}

          {selectedMethod === 'document' && (
            <>
              {/* Upload area — 3 columns */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-2">上传对应材料</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'license' as const, label: '营业执照' },
                    { key: 'idCard' as const, label: '身份证' },
                    { key: 'authLetter' as const, label: '授权书', sub: '（加盖公章）' },
                  ].map(item => {
                    const file = docFiles[item.key];
                    return (
                      <label key={item.key}
                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed cursor-pointer transition-all text-center h-32 ${
                          file ? 'border-emerald-400 bg-emerald-50/50' : 'border-slate-200 hover:border-[#0052D9] hover:bg-[#F0F5FF]/30'
                        }`}>
                        {file ? (
                          <>
                            <span className="text-2xl">✅</span>
                            <span className="text-[10px] text-emerald-600 font-semibold truncate max-w-full">{file.name}</span>
                          </>
                        ) : (
                          <>
                            <User className="w-8 h-8 text-slate-300 stroke-1" />
                            <span className="text-xs font-semibold text-slate-600">{item.label}</span>
                            {item.sub && <span className="text-[10px] text-slate-400">{item.sub}</span>}
                          </>
                        )}
                        <input type="file" accept="image/jpeg,image/png,image/jpg" className="hidden"
                          onChange={e => { if (e.target.files?.[0]) setDocFiles(prev => ({ ...prev, [item.key]: e.target.files![0] })); }} />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Upload instructions */}
              <div className="text-xs text-slate-500 leading-relaxed space-y-1 bg-slate-50 rounded-xl p-4">
                <p>1. 不同组织机构请根据提示上传指定材料，<a href="#" className="text-[#0052D9] underline">查看详情</a></p>
                <p>2. 点击生成并下载授权书，填写完成后拍照上传，使用手写签名和实体公章；</p>
                <p>3. 支持jpg、jpeg、png格式，图片大小不超过2M；</p>
                <p>4. 上传图片须为清晰完整彩色的实物照片或高清彩色扫描件，露出图片四个角；</p>
                <p>5. 如未通过审核，请仔细阅读退回通知，并依据退回通知内容进行修改。</p>
              </div>
            </>
          )}

          {selectedMethod === 'corporate' && (
            <>
              {/* 汇款账户名称 — read-only */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">汇款账户名称</label>
                <input type="text" value={certCompany} readOnly
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-500 bg-slate-50 font-medium" />
                <p className="text-[10px] text-slate-400 mt-1">汇款账户名称需和认领企业名称保持一致，若不一致，请使用数字执照或证明材料方式进行认领</p>
              </div>

              {/* 汇款账号 */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">汇款账号</label>
                <input type="text" value={corpAccount} onChange={e => setCorpAccount(e.target.value)}
                  placeholder="请输入企业对公银行账号"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-hidden focus:border-[#0052D9] font-mono" />
                <p className="text-[10px] text-slate-400 mt-1">请和公司财务确认汇款账号，填错造成打款验证失败，会导致认领流程中止</p>
              </div>
            </>
          )}

          {/* Shared agreement + button */}
          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                className="w-4 h-4 rounded accent-[#0052D9]" />
              <span className="text-xs text-slate-500">我已阅读并同意<a href="#" className="text-[#0052D9] underline ml-0.5">《火炬AI认证服务协议》</a></span>
            </label>
            <button onClick={handleCertSubmit} disabled={!agreed}
              className={`w-full py-3 rounded-xl text-sm font-bold cursor-pointer transition-colors flex items-center justify-center gap-2 ${agreed ? 'bg-[#0052D9] hover:bg-[#0042A9] text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
              立即认证 <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={onClose}
              className="w-full text-center text-[10px] text-slate-400 hover:text-slate-500 cursor-pointer transition-colors">
              暂不认证，返回首页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
