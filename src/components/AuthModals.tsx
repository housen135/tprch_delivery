/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Upload, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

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

// Enterprise Certification view for first-time login / register as requested in step 0
interface CertProps {
  companyName: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function EnterpriseCertification({ companyName, onClose, onSuccess }: CertProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setIsUploading(true);
    // Simulate API upload
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 1500);
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
      <div className="p-8 bg-[#0052D9] text-white">
        <h2 className="text-2xl font-bold tracking-tight mb-2">企业数字认证中心</h2>
        <p className="text-blue-100/90 text-sm">
          您当前正在为 <strong className="text-white underline">{companyName}</strong> 申请科技创新资格核实。
          核对真实营业执照后可解锁：千万级科技成果AI适配、全国科技项目一键匹配等服务。
        </p>
      </div>

      <div className="p-8">
        {isSuccess ? (
          <div className="py-12 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900">营业执照提交成功</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              系统正在解析识别执照统一信用代码，我们将在一分钟内审核结束。继续返回首页。
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-4 text-xs text-amber-800 leading-relaxed flex items-start gap-2.5">
              <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <p className="font-semibold mb-0.5">上传前自查：</p>
                <p>营业执照副本须在有效期内，复印件或扫描原件须加盖企业红色公章。支持JPG, PNG, PDF格式，大小不超过10MB。</p>
              </div>
            </div>

            {/* Drag & Drop File Upload Field */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              className={`border border-[#E5E7EB] border-dashed rounded-xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                dragActive 
                  ? 'border-[#0052D9] bg-[#F0F5FF]/50' 
                  : file 
                    ? 'border-emerald-500 bg-emerald-50/10' 
                    : 'border-slate-300 hover:border-[#0052D9] hover:bg-[#F0F5FF]/10'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,application/pdf"
                className="hidden" 
              />
              
              {file ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{file.name}</p>
                    <p className="text-xs text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB • 点击或拖拽替换</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                    <Upload className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">拖拽文件到此处，或点击上传营业执照</p>
                    <p className="text-xs text-slate-400">支持 .jpg / .png / .pdf 格式</p>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button 
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg text-xs font-semibold cursor-pointer transition-all"
              >
                跳过，以后再说
              </button>
              
              <button
                type="submit"
                disabled={!file || isUploading}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold text-white shadow-xs transition-all flex items-center gap-2 cursor-pointer ${
                  file && !isUploading
                    ? 'bg-[#0052D9] hover:bg-[#0042A9]'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isUploading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>正在校验安全签章...</span>
                  </>
                ) : (
                  <>
                    <span>提交安全认证</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
