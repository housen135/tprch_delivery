/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Enterprise Deep Analysis Report Page
 * Content based on enterprise analysis framework
 */

import React, { useState, useEffect, useRef } from 'react';
import { Download } from 'lucide-react';

type StepId = 'overview' | 'tech_market' | 'team' | 'evaluation' | 'checklist';

export function EnterpriseAnalysisPage() {
  const [visibleModules, setVisibleModules] = useState<number>(1);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);

  const toggleFormat = (fmt: string) => {
    setSelectedFormats(prev => prev.includes(fmt) ? prev.filter(f => f !== fmt) : [...prev, fmt]);
  };
  const overviewRef = useRef<HTMLDivElement>(null);
  const techMarketRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const evaluationRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    [2, 3, 4, 5].forEach(i => {
      timers.push(setTimeout(() => setVisibleModules(i), (i - 1) * 4000));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const isCompleted = (id: StepId) => {
    const idx = nodes.findIndex(n => n.id === id);
    return idx < visibleModules - 1;
  };
  const isActive = (id: StepId) => {
    const idx = nodes.findIndex(n => n.id === id);
    return idx === visibleModules - 1 && visibleModules < 5;
  };
  const isPending = (id: StepId) => {
    const idx = nodes.findIndex(n => n.id === id);
    return idx >= visibleModules;
  };
  const allDone = visibleModules >= 5;

  const scrollTo = (id: StepId) => {
    const refs: Record<StepId, React.RefObject<HTMLDivElement | null>> = {
      overview: overviewRef, tech_market: techMarketRef, team: teamRef,
      evaluation: evaluationRef, checklist: checklistRef,
    };
    refs[id]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const nodes = [
    { id: 'overview' as StepId, num: '01', label: '企业概况' },
    { id: 'tech_market' as StepId, num: '02', label: '技术及市场分析' },
    { id: 'team' as StepId, num: '03', label: '团队分析' },
    { id: 'evaluation' as StepId, num: '04', label: '综合评价' },
    { id: 'checklist' as StepId, num: '05', label: '待办清单' },
  ];

  return (
    <div className="w-full mx-auto p-6 flex gap-5 bg-white h-full">
      {/* Left sidebar — flow chart */}
      <div className="w-[180px] shrink-0 space-y-4 sticky top-6 self-start">
        <div className="bg-white border rounded-sm p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-4 pb-3 border-b">分析流程</h3>
          <div className="mb-4">
            <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span>生成进度</span><span>{Math.round(visibleModules / 5 * 100)}%</span></div>
            <div className="w-full h-1 bg-gray-100 rounded overflow-hidden">
              <div className="h-full bg-gray-800 transition-all duration-700" style={{ width: `${visibleModules / 5 * 100}%` }} />
            </div>
          </div>
          <div className="relative">
            {nodes.map((node, i) => (
              <div key={node.id} className="relative flex gap-3">
                {i < nodes.length - 1 && (
                  <div className={`absolute left-[13px] top-7 w-px h-[calc(100%-4px)] ${isCompleted(node.id) && isCompleted(nodes[i+1].id) ? 'bg-gray-800' : isActive(node.id) ? 'bg-gray-300' : 'bg-gray-200'}`} />
                )}
                <button onClick={() => scrollTo(node.id)}
                  className={`relative z-10 shrink-0 w-[26px] h-[26px] rounded-full flex items-center justify-center text-[10px] font-bold border transition-all cursor-pointer ${
                    isCompleted(node.id) ? 'bg-gray-800 border-gray-800 text-white' : isActive(node.id) ? 'bg-white border-gray-800 text-gray-800 shadow-sm' : 'bg-white border-gray-200 text-gray-300'}`}>
                  {isCompleted(node.id) ? '✓' : node.num}
                </button>
                <button onClick={() => scrollTo(node.id)} className={`text-left pb-5 ${i === nodes.length - 1 ? 'pb-0' : ''}`}>
                  <p className={`text-xs font-bold leading-tight ${isCompleted(node.id) ? 'text-gray-800' : isActive(node.id) ? 'text-gray-800' : 'text-gray-300'}`}>{node.label}</p>
                  <p className={`text-[9px] mt-0.5 ${isCompleted(node.id) ? 'text-gray-400' : isActive(node.id) ? 'text-gray-500' : 'text-gray-300'}`}>
                    {isActive(node.id) ? '进行中...' : isCompleted(node.id) ? '已完成' : '待执行'}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
        {allDone && (
          <button className="w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs cursor-pointer transition-colors flex items-center justify-center gap-2">
            <Download className="w-3.5 h-3.5" />下载 PDF
          </button>
        )}
      </div>

      {/* Right content — report */}
      <div className="flex-1 space-y-6 overflow-y-auto pr-2">

        {/* Report header card */}
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-6 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">浙江德汇电子陶瓷有限公司</h2>
            <p className="text-xs text-gray-400 mt-1 font-mono">报告日期：2026-05-20 &nbsp;|&nbsp; 数据来源：火炬数据底座、联网检索 &nbsp;|&nbsp; 分析模块：5大模块</p>
          </div>
        </div>

        {/* ===== Module I: 企业概况 ===== */}
        <div ref={overviewRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                <div className="border-b-2 border-gray-800 pb-2 mb-6">
                  <h3 className="text-base font-bold text-gray-900">模块一 · 企业概况</h3>
                </div>
                <blockquote className="border-l-2 border-gray-300 pl-4 text-xs text-gray-500 mb-6">
                  本章基于工商登记数据分析浙江德汇电子陶瓷有限公司的企业基本情况、股权结构、工商变更、融资情况、科创基础、涉诉处罚及基本面风险。该公司成立于2013年7月，主营高性能电子陶瓷及陶瓷电路板研发生产，是国内规模化量产AlN陶瓷电路板的先行企业。
                </blockquote>

                <h4 className="font-bold text-gray-900 mb-3">1.1 企业基本信息</h4>
                <p className="font-bold mb-2">浙江德汇电子陶瓷有限公司</p>
                <div className="text-xs space-y-1 mb-4">
                  <p>统一社会信用代码：91330402074020928A</p>
                  <p>法定代表人：吴震</p>
                  <p>企业状态：在营（开业）企业</p>
                </div>
                <table className="w-full text-xs border-collapse mb-4">
                  <tbody>
                    {[['成立日期','2013-07-18'],['经营期限','2013-07-18 至 2043-07-17'],['注册资本','7,476.5706万元'],['注册地址','浙江省嘉兴市南湖区亚太路778号（嘉兴科技城）9号楼二层北'],['经营范围','电子陶瓷元器件的研发、生产、销售；电子元件及组件的销售；从事进出口业务；软件开发']].map(([k,v]) => (
                      <tr key={k} className="border-b border-gray-100"><td className="py-2 pr-4 text-gray-400 font-medium w-28">{k}</td><td className="py-2 font-medium text-gray-700">{v}</td></tr>
                    ))}
                  </tbody>
                </table>

                <h5 className="text-xs font-bold text-gray-500 mb-2">荣誉信息</h5>
                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">荣誉称号</th><th className="py-1.5 text-left">评价机构</th><th className="py-1.5 text-left">年份</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">国税A级纳税人</td><td className="py-1.5">国家税务总局</td><td className="py-1.5">2024</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">浙江省专精特新中小企业</td><td className="py-1.5">浙江省经信厅</td><td className="py-1.5">2023</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">国家高新技术企业</td><td className="py-1.5">科技部、财政部、税务总局</td><td className="py-1.5">2022</td></tr>
                  </tbody>
                </table>

                <h5 className="text-xs font-bold text-gray-500 mb-2">资质证书</h5>
                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">资质名称</th><th className="py-1.5 text-left">证书编号</th><th className="py-1.5 text-left">有效期</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">国家高新技术企业</td><td className="py-1.5">GR202233007096</td><td className="py-1.5">2022-12-24至2025-12-24</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">质量管理体系认证（ISO9001）</td><td className="py-1.5">00224Q22568R3M</td><td className="py-1.5">2024-05-13至2027-11-12</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">环境管理体系认证</td><td className="py-1.5">00224E34915R1M</td><td className="py-1.5">2024-11-18至2028-04-25</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">职业健康安全管理体系认证</td><td className="py-1.5">00223S21232R0M</td><td className="py-1.5">2023-04-23至2026-04-22</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">能源管理体系认证</td><td className="py-1.5">056225EN</td><td className="py-1.5">2025-07-16至2028-07-15</td></tr>
                  </tbody>
                </table>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.2 股权结构</h4>
                <table className="w-full text-xs border-collapse mb-3">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">指标</th><th className="py-1.5 text-left">数据</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">股东总数</td><td className="py-1.5">17</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">Top3合计持股比例</td><td className="py-1.5">63.63%</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">自然人股东数</td><td className="py-1.5">3</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">企业法人股东数</td><td className="py-1.5">12</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">投资机构数</td><td className="py-1.5">2</td></tr>
                  </tbody>
                </table>

                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">股东名称</th><th className="py-1.5 text-left">类型</th><th className="py-1.5 text-right">认缴出资额</th><th className="py-1.5 text-right">出资比例</th></tr></thead>
                  <tbody>
                    {[
                      ['北京阿睿斯科技有限公司','企业法人','3,120.08万元','41.73%'],
                      ['嘉兴芯汇投资合伙企业（有限合伙）','企业法人','1,000.00万元','13.38%'],
                      ['陈伟强','自然人股东','637.54万元','8.53%'],
                      ['绍兴水木湾创新产业股权投资中心','企业法人','418.46万元','5.60%'],
                      ['北京小米智造股权投资基金合伙企业','企业法人','418.46万元','5.60%'],
                      ['国投（广东）科技成果转化创业投资基金','企业法人','418.46万元','5.60%'],
                    ].map(([name,type,amount,pct]) => (
                      <tr key={name} className="border-b border-gray-100"><td className="py-1.5">{name}</td><td className="py-1.5 text-gray-500">{type}</td><td className="py-1.5 text-right">{amount}</td><td className="py-1.5 text-right font-medium">{pct}</td></tr>
                    ))}
                  </tbody>
                </table>

                <blockquote className="border-l-2 border-gray-300 pl-4 text-xs text-gray-500">
                  <p className="font-bold text-gray-600 mb-1">实控人分析</p>
                  公司实际控制人为北京阿睿斯科技有限公司（持股41.73%），其母公司为北京信汇科技有限公司。股权结构呈现"一大带多小"特征，有利于决策效率但需防范一股独大风险。
                </blockquote>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.3 工商变更记录</h4>
                <table className="w-full text-xs border-collapse mb-3">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">变更时间</th><th className="py-1.5 text-left">事项</th><th className="py-1.5 text-left">概要</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2023-08-08</td><td className="py-1.5">关键变更</td><td className="py-1.5">完成新一轮融资，注册资本增至7476.57万元，新增13家投资机构股东</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2021-05-18</td><td className="py-1.5">关键变更</td><td className="py-1.5">企业类型变更，引入多家机构股东</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2018-08-02</td><td className="py-1.5">负责人变更</td><td className="py-1.5">法定代表人由陈伟强变更为朱德权</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2013-07-18</td><td className="py-1.5">公司成立</td><td className="py-1.5">初始股东为信汇科技有限公司</td></tr>
                  </tbody>
                </table>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.4 融资情况</h4>
                <table className="w-full text-xs border-collapse mb-2">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">融资轮次</th><th className="py-1.5 text-left">融资日期</th><th className="py-1.5 text-left">融资金额</th><th className="py-1.5 text-left">投资方</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">股权融资</td><td className="py-1.5">2019-01-01</td><td className="py-1.5">未透露</td><td className="py-1.5">华耀资本</td></tr>
                  </tbody>
                </table>
                <p className="text-xs text-gray-500">2023年8月大规模增资引入深创投、小米智造、国投创业等多家知名机构，但具体轮次和金额未公开披露。</p>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.5 科创基础</h4>
                <div className="text-xs space-y-1 mb-3">
                  <p>专利总数：93项（发明专利约35项，实用新型约45项，软件著作权0项）</p>
                  <p>注册商标：11项（涵盖印刷电路、半导体器件等类别）</p>
                </div>
                <table className="w-full text-xs border-collapse mb-3">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">专利号</th><th className="py-1.5 text-left">专利名称</th><th className="py-1.5 text-left">类型</th><th className="py-1.5 text-left">法律状态</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-mono">CN202311608998.9</td><td className="py-1.5">真空热压钎焊陶瓷覆铜板的制备方法</td><td className="py-1.5">发明专利</td><td className="py-1.5">实质审查中</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-mono">CN202410246397.6</td><td className="py-1.5">瓷片及其表面处理工艺</td><td className="py-1.5">发明专利</td><td className="py-1.5">实质审查中</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-mono">CN201710737719.7</td><td className="py-1.5">氮化物陶瓷覆铜板图形化方法</td><td className="py-1.5">发明专利</td><td className="py-1.5">有效</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-mono">CN202022737335.5</td><td className="py-1.5">陶瓷覆铜板检测局部放电装置</td><td className="py-1.5">实用新型</td><td className="py-1.5">有效</td></tr>
                  </tbody>
                </table>

                <blockquote className="border-l-2 border-gray-300 pl-4 text-xs text-gray-500">
                  <p className="font-bold text-gray-600 mb-1">科创实力综合评估</p>
                  拥有完整的知识产权布局，专利覆盖陶瓷覆铜板全产业链。核心技术团队以朱德权、黄世东、徐荣军为核心发明人。国内首批规模化量产AlN陶瓷电路板企业，技术先发优势显著。部分核心专利已失效或处于审查状态，软件著作权数量为零，智能化制造有待加强。
                </blockquote>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.6 涉诉及处罚情况</h4>
                <p className="text-xs text-gray-500 mb-2">行政处罚记录：暂无 &nbsp;|&nbsp; 涉诉记录：暂无</p>
                <p className="text-xs text-gray-500">法律风险评估：[低风险] 未查询到行政处罚记录和涉诉案件信息。建议通过中国裁判文书网等渠道补充核实。</p>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">1.7 基本面风险分析</h4>
                <p className="text-xs text-gray-700 mb-2">综合风险评级：[中] &nbsp;|&nbsp; 基本面质量：[高] &nbsp;|&nbsp; 稳定性评级：[中]</p>
                <table className="w-full text-xs border-collapse">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">风险点</th><th className="py-1.5 text-left">类别</th><th className="py-1.5 text-left">等级</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">核心技术人才流失风险</td><td className="py-1.5">经营</td><td className="py-1.5">中</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">关联方技术共享或竞争风险</td><td className="py-1.5">经营</td><td className="py-1.5">中</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">注册资本快速增长资金效率风险</td><td className="py-1.5">融资</td><td className="py-1.5">中</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">下游应用领域市场波动风险</td><td className="py-1.5">经营</td><td className="py-1.5">中</td></tr>
                  </tbody>
                </table>
          </div>
        </div>

              {/* Streaming placeholder after Module I */}
              {visibleModules === 1 && (
                <div className="py-8 text-center">
                  <div className="inline-block w-6 h-6 rounded-full border-2 border-t-gray-800 border-gray-100 animate-spin mr-2 align-middle" />
                  <span className="text-xs text-gray-400">正在生成技术及市场分析...</span>
                </div>
              )}

              {/* ===== Module II: 技术及市场分析 ===== */}
              {visibleModules >= 2 && (
              <div ref={techMarketRef} className="bg-white border rounded-sm overflow-hidden">
                <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                <div className="border-b-2 border-gray-800 pb-2 mb-6">
                  <h3 className="text-base font-bold text-gray-900">模块二 · 技术及市场分析</h3>
                </div>

                <h4 className="font-bold text-gray-900 mb-3">2.1 产品及技术分析</h4>

                <div className="space-y-4 mb-4">
                  {[
                    ['活性金属钎焊氮化硅陶瓷覆铜板 [核心产品]','成长期','3项','面向新能源汽车SiC功率模块的高可靠陶瓷封装基板，强调高抗弯强度、厚铜承载和与SiC芯片烧结银工艺适配。年产144万片产能已建成。'],
                    ['活性金属钎焊氮化铝陶瓷覆铜板 [核心产品]','成长期','3项','以AlN陶瓷为基材的高导热覆铜板，适用于高压大功率电力电子器件，支持不同厚度和表面处理定制。'],
                    ['氧化铝陶瓷覆铜板','成熟期','2项','基于Al₂O₃的DBC覆铜板，兼具绝缘性、载流能力和成本优势，适用于中低功率及高性价比应用。'],
                    ['掺锆氧化铝陶瓷覆铜板','成长期','2项','通过掺锆提升可靠性的DBC陶瓷覆铜板，在成本与可靠性之间形成平衡。'],
                    ['厚膜印刷陶瓷电路板','成熟期','3项','采用厚膜印刷工艺，具备高导热、高绝缘和高可靠性，适配小型化高功率电子产品。'],
                  ].map(([name,stage,patents,desc]) => (
                    <div key={name} className="border rounded-sm p-3">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-xs text-gray-900">{name}</p>
                        <span className="text-[10px] text-gray-400 shrink-0 ml-2">{stage} · {patents}</span>
                      </div>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  ))}
                </div>

                <h5 className="text-xs font-bold text-gray-500 mb-2">核心技术平台</h5>
                <div className="text-xs space-y-1.5 mb-4">
                  <p><strong>活性金属钎焊（AMB）工艺技术</strong>（高难度壁垒）— 国内先进，真空热压烧结、活性钎焊膏配方、界面控制等。</p>
                  <p><strong>陶瓷基板图形化与表面处理技术</strong>（中高壁垒）— 图形化蚀刻、选择性粗化、OSP处理、镀镍镀银等。</p>
                  <p><strong>氮化硅/氮化铝陶瓷材料处理与加工技术</strong>（高难度壁垒）— 陶瓷生胚制备、切割研磨、烧结工艺等。</p>
                  <p><strong>高导热绝缘材料与封装技术</strong>（中高壁垒）— 高导热绝缘树脂组合物、UV LED陶瓷基座封装等。</p>
                </div>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">2.2 行业及市场分析</h4>
                <p className="text-xs text-gray-600 mb-3">行业定位：功率半导体封装材料行业，属于先进陶瓷材料和电子元器件的交叉领域。陶瓷覆铜板是功率半导体模块的关键封装材料。</p>

                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">产品/市场</th><th className="py-1.5 text-left">市场规模</th><th className="py-1.5 text-left">增长率</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">陶瓷基板（整体）</td><td className="py-1.5">2024年全球约85.4亿美元</td><td className="py-1.5">CAGR 4.5%-6.5%</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">Si₃N₄ AMB基板</td><td className="py-1.5">高价值细分赛道，受SiC模块驱动</td><td className="py-1.5">高于行业平均</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">AlN陶瓷覆铜板</td><td className="py-1.5">高导热细分市场，受益新能源</td><td className="py-1.5">高于DBC平均水平</td></tr>
                  </tbody>
                </table>

                <p className="text-xs text-gray-600 mb-1"><strong>竞争格局：</strong>全球市场呈现层次化特征。国际巨头Rogers主导车规级应用，Ferrotec、KCC保持高端竞争力。国内江苏富乐华产能规模领先，公司产品线完整性方面具有优势。</p>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">2.3 技术市场风险</h4>
                <table className="w-full text-xs border-collapse">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">风险类型</th><th className="py-1.5 text-left">风险等级</th><th className="py-1.5 text-left">主要描述</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">政策风险</td><td className="py-1.5">低</td><td className="py-1.5 text-gray-500">受益新能源汽车、SiC/GaN半导体等政策红利</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">市场风险</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">技术路线替代风险、价格竞争、下游需求周期性</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">技术风险</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">SiC/GaN升级要求、核心设备进口依赖、人才流失</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">供应链风险</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">原材料集中度高、核心设备进口、"卡脖子"风险</td></tr>
                  </tbody>
                </table>
            </div>
          </div>
              )}

              {/* Streaming placeholder after Module II */}
              {visibleModules === 2 && (
                <div className="py-8 text-center">
                  <div className="inline-block w-6 h-6 rounded-full border-2 border-t-gray-800 border-gray-100 animate-spin mr-2 align-middle" />
                  <span className="text-xs text-gray-400">正在生成团队分析...</span>
                </div>
              )}

              {/* ===== Module III: 团队分析 ===== */}
              {visibleModules >= 3 && (
              <div ref={teamRef} className="bg-white border rounded-sm overflow-hidden">
                <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                <div className="border-b-2 border-gray-800 pb-2 mb-6">
                  <h3 className="text-base font-bold text-gray-900">模块三 · 团队分析</h3>
                </div>

                <h4 className="font-bold text-gray-900 mb-3">3.1 法人代表分析</h4>
                <p className="text-xs text-gray-600 mb-2">现任法人代表：吴震（2023年8月起），同时担任董事和总经理职务，非自然人股东直接任职，为北京阿睿斯科技有限公司关联方推荐人员。</p>
                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">变更时间</th><th className="py-1.5 text-left">变更前</th><th className="py-1.5 text-left">变更后</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2018-08-02</td><td className="py-1.5">朱德权</td><td className="py-1.5">陈伟强</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2019-07-05</td><td className="py-1.5">朱德权</td><td className="py-1.5">邱强</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">2023-08-08</td><td className="py-1.5">邱强</td><td className="py-1.5">吴震</td></tr>
                  </tbody>
                </table>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">3.2 技术负责人分析</h4>
                <table className="w-full text-xs border-collapse mb-3">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">姓名</th><th className="py-1.5 text-center">出现频次</th><th className="py-1.5 text-center">专利数量</th><th className="py-1.5 text-left">年份跨度</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">黄世东 *</td><td className="py-1.5 text-center">42</td><td className="py-1.5 text-center">42</td><td className="py-1.5">2016-2025</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">徐荣军</td><td className="py-1.5 text-center">19</td><td className="py-1.5 text-center">19</td><td className="py-1.5">2020-2025</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">季玮</td><td className="py-1.5 text-center">15</td><td className="py-1.5 text-center">15</td><td className="py-1.5">2020-2025</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5">王顾峰</td><td className="py-1.5 text-center">12</td><td className="py-1.5 text-center">12</td><td className="py-1.5">2023-2025</td></tr>
                  </tbody>
                </table>
                <p className="text-xs text-gray-500">* 疑似技术负责人黄世东：在42项专利中出现，覆盖2016至2025年全部技术周期，频次显著高于其他发明人。</p>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">3.3 团队稳定性分析</h4>
                <p className="text-xs text-gray-600 mb-2">管理层稳定性：[中等偏下] 2018至2023年间经历多次高管变动。2023年8月重大管理层重组，变执行董事制为董事会制。</p>
                <p className="text-xs text-gray-600 mb-2">技术团队稳定性：[较高] 核心发明人持续活跃，第二梯队贡献稳定并有新成员不断加入。</p>

                <h4 className="font-bold text-gray-900 mb-3 mt-6">3.4 团队风险提示</h4>
                <div className="text-xs space-y-1.5">
                  <p><span className="font-medium">股权人员风险 [中]：</span>股权结构高度分散化，已引入超15家投资方，可能导致决策效率降低。</p>
                  <p><span className="font-medium">技术人员变动风险 [低]：</span>核心团队整体稳定，但需厘清与关联主体（绍兴德汇半导体）的知识产权边界。</p>
                  <p><span className="font-medium">法人变动风险 [中]：</span>2018-2023年内法人变更4次，变动频繁。</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">综合团队风险评级：[中偏高]</p>
            </div>
          </div>
              )}

              {/* Streaming placeholder after Module III */}
              {visibleModules === 3 && (
                <div className="py-8 text-center">
                  <div className="inline-block w-6 h-6 rounded-full border-2 border-t-gray-800 border-gray-100 animate-spin mr-2 align-middle" />
                  <span className="text-xs text-gray-400">正在生成综合评价...</span>
                </div>
              )}

              {/* ===== Module IV: 综合评价 ===== */}
              {visibleModules >= 4 && (
              <div ref={evaluationRef} className="bg-white border rounded-sm overflow-hidden">
                <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                <div className="border-b-2 border-gray-800 pb-2 mb-6">
                  <h3 className="text-base font-bold text-gray-900">模块四 · 综合评价</h3>
                </div>
                <p className="text-xs text-gray-600 mb-3">火炬综合评级：<strong>A级（置信度：中）</strong> | 权重：基本情况25% | 产品技术30% | 市场情况25% | 团队情况20%</p>

                <table className="w-full text-xs border-collapse mb-4">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">维度</th><th className="py-1.5 text-left">评级</th><th className="py-1.5 text-left">依据摘要</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">基本情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">高新技术企业+专精特新，2023年完成股权重组，注册资本规模相对较小</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">产品技术</td><td className="py-1.5">高</td><td className="py-1.5 text-gray-500">93项专利覆盖全产业链，五大核心技术领域，年产144万片产能</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">市场情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">受益新能源汽车SiC增长，但面临价格竞争和较长认证周期</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">团队情况</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">核心团队稳定运行，但技术过度集中于单一人员</td></tr>
                  </tbody>
                </table>

                <h4 className="font-bold text-gray-900 mb-2 mt-4">核心优势</h4>
                <div className="text-xs space-y-1 mb-4">
                  <p>1. 国内领先的技术实力与完整专利布局，覆盖五大核心技术领域</p>
                  <p>2. 完整的产品线布局（五大系列）与规模化产能（年产144万片）</p>
                  <p>3. 高成长性赛道：功率半导体封装材料受益新能源汽车、SiC等高速增长</p>
                  <p>4. 多元化股东背景：引入小米、深创投、国投等提供产业和资本支持</p>
                  <p>5. 完善的管理体系认证与良好合规记录</p>
                </div>

                <h4 className="font-bold text-gray-900 mb-2 mt-4">核心劣势</h4>
                <div className="text-xs space-y-1 mb-4">
                  <p>1. [中] 核心技术团队依赖风险：黄世东占专利65%，单点故障风险</p>
                  <p>2. [中] 供应链关键环节依赖：高端粉体和设备依赖进口</p>
                  <p>3. [中] 股权分散化：前三大股东合计63.63%，机构退出预期</p>
                  <p>4. [中] 品牌影响力差距：车规级市场较国际龙头仍有差距</p>
                  <p>5. [低] 融资历史较短，财务数据透明度不足</p>
                </div>
            </div>
          </div>
              )}

              {/* Streaming placeholder after Module IV */}
              {visibleModules === 4 && (
                <div className="py-8 text-center">
                  <div className="inline-block w-6 h-6 rounded-full border-2 border-t-gray-800 border-gray-100 animate-spin mr-2 align-middle" />
                  <span className="text-xs text-gray-400">正在生成待办清单...</span>
                </div>
              )}

              {/* ===== Module V: 待办清单 ===== */}
              {visibleModules >= 5 && (
              <div ref={checklistRef} className="bg-white border rounded-sm overflow-hidden">
                <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
                <div className="border-b-2 border-gray-800 pb-2 mb-6">
                  <h3 className="text-base font-bold text-gray-900">模块五 · 待办清单</h3>
                </div>
                <p className="text-xs text-gray-500 mb-4">核心核实项 8项 | 重要核实项 6项 | 一般核实项 4项 | 补充财务数据 8项 | 补充BP数据 6项</p>

                <h4 className="font-bold text-gray-900 mb-2">第一优先级行动</h4>
                <div className="text-xs space-y-1.5 mb-4">
                  <p className="flex items-start gap-2"><input type="checkbox" className="mt-0.5 shrink-0" />补充近三年财务报表（资产负债表、利润表、现金流量表）及审计报告</p>
                  <p className="flex items-start gap-2"><input type="checkbox" className="mt-0.5 shrink-0" />核实核心技术人员黄世东、徐荣军、季玮的持股情况和劳动合同期限</p>
                  <p className="flex items-start gap-2"><input type="checkbox" className="mt-0.5 shrink-0" />获取2023年股权融资详细条款（融资金额、估值、投资方权益）</p>
                  <p className="flex items-start gap-2"><input type="checkbox" className="mt-0.5 shrink-0" />核查关联方（北京信汇科技、北京阿睿斯科技、绍兴德汇半导体）业务往来</p>
                  <p className="flex items-start gap-2"><input type="checkbox" className="mt-0.5 shrink-0" />验证93项专利的有效状态和共有专利的权属安排</p>
                </div>

                <h4 className="font-bold text-gray-900 mb-2 mt-4">补充财务数据</h4>
                <div className="text-xs space-y-1.5 mb-4">
                  <p>[核心] 近三年经审计财务报表（资产负债表、利润表、现金流量表）</p>
                  <p>[核心] 实缴资本证明（验资报告或银行入账凭证）</p>
                  <p>[核心] 2023年股权融资详细协议（增资扩股协议、股东协议、投资条款清单）</p>
                  <p>[核心] 近两年银行流水及贷款明细</p>
                  <p>[核心] 近两年主营业务收入成本明细（按产品分类）</p>
                  <p>[重要] 近两年应收账款明细及账龄分析</p>
                  <p>[重要] 近两年研发费用明细</p>
                  <p>[重要] 完税证明及税收优惠批复</p>
                </div>

                <h4 className="font-bold text-gray-900 mb-2 mt-4">补充BP数据</h4>
                <div className="text-xs space-y-1.5 mb-4">
                  <p>[核心] 公司章程及修正案（股权结构、股东权利、决策机制）</p>
                  <p>[核心] 核心技术团队劳动合同及竞业限制协议</p>
                  <p>[核心] 93项专利的证书、缴费凭证、登记簿副本</p>
                  <p>[核心] 与绍兴德汇半导体的关联协议（共有专利、业务分工、同业竞争承诺）</p>
                  <p>[重要] 核心供应商名单及供货协议（AlN/Si₃N₄粉体、真空烧结炉）</p>
                  <p>[重要] 车规级客户认证进度报告</p>
                </div>

                <h4 className="font-bold text-gray-900 mb-2 mt-4">风险点核实清单</h4>
                <table className="w-full text-xs border-collapse">
                  <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">风险项</th><th className="py-1.5 text-left">等级</th><th className="py-1.5 text-left">需核实事项</th></tr></thead>
                  <tbody>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">核心技术团队依赖</td><td className="py-1.5">高</td><td className="py-1.5 text-gray-500">黄世东占65%专利，是否存在单点故障；团队利益绑定机制</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">供应链安全</td><td className="py-1.5">高</td><td className="py-1.5 text-gray-500">AlN/Si₃N₄粉体替代可行性；核心进口设备依赖程度</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">关联交易依赖</td><td className="py-1.5">高</td><td className="py-1.5 text-gray-500">与北京信汇等关联方业务规模及定价独立性</td></tr>
                    <tr className="border-b border-gray-100"><td className="py-1.5 font-medium">股权结构稳定性</td><td className="py-1.5">中</td><td className="py-1.5 text-gray-500">15家投资机构退出预期；控制权争夺隐患</td></tr>
                  </tbody>
                </table>
          </div>
        </div>
              )}

            {/* Footer save bar — only when all done */}
            {allDone && (
            <div className="border-t bg-gray-50/80 px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs text-gray-400 font-medium">保存/导出报告：</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {['Word','PDF','PPT','Excel','HTML','图片'].map(fmt => {
                  const sel = selectedFormats.includes(fmt);
                  return (
                    <button key={fmt} onClick={() => toggleFormat(fmt)}
                      className={`px-3 py-1.5 border rounded text-xs font-medium cursor-pointer transition-colors ${sel ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-700'}`}>{fmt}</button>
                  );
                })}
                <span className="text-gray-200 mx-1">|</span>
                <button className="px-3 py-1.5 bg-white border rounded text-xs text-gray-500 hover:border-gray-400 cursor-pointer">分享链接</button>
                <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-900 text-white rounded text-xs font-medium cursor-pointer transition-colors">开始下载</button>
              </div>
            </div>
            )}
      </div>

      {/* Right Assistant Panel — Report Helper (Beta) */}
      <div className="w-[260px] shrink-0 space-y-4 sticky top-6 self-start">
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50/50">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <span>火炬AI报告助手</span>
              <span className="text-[9px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded-full font-medium">beta</span>
            </h3>
            <p className="text-[10px] text-gray-400 mt-0.5">基于报告内容，可提问或修改</p>
          </div>

          <div className="p-4 space-y-4">
            {/* Quick Commands */}
            <div>
              <p className="text-xs font-bold text-gray-800 mb-1">快捷提问</p>
              <p className="text-[10px] text-gray-400 mb-2">选择要修改的文本段落</p>
              <div className="space-y-1.5">
                {['生成摘要', '数据解读', '添加建议'].map(cmd => (
                  <div key={cmd} className="px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-600 hover:border-gray-400 hover:bg-gray-50 cursor-pointer transition-colors">{cmd}</div>
                ))}
              </div>
            </div>

            {/* Edit Tools */}
            <div>
              <p className="text-xs font-bold text-gray-800 mb-1">修改工具</p>
              <p className="text-[10px] text-gray-400 mb-2">择要修改的文本 | 或直接输入文本和指令</p>
              <div className="space-y-1.5">
                {['润色段落', '内容简化', '内容增强'].map(tool => (
                  <div key={tool} className="px-3 py-2 border border-gray-200 rounded-lg text-xs text-gray-600 hover:border-gray-400 hover:bg-gray-50 cursor-pointer transition-colors">{tool}</div>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="pt-4 border-t border-gray-100">
              <div className="relative">
                <textarea placeholder="输入任何问题..." rows={3}
                  className="w-full px-3 py-2.5 pr-20 border border-gray-200 rounded-lg text-xs text-gray-700 placeholder:text-gray-400 focus:outline-hidden focus:border-gray-400 resize-none" />
                <div className="absolute right-1.5 bottom-1.5 flex items-center gap-1">
                  <button className="w-7 h-7 border border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400 hover:border-gray-500 hover:text-gray-600 cursor-pointer transition-colors">
                    <span className="text-sm font-light leading-none">+</span>
                  </button>
                  <button className="w-7 h-7 bg-gray-800 text-white rounded flex items-center justify-center cursor-pointer">
                    <span className="text-[10px]">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
