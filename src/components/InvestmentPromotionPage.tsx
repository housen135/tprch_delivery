/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Investment Promotion (招商) Page
 * Content based on: 杭州市余杭区高端装备产业链发展分析与招商缺口报告
 */

import React, { useState, useEffect, useRef } from 'react';
import { Download } from 'lucide-react';

type StepId = 'overview' | 'chain_analysis' | 'gap_analysis' | 'target_list' | 'recommendations';

interface InvestmentPromotionPageProps {
  onNavigate?: (page: string) => void;
}

export function InvestmentPromotionPage({ onNavigate }: InvestmentPromotionPageProps) {
  const [visibleModules, setVisibleModules] = useState<number>(1);
  const overviewRef = useRef<HTMLDivElement>(null);
  const chainRef = useRef<HTMLDivElement>(null);
  const gapRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<HTMLDivElement>(null);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const toggleFormat = (fmt: string) => setSelectedFormats(prev => prev.includes(fmt) ? prev.filter(f => f !== fmt) : [...prev, fmt]);
  const [filterLevel, setFilterLevel] = useState<1 | 2 | 3 | null>(null);
  const [listLevel, setListLevel] = useState<1 | 2 | null>(null);
  const [activeRec, setActiveRec] = useState<number | null>(null);
  const [hiddenRecs, setHiddenRecs] = useState<Set<number>>(new Set());

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    [2, 3, 4, 5].forEach(i => timers.push(setTimeout(() => setVisibleModules(i), (i - 1) * 4000)));
    return () => timers.forEach(clearTimeout);
  }, []);

  const nodes = [
    { id: 'overview' as StepId, num: '01', label: '产业发展基础' },
    { id: 'chain_analysis' as StepId, num: '02', label: '产业链现状分析' },
    { id: 'gap_analysis' as StepId, num: '03', label: '缺口与招商方向' },
    { id: 'target_list' as StepId, num: '04', label: '发展建议与路径' },
    { id: 'recommendations' as StepId, num: '05', label: '标杆案例与对标' },
  ];
  const allDone = visibleModules >= 5;
  const isCompleted = (id: StepId) => nodes.findIndex(n => n.id === id) < visibleModules - 1;
  const isActive = (id: StepId) => nodes.findIndex(n => n.id === id) === visibleModules - 1 && visibleModules < 5;

  const scrollTo = (id: StepId) => {
    const refs: Record<StepId, React.RefObject<HTMLDivElement | null>> = {
      overview: overviewRef, chain_analysis: chainRef, gap_analysis: gapRef, target_list: targetRef, recommendations: recRef,
    };
    refs[id]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const placeholder = (text: string) => (
    <div className="py-8 text-center"><div className="inline-block w-6 h-6 rounded-full border-2 border-t-purple-700 border-purple-200 animate-spin mr-2 align-middle" /><span className="text-xs text-gray-400">{text}</span></div>
  );

  return (
    <div className="w-full mx-auto p-6 flex gap-5 bg-white h-full">
      {/* Left: flow chart */}
      <div className="w-[180px] shrink-0 space-y-4 sticky top-6 self-start">
        <div className="bg-white border rounded-sm p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-4 pb-3 border-b">分析流程</h3>
          <div className="mb-4">
            <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span>生成进度</span><span>{Math.round(visibleModules / 5 * 100)}%</span></div>
            <div className="w-full h-1 bg-gray-100 rounded overflow-hidden"><div className="h-full bg-gradient-to-r from-purple-800 to-rose-700 transition-all duration-700" style={{ width: `${visibleModules / 5 * 100}%` }} /></div>
          </div>
          <div className="relative">
            {nodes.map((node, i) => (
              <div key={node.id} className="relative flex gap-3">
                {i < nodes.length - 1 && (
                  <div className={`absolute left-[13px] top-7 w-px h-[calc(100%-4px)] ${isCompleted(node.id) && isCompleted(nodes[i+1].id) ? 'bg-purple-600' : isActive(node.id) ? 'bg-purple-500' : 'bg-gray-200'}`} />
                )}
                <button onClick={() => scrollTo(node.id)}
                  className={`relative z-10 shrink-0 w-[26px] h-[26px] rounded-full flex items-center justify-center text-[10px] font-bold border transition-all cursor-pointer ${
                    isCompleted(node.id) ? 'bg-purple-800 border-purple-700 text-white' : isActive(node.id) ? 'bg-white border-purple-700 text-purple-700 shadow-sm' : 'bg-white border-gray-200 text-gray-300'}`}>
                  {isCompleted(node.id) ? '✓' : node.num}
                </button>
                <button onClick={() => scrollTo(node.id)} className={`text-left pb-5 ${i === nodes.length - 1 ? 'pb-0' : ''}`}>
                  <p className={`text-xs font-bold leading-tight ${isCompleted(node.id) ? 'text-purple-900' : isActive(node.id) ? 'text-purple-800' : 'text-gray-300'}`}>{node.label}</p>
                  <p className={`text-[9px] mt-0.5 ${isCompleted(node.id) ? 'text-gray-400' : isActive(node.id) ? 'text-purple-600' : 'text-gray-300'}`}>
                    {isActive(node.id) ? '进行中...' : isCompleted(node.id) ? '已完成' : '待执行'}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
        {allDone && (
          <button className="w-full py-2.5 bg-gradient-to-r from-purple-800 to-rose-700 hover:from-purple-900 hover:to-rose-800 text-white font-bold text-xs cursor-pointer transition-all flex items-center justify-center gap-2 rounded-sm">
            <Download className="w-3.5 h-3.5" />下载 PDF
          </button>
        )}

        {/* 继续为您推荐 */}
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50/50">
            <h3 className="text-xs font-bold text-gray-900">继续为您推荐</h3>
          </div>
          <div className="p-3 space-y-1.5">
            {[
              '高端装备制造产业链招引清单',
              '高端装备制造企业招商策略与方案',
              '产业链薄弱环节技术引进机会分析',
            ].map((item, i) => (
              hiddenRecs.has(i) ? null : (
              <div key={i} onClick={() => { setActiveRec(activeRec === i ? null : i); setHiddenRecs(prev => new Set(prev).add(i)); }}
                className={`px-3 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${activeRec === i ? 'text-purple-700 bg-purple-100' : 'text-gray-700 hover:text-purple-700'}`}>
                {i + 1}. {item}
              </div>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Center: report */}
      <div className="flex-1 space-y-6 overflow-y-auto pr-2">
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-purple-800 to-rose-700">
            <h2 className="text-xl font-bold text-white">杭州市余杭区高端装备产业链发展分析与招商缺口报告</h2>
            <p className="text-xs text-purple-200 mt-1 font-mono">编制时间：2026年6月 &nbsp;|&nbsp; 数据来源：火炬数据底座</p>
          </div>
        </div>

        {/* Module I */}
        <div ref={overviewRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅰ</div>
              <h3 className="text-base font-bold text-gray-900">产业发展基础与政策环境</h3>
            </div>

            <h4 className="font-bold text-gray-900 mb-3">1.1 经济总量与产业地位</h4>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              2025年，余杭区实现地区生产总值3568.03亿元，总量位居全省第一，同比增长6.1%，增速全市第一。数字经济核心产业增加值2434.9亿元，增长8.7%，占GDP比重高达68.2%。
            </p>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              三次产业结构呈"1.3:9.3:89.4"格局，第二产业增加值仅为332.05亿元。"软强硬弱"构成余杭产业基本特征。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">1.2 高端装备制造业定位</h4>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              根据杭州市高端装备产业布局规划，余杭区被确定为500亿级重点发展区。具体定位包括：机器人、增材制造重点发展区，以及节能与新能源汽车重点发展区。
            </p>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              在余杭区"296X"先进制造业集群培育体系中，高端装备属于"材高生智"优势新兴产业板块，与新材料、具身智能机器人、生物医药并列为四大优势方向。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">1.3 专项产业政策体系</h4>
            <div className="text-xs text-gray-600 mb-4 space-y-2">
              <div className="p-3 bg-purple-100/50 border border-purple-200 rounded-lg"><strong>《余杭区关于全面推进科技创新和产业创新深度融合的实施方案（2025-2027）》</strong>：到2027年高新技术企业数达3500家、科技型中小企业数达7500家。重点招引高成长性"链主型"企业。</div>
              <div className="p-3 bg-purple-100/50 border border-purple-200 rounded-lg"><strong>《关于推动经济高质量发展的若干政策（2025年版）》</strong>：区财政预算安排35.33亿元支持五大产业生态圈发展。对国家级企业技术中心给予最高500万元奖励。</div>
              <div className="p-3 bg-purple-100/50 border border-purple-200 rounded-lg"><strong>"黄金68条"产业政策</strong>：机器人领域企业年度主营收入达1亿元以上，一次性最高500万元奖励。每年确定不少于80个境内外重点支持展会。</div>
              <div className="p-3 bg-purple-100/50 border border-purple-200 rounded-lg"><strong>"机器人15条"专项政策</strong>：强化产业链对接与场景开放。目前全区已集聚机器人相关企业119家。</div>
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">1.4 产业基金体系</h4>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              截至2025年5月，产业基金与中金资本、君联资本等头部机构合作设立子基金59支，总规模580.40亿元，区政府认缴74.23亿元，撬动社会资本杠杆效果显著。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">1.5 面临的核心挑战</h4>
            <div className="text-xs text-gray-600 space-y-1.5 mb-4">
              <p>• 土地要素成本高企：工业用地二级市场500万元/亩，部分800万元/亩，远高于周边地区200万元/亩。</p>
              <p>• 制造业固投不足：三产比重持续走高，制造业固定资产投资项目相对缺乏。</p>
              <p>• 生产性服务业配套不足：机构数量仅为苏州工业园区的58%。</p>
              <p>• "总部在余杭、制造在外地"：区内制造业百强中超半数已将生产基地布局在外地。</p>
            </div>
          </div>
        </div>

        {visibleModules === 1 && placeholder('正在生成产业链现状分析...')}

        {/* Module II */}
        {visibleModules >= 2 && (
        <div ref={chainRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅱ</div>
              <h3 className="text-base font-bold text-gray-900">产业链现状分析</h3>
            </div>

            <h4 className="font-bold text-gray-900 mb-3">2.1 整体规模与结构</h4>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              2025年，规上工业增加值同比增长6.1%，创近年新高。装备制造业增加值增长7.5%，战略性新兴产业增加值增长8.9%。新增国家级专精特新"小巨人"企业26家，新认定国际国内首台（套）装备7个，均为全省第一。新增省专精特新中小企业158家，全市第一。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">2.2 核心产业链与代表企业</h4>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              余杭区高端装备产业链已形成<strong>"链主引领+专精特新支撑+前沿突破驱动"</strong>的三层结构。
            </p>

            <div className="space-y-3 mb-4">
              <div className="p-4 bg-purple-100 border border-purple-200 rounded-lg text-xs">
                <p className="font-bold text-purple-900 mb-2">新装备制造产业链</p>
                <p className="text-gray-600 mb-1">以<strong>南方泵业</strong>为链主，东辰智能、优尼克、优稳自动化等为关键支撑。南方泵业扎根余杭30余年，集成IOT、MES、AGV等技术构建全链条数字化管理体系，获评国家级制造业单项冠军。</p>
                <p className="text-gray-600 mb-1"><strong>瑞银电子</strong>在余杭经开区投资约5亿元建设的先进数智化绿色制造基地已投产，达产后年均营收有望超过8亿元。</p>
                <p className="text-gray-600"><strong>东辰智能</strong>凭借特种阀门实现关键装置国产替代，成长为国家级专精特新"小巨人"。</p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-xs">
                <p className="font-bold text-blue-700 mb-2">机器人产业链</p>
                <p className="text-gray-600 mb-1">全区集聚机器人相关企业119家，专精特新"小巨人"企业29家，2025年前三季度实现营收105亿元。</p>
                <p className="text-gray-600 mb-1"><strong>申昊科技</strong>：配电房轮式巡检机器人入选省级高端装备供给清单，与四足机器人领军企业云深处科技达成战略合作。</p>
                <p className="text-gray-600 mb-1"><strong>蓝芯科技</strong>：推出全球首款纯视觉人形机器人VersaBot，集成3D视觉导航、避障、抓取等高精尖技术。</p>
                <p className="text-gray-600 mb-1"><strong>曦诺未来</strong>：全球首款全自研量产高自由度腱绳传动灵巧手，成立一年内完成超亿元天使轮融资。</p>
                <p className="text-gray-600">2025年12月，浙江省机器人行业发展大会在余杭举办，中国康养机器人协同创新平台、杭州市具身智能机器人创新中心等正式揭牌。全省首个"机器人学校"同步启动建设。</p>
              </div>

              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg text-xs">
                <p className="font-bold text-emerald-700 mb-2">智能网联汽车产业链</p>
                <p className="text-gray-600 mb-1">以<strong>杭州比亚迪</strong>为龙头，每年数千辆新能源纯电动客车销往欧美、日韩。</p>
                <p className="text-gray-600 mb-1"><strong>晶能微电子</strong>（吉利科技旗下）：聚焦车规级SiC功率半导体，连续多月交付量超万套，为极氪全系提供"动力芯"。</p>
                <p className="text-gray-600"><strong>卡涞科技</strong>：复合装甲电池包底护板在欧洲整车厂量产应用，较传统方案重量减轻约50%。</p>
              </div>

              <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg text-xs">
                <p className="font-bold text-amber-700 mb-2">仪器仪表与精密装备产业链</p>
                <p className="text-gray-600 mb-1"><strong>思看科技</strong>：余杭区2025年首家A股上市企业，国内第一家便携式三维检测设备企业，服务客户包括中国商飞、宁德时代、宝马、特斯拉等。</p>
                <p className="text-gray-600 mb-1"><strong>微光电子</strong>：工信部制造业单项冠军示范企业，专业从事电机、风机、机器人与自动化装备。</p>
                <p className="text-gray-600"><strong>集智机电</strong>：国内首家主营全自动平衡机产品的A股上市企业，产品广泛应用于航空航天等领域。</p>
              </div>
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">2.3 空间布局</h4>
            <p className="text-xs text-gray-600 mb-2 leading-relaxed">
              形成<strong>"一核引领、多点支撑"</strong>空间布局：核心承载区——浙江余杭经济开发区（规划34.6平方公里），2025年规上工业总产值225.09亿元。重要拓展区包括良渚新城（2025年94个项目集中签约，总投资124亿元）和未来科技城。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">2.4 科技创新支撑</h4>
            <p className="text-xs text-gray-600 mb-2 leading-relaxed">
              拥有之江实验室、良渚实验室、湖畔实验室、天目山实验室等四大省实验室及超重力大科学装置。已完成778家规上工业企业数字化1.0改造，规上工业企业数字化改造率达100%。新增省级未来工厂2家、试点2家，均为全省第一。
            </p>
          </div>
        </div>
        )}

        {visibleModules === 2 && placeholder('正在生成招商缺口分析...')}

        {/* Module III */}
        {visibleModules >= 3 && (
        <div ref={gapRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅲ</div>
              <h3 className="text-base font-bold text-gray-900">产业链缺口分析与招商方向</h3>
            </div>

            <h4 className="font-bold text-gray-900 mb-3">3.1 杭州市域竞争格局</h4>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              千亿级核心发展区：滨江区、萧山区、钱塘区等。余杭区为500亿级重点发展区，在机器人、智能网联汽车、仪器仪表等领域形成差异化优势。
            </p>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">3.2 产业链核心短板</h4>
            <div className="text-xs text-gray-600 space-y-1.5 mb-4">
              <p>（1）工业规模体量不足：第二产业增加值仅332.05亿元，与数字经济核心产业增加值2434.9亿元反差巨大。</p>
              <p>（2）"链主型"企业数量有限：除杭州比亚迪、南方泵业等少数龙头企业外，细分赛道链主偏少。</p>
              <p>（3）关键核心部件配套依赖外部：精密减速器、伺服电机、高端传感器等领域区内配套企业较少。</p>
              <p>（4）制造环节空心化：超半数制造业百强企业已将生产基地布局在外地。</p>
              <p>（5）智能制造系统集成能力有待提升：智能工厂整体解决方案提供商较少。</p>
              <p>（6）创新创业载体有待完善：精密制造类中试平台、概念验证中心建设不足。</p>
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">3.3 七大招商重点方向</h4>
            <div className="space-y-2 mb-4">
              {[
                { dir: '方向一：高端工业传感器与精密检测装备', gap: '工业级传感器芯片设计制造、MEMS传感器封测等上游环节存在短板', target: '苏州敏芯微电子、歌尔微电子等' },
                { dir: '方向二：工业机器人核心部件', gap: '机器人减速器（RV/谐波）、高性能伺服电机与驱动器对外依赖度较高', target: '绿的谐波、埃斯顿、汇川技术等' },
                { dir: '方向三：新能源汽车电控系统与智能网联装备', gap: '汽车电控系统集成、智能座舱域控制器、车载计算平台等中游环节需强化', target: '电控系统集成商、智能座舱方案企业' },
                { dir: '方向四：高端数控机床与智能加工装备', gap: '当前余杭区在该领域基本处于空白状态，亟需填补产业链核心环节', target: '科德数控、海天精工、创世纪等' },
                { dir: '方向五：航空零部件及低空经济装备', gap: '余杭区已入选全省首批低空经济"先飞区"，航空级碳纤维复合材料等配套产业需落地', target: '无人机飞控系统、航空级复合材料企业' },
                { dir: '方向六：工业自动化控制系统及智能制造方案', gap: 'PLC/DCS制造商、工业软件开发商、智能工厂整体方案提供商有待引进', target: '工业软件开发商、智能工厂解决方案商' },
                { dir: '方向七：传感器下游——高端检测装备系统集成', gap: '产线级检测系统集成能力企业较少', target: '矩子科技、天准科技、奥普特等' },
              ].map((item, i) => (
                <div key={i} className="p-3 bg-purple-200/60 border border-purple-200 rounded-lg text-xs">
                  <p className="font-bold text-purple-900">{item.dir}</p>
                  <p className="text-gray-500 mt-0.5"><span className="text-amber-600 font-medium">缺口：</span>{item.gap}</p>
                  <p className="text-gray-500"><span className="text-emerald-600 font-medium">目标：</span>{item.target}</p>
                </div>
              ))}
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">3.4 招商策略建议</h4>
            <div className="text-xs text-gray-600 space-y-2 mb-4">
              <p><strong>（1）深化产业链精准招商：</strong>绘制高端装备招商图谱，锁定100家以上重点目标企业库，实行"一企一策"精准对接。</p>
              <p><strong>（2）完善"基金+招商"联动机制：</strong>发挥总规模580亿元产业基金杠杆作用，探索设立高端装备专项子基金。</p>
              <p><strong>（3）以技术创新协同吸引制造业"归巢"：</strong>依托四大省实验室和浙江大学资源，为回归企业提供联合研发与中试支持。</p>
              <p><strong>（4）优化空间与要素保障：</strong>探索工业用地弹性年期出让、先租后让等多种供地模式，降低土地要素成本。</p>
              <p><strong>（5）补齐生产性服务业短板：</strong>引入国际认证机构、产业中试平台、检验检测中心等专业服务机构。</p>
              <p><strong>（6）强化海外精准招商：</strong>聚焦日本（机器人及精密制造）、德国（高端装备与智能制造）、以色列（传感器）等目标国家。</p>
            </div>
          </div>
        </div>
        )}

        {visibleModules === 3 && placeholder('正在生成发展建议...')}

        {/* Module IV */}
        {visibleModules >= 4 && (
        <div ref={targetRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅳ</div>
              <h3 className="text-base font-bold text-gray-900">发展建议与实施路径</h3>
            </div>

            <h4 className="font-bold text-gray-900 mb-3">4.1 发展目标</h4>
            <div className="text-xs text-gray-600 space-y-2 mb-4">
              <div className="p-3 bg-purple-100 border border-purple-200 rounded-lg">
                <p className="font-bold text-purple-900 mb-1">短期目标（2026—2027年）</p>
                <p>高端装备制造业增加值年均增长12%以上，培育2-3家全国影响力"链主型"企业，累计招引亿元以上高端装备项目30个，制造业投资年均增长15%。</p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="font-bold text-blue-700 mb-1">中期目标（2026—2030年）</p>
                <p>高端装备制造业产值达500亿元量级，建成3—5个省级以上创新平台，形成机器人、新能源汽车零部件、智能检测装备三大百亿级产业集群，力争晋升千亿级核心发展区。</p>
              </div>
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">4.2 实施路径</h4>
            <div className="space-y-3 text-xs">
              <div className="p-4 bg-purple-100 border border-purple-200 rounded-lg">
                <p className="font-bold text-purple-900 mb-2">4.2.1 强化"链主"引领，打造产业集群</p>
                <p className="text-gray-600 mb-1">• 做大做强现有链主：支持南方泵业向智能制造系统解决方案供应商转型；支持比亚迪扩大在余产能。</p>
                <p className="text-gray-600 mb-1">• 加快培育新链主：重点扶持思看科技、申昊科技等高成长企业，实施"雄鹰行动""鲲鹏计划"。</p>
                <p className="text-gray-600">• 构建创新联合体：建立链主企业牵头、高校和科研机构参加的创新联合体。</p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="font-bold text-blue-700 mb-2">4.2.2 推动智能制造全面升级</p>
                <p className="text-gray-600 mb-1">• 深化"AI+制造"融合：推动AI与高端装备研发、生产、运维全环节深度融合。深化"1+3+X"未来产业体系。</p>
                <p className="text-gray-600 mb-1">• 完善未来工厂梯队建设：构建"智造单元—数字化生产线—数字化车间—智能工厂—未来工厂"梯度体系。</p>
                <p className="text-gray-600">• 建设产业数据平台：为中小企业提供标准化、低成本的数字化转型方案。</p>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                <p className="font-bold text-emerald-700 mb-2">4.2.3 打造高层次创新生态</p>
                <p className="text-gray-600 mb-1">• 充分发挥四大省实验室科研资源优势，协同浙江大学先进电气装备创新中心等平台开展前沿技术攻关。</p>
                <p className="text-gray-600 mb-1">• 建设概念验证中心和中试熟化基地，打通科技成果转化"最后一公里"。</p>
                <p className="text-gray-600">• 构建产业人才高地：深化"产业博士"派驻机制，推进卓越工程师实践基地建设。</p>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg">
                <p className="font-bold text-amber-700 mb-2">4.2.4 扩大开放合作 & 完善要素保障</p>
                <p className="text-gray-600 mb-1">• 融入长三角一体化，加强与上海、苏州、南京等高端装备产业高地联动。</p>
                <p className="text-gray-600 mb-1">• 持续推进工业用地有机更新，建立"土地—项目"双选平台。</p>
                <p className="text-gray-600">• 对重点招引"链主"企业实行"一企一方案"，全力推动"总部在余杭、制造在余杭"。</p>
              </div>
            </div>
          </div>
        </div>
        )}

        {visibleModules === 4 && placeholder('正在生成标杆案例分析...')}

        {/* Module V */}
        {visibleModules >= 5 && (
        <div ref={recRef} className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅴ</div>
              <h3 className="text-base font-bold text-gray-900">标杆案例与对标分析</h3>
            </div>

            <h4 className="font-bold text-gray-900 mb-3">5.1 余杭区典型案例</h4>
            <div className="space-y-3 mb-4">
              <div className="p-4 bg-purple-100 border border-purple-200 rounded-lg text-xs">
                <p className="font-bold text-purple-900 mb-1">案例一：华光新材——传统制造向智能制造升级</p>
                <p className="text-gray-600">国家制造业单项冠军示范企业。2025年投用的绿色钎焊材料智能制造车间实现自动化率提升75%、生产周期缩短30%，验证了传统装备企业通过数字化改造挖掘增量价值的路径。</p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-xs">
                <p className="font-bold text-blue-700 mb-1">案例二：易思维——创新驱动高端装备国产替代</p>
                <p className="text-gray-600">专注于汽车制造机器视觉设备，打破欧美企业技术封锁，2024年中国汽车制造机器视觉市场市占率13.7%，行业第一。科创板IPO申请已获上交所受理。</p>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg text-xs">
                <p className="font-bold text-emerald-700 mb-1">案例三：曦诺未来——前沿赛道快速崛起的"余杭速度"</p>
                <p className="text-gray-600">成立仅一年完成超亿元天使轮融资并斩获超万台灵巧手订单，推出全球首款全自研量产高自由度腱绳传动灵巧手。展示"政策+资本+产业生态"综合赋能效果。</p>
              </div>
            </div>

            <h4 className="font-bold text-gray-900 mb-3 mt-5">5.2 对标区域分析</h4>
            <table className="w-full text-xs border-collapse mb-4">
              <thead><tr className="border-b border-gray-200 text-gray-400 font-medium"><th className="py-1.5 text-left">对标区域</th><th className="py-1.5 text-left">核心优势</th><th className="py-1.5 text-left">余杭区差距与启示</th></tr></thead>
              <tbody>
                <tr className="border-b border-gray-100"><td className="py-1.5 font-bold text-purple-900">深圳南山区</td><td className="py-1.5 text-gray-600">2024年GDP约9500亿元，大疆、中兴等龙头，R&D投入强度6%+</td><td className="py-1.5 text-gray-500">余杭R&D投入强度4.55%，需培育更多全球影响力龙头企业</td></tr>
                <tr className="border-b border-gray-100"><td className="py-1.5 font-bold text-purple-900">苏州工业园区</td><td className="py-1.5 text-gray-600">高端装备全链布局完善，传感器、精密制造、机器人产业集群优势明显</td><td className="py-1.5 text-gray-500">生产性服务业机构数量约为余杭1.7倍，需加大专业机构引育</td></tr>
              </tbody>
            </table>

            <p className="text-xs text-gray-600 leading-relaxed mt-2">
              <strong>启示：</strong>余杭区应发挥数字经济和人才集聚的比较优势，在"AI+制造"融合方向和机器人、智能检测装备等细分赛道上形成差异化竞争优势，力求实现从"跟跑"到"并跑"的跨越。
            </p>

            <div className="mt-6 p-5 bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 rounded-lg text-xs leading-relaxed">
              <p className="font-bold text-gray-800 mb-2">结语</p>
              <p className="text-gray-600">
                余杭区正处于产业转型升级的关键窗口期。作为"浙江数字经济第一区"，余杭拥有高端装备制造所需的深厚创新土壤与丰富应用场景。但也必须正视"软强硬弱"的结构性短板。建议锚定"一智三新"产业定位，打好产业链招商、基金招商、场景招商的组合拳，推动高端装备制造业实现质的突破。余杭区完全有条件在"十五五"期间将高端装备制造业打造为继数字经济之后的又一产业支柱。
              </p>
            </div>
          </div>
        </div>
        )}

        {/* Footer */}
        {allDone && (
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="border-t bg-gray-50/80 px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-xs text-gray-400 font-medium">保存/导出报告：</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {['Word','PDF','PPT','Excel','HTML','图片'].map(fmt => {
                const sel = selectedFormats.includes(fmt);
                return (<button key={fmt} onClick={() => toggleFormat(fmt)} className={`px-3 py-1.5 border rounded text-xs font-medium cursor-pointer transition-colors ${sel ? 'bg-purple-800 text-white border-purple-700' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>{fmt}</button>);
              })}
              <span className="text-gray-200 mx-1">|</span>
              <button className="px-3 py-1.5 bg-white border rounded text-xs text-gray-500 hover:border-gray-400 cursor-pointer">分享链接</button>
              <button className="px-3 py-1.5 bg-purple-800 hover:bg-purple-900 text-white rounded text-xs font-medium cursor-pointer transition-colors">开始下载</button>
            </div>
          </div>
        </div>
        )}

        {/* Recommended List Section */}
        {activeRec === 0 && (
        <div className="bg-white border rounded-sm overflow-hidden">
          <div className="px-8 py-8 text-sm leading-relaxed text-gray-700">
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '2px solid #a855f7' }}>
              <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center text-sm font-black">Ⅵ</div>
              <h3 className="text-base font-bold text-gray-900">杭州市余杭区高端装备制造产业链招引清单</h3>
            </div>

            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              基于产业链缺口分析，综合评估企业技术实力、市场地位、成长潜力及与余杭区产业匹配度，推荐以下10家重点招引目标企业。
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-50 text-gray-500 font-bold">
                    <th className="py-2.5 px-3 text-left w-10">序号</th>
                    <th className="py-2.5 px-3 text-left">企业名称</th>
                    <th className="py-2.5 px-3 text-left">当前地址</th>
                    <th className="py-2.5 px-3 text-left">引荐理由</th>
                    <th className="py-2.5 px-3 text-center w-14">评分</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: '深圳市湾测技术有限公司', addr: '广东省深圳市', reason: '2025年收入增长超200%，累计出货量突破百万支，完成过亿元A+轮融资；产品获TÜV、UL、CE等国际权威认证；已与国内头部工业机器人及具身智能企业展开合作，精准匹配余杭区机器人产业链核心部件招商缺口。', score: '4.5' },
                    { name: '北京智同精密传动科技股份有限公司', addr: '北京市经济技术开发区', reason: '2025年12月完成由比亚迪、美的等产业方领投的C+轮融资，随即启动A股IPO辅导；2022—2024年产销量持续翻倍增长，国产RV减速器品牌中稳居第二；产品已实现国内一线工业机器人厂商全覆盖。', score: '4.7' },
                    { name: '深圳市正德智控股份有限公司', addr: '广东省深圳市', reason: '2025年2月完成约亿元A轮融资，专注于机电一体化核心技术突破性研发；产品涵盖精密永磁步进电机到交流伺服电机、旋转变压器等，是高端智能装备关键驱动组件的重要供应商。', score: '4.0' },
                    { name: '深圳市恒驱电机有限公司', addr: '广东省深圳市', reason: '获同创伟业数千万元战略投资，国家级专精特新"小巨人"、广东省制造业单项冠军企业；产品全面覆盖新能源汽车座椅系统、智能座舱、热管理等领域，已进入全球头部主机厂和Tier1供应商体系。', score: '4.2' },
                    { name: '埃泰克汽车电子（芜湖）有限公司', addr: '安徽省芜湖市', reason: '2025年6月获上交所主板IPO受理，车身控制器自主品牌市占率连续三年全国第一（2024年达25.50%）；产品覆盖车身域、智能座舱域、动力域及智能驾驶域四大功能域。', score: '4.5' },
                    { name: '北京卓翼智能科技有限公司', addr: '北京市海淀区', reason: '2025年12月完成2亿元C轮战略融资，由杭州市实业投资集团子公司独家投资，计划在杭州建设柔性制造生产线；国家级专精特新重点"小巨人"，与北航天目山实验室联合成立联合实验室。', score: '4.7' },
                    { name: '黄鹄（浙江）精密机床有限公司', addr: '浙江省湖州市长兴县', reason: '2025年销售额预计突破3亿元，同比增长105%；国内少数能实现五轴联动数控机床核心零部件全部自研的厂商之一，工艺制程采用欧洲制造标准；2025年获评国家级专精特新"小巨人"。', score: '4.5' },
                    { name: '傲拓科技股份有限公司', addr: '江苏省南京市', reason: '2025年3月科创板IPO获受理；专注于中大型PLC研发生产，是国内最早从事该领域自主研发的企业之一，可实现软硬件自主可控、元器件国产化率最高达100%；深度匹配余杭区工业自动化控制系统招商方向。', score: '4.2' },
                    { name: '深圳明锐理想科技股份有限公司', addr: '广东省深圳市', reason: '2025年11月启动上市辅导，拥有自主知识产权超100项；专注于PCB板级及半导体芯片封装的自动光学检查机（AOI）、X射线检查机（AXI）等高端检测装备；拥有世界一流光学实验室及算法研究中心。', score: '4.0' },
                    { name: '征图新视（江苏）科技有限公司', addr: '江苏省常州市', reason: '拥有643项专利、60项软件著作权，知识产权壁垒深厚；2026年被列入江苏省"筑峰强链"人工智能及智能终端领域重点龙头骨干企业；产品覆盖印刷包装、电子半导体、汽车零部件检测等领域。', score: '4.0' },
                  ].map((item, i) => (
                    <tr key={i} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                      <td className="py-3 px-3 font-bold text-gray-500">{i + 1}</td>
                      <td className="py-3 px-3 font-bold text-gray-800">{item.name}</td>
                      <td className="py-3 px-3 text-gray-500">{item.addr}</td>
                      <td className="py-3 px-3 text-gray-600 leading-relaxed">{item.reason}</td>
                      <td className="py-3 px-3 text-center"><span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-[10px] font-bold">{item.score}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="border-t bg-gray-50/80 px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-xs text-gray-400 font-medium">保存/导出报告：</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {['Word','PDF','PPT','Excel','HTML','图片'].map(fmt => {
                const sel = selectedFormats.includes(fmt);
                return (<button key={fmt} onClick={() => toggleFormat(fmt)} className={`px-3 py-1.5 border rounded text-xs font-medium cursor-pointer transition-colors ${sel ? 'bg-purple-800 text-white border-purple-700' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>{fmt}</button>);
              })}
              <span className="text-gray-200 mx-1">|</span>
              <button className="px-3 py-1.5 bg-white border rounded text-xs text-gray-500 hover:border-gray-400 cursor-pointer">分享链接</button>
              <button className="px-3 py-1.5 bg-purple-800 hover:bg-purple-900 text-white rounded text-xs font-medium cursor-pointer transition-colors">开始下载</button>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Right: action panel */}
      <div className="shrink-0 space-y-3 sticky top-6 self-start flex items-start gap-0">
        {/* Filter panels (open left of buttons) */}
        {filterLevel && (
          <div className="bg-white border rounded-sm overflow-hidden w-[280px] shrink-0">
            <div className="px-4 py-2.5 border-b bg-gray-50/50 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900">
                {filterLevel === 1 ? '产业分类' : filterLevel === 2 ? '高端装备细分' : '智能制造产业链'}
              </span>
              <button onClick={() => setFilterLevel(null)} className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer">✕</button>
            </div>

            {filterLevel === 1 && (
              <div className="p-3 grid grid-cols-3 gap-2">
                {['新一代信息技术','高端装备制造','新材料','生物','新能源汽车','新能源','节能环保','航空航天','海洋装备'].map(item => (
                  <button key={item} onClick={() => item === '高端装备制造' ? setFilterLevel(2) : null}
                    className={`p-2 rounded-lg text-[10px] font-medium text-center cursor-pointer transition-colors border ${item === '高端装备制造' ? 'bg-purple-100 border-purple-300 text-purple-800 font-bold' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-purple-300 hover:text-purple-700'}`}>
                    {item}
                  </button>
                ))}
              </div>
            )}

            {filterLevel === 2 && (
              <div className="p-3 space-y-1.5">
                <button onClick={() => setFilterLevel(1)} className="text-[10px] text-purple-600 hover:underline cursor-pointer mb-1">← 返回</button>
                {['智能制造装备产业','航空装备产业','卫星及应用产业','轨道交通装备产业','海洋工程装备产业'].map(item => (
                  <button key={item} onClick={() => item === '智能制造装备产业' ? setFilterLevel(3) : null}
                    className={`w-full text-left p-2 rounded-lg text-[10px] font-medium cursor-pointer transition-colors border ${item === '智能制造装备产业' ? 'bg-purple-100 border-purple-300 text-purple-800 font-bold' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-purple-300 hover:text-purple-700'}`}>
                    {item}
                  </button>
                ))}
              </div>
            )}

            {filterLevel === 3 && (
              <div className="p-3 space-y-3 max-h-[60vh] overflow-y-auto">
                <button onClick={() => setFilterLevel(2)} className="text-[10px] text-purple-600 hover:underline cursor-pointer">← 返回</button>
                {[
                  { title: '上游', items: ['核心传动部件', '感知/控制系统', '执行/交互组件'] },
                  { title: '中游', items: ['数控机床', '工业机器人', '3D打印设备', '智能传感与控制装备', '智能仓储/物流装备', '智能检测/装配装备', '智能专用设备'] },
                  { title: '下游', items: ['汽车制造', '电子制造', '航天航空', '生物医药', '钢铁/化工', '能源/工程机械', '物流/仓储'] },
                ].map(section => (
                  <div key={section.title}>
                    <p className="text-[10px] font-bold text-purple-700 mb-1.5">{section.title}</p>
                    <div className="grid grid-cols-2 gap-1">
                      {section.items.map(item => (
                        <span key={item} className="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-[9px] text-gray-600 text-center">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 榜单招商 filter panel */}
        {listLevel && (
          <div className="bg-white border rounded-sm overflow-hidden w-[260px] shrink-0">
            <div className="px-4 py-2.5 border-b bg-gray-50/50 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900">{listLevel === 1 ? '榜单分类' : '专题榜单'}</span>
              <button onClick={() => setListLevel(null)} className="text-gray-400 hover:text-gray-600 text-xs cursor-pointer">✕</button>
            </div>
            {listLevel === 1 && (
              <div className="p-3 space-y-1.5">
                {[
                  { label: '民企500强', desc: '全国工商联发布' },
                  { label: '专精特新榜单', desc: '工信部认定' },
                  { label: '融资榜单', desc: '投融资活跃度排名' },
                  { label: '专题榜单', desc: '行业专题排名' },
                ].map(item => (
                  <button key={item.label} onClick={() => item.label === '专题榜单' ? setListLevel(2) : null}
                    className={`w-full text-left p-2.5 rounded-lg text-xs font-medium cursor-pointer transition-colors border ${item.label === '专题榜单' ? 'bg-blue-100 border-blue-300 text-blue-800 font-bold' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700'}`}>
                    <span>{item.label}</span>
                    <span className="text-[9px] text-gray-400 ml-1.5">{item.desc}</span>
                  </button>
                ))}
              </div>
            )}
            {listLevel === 2 && (
              <div className="p-3 space-y-1.5">
                <button onClick={() => setListLevel(1)} className="text-[10px] text-blue-600 hover:underline cursor-pointer mb-1">← 返回</button>
                {['领航者·2025低空经济TOP100', '中国汽车零部件百强榜', '2025中国集成电路创新百强企业', '2025中国光储品牌百强榜', '粤港澳大湾区新材料创新企业50强'].map(item => (
                  <div key={item} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-700 font-medium">{item}</div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Main button panel */}
        <div className="w-[180px] bg-white border rounded-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50/50">
            <h3 className="text-xs font-bold text-gray-900">招商工具</h3>
          </div>
          <div className="p-2 space-y-3.5">
            {[
              { title: '产业链招商', desc: '沿链补链精准招引', color: 'bg-purple-400 hover:bg-purple-500', action: () => { setListLevel(null); setFilterLevel(filterLevel === 1 ? null : 1); } },
              { title: '榜单招商', desc: '百强企业优先攻坚', color: 'bg-blue-400 hover:bg-blue-500', action: () => { setFilterLevel(null); setListLevel(listLevel === 1 ? null : 1); } },
              { title: '资本招商', desc: '基金引导以投促引', color: 'bg-emerald-400 hover:bg-emerald-500', action: () => { setFilterLevel(null); setListLevel(null); onNavigate?.('capital_investment'); } },
            ].map(item => (
              <button key={item.title} onClick={item.action} className={`w-full ${item.color} text-white rounded-lg p-2.5 text-left cursor-pointer transition-colors`}>
                <p className="text-xs font-bold">{item.title}</p>
                <p className="text-[10px] text-white/70 mt-0.5">{item.desc}</p>
              </button>
            ))}
          </div>

          {/* 靶向招商 AI对话框 */}
          <div className="border-t border-gray-100 p-2">
            <p className="text-xs font-bold text-gray-800 mb-2 px-1">⚙ 靶向招商</p>
            <div className="relative">
              <textarea placeholder="请描述您的招商需求如行业产业、技术产品、人才创新等方面，火炬AI完成智能匹配" rows={5}
                className="w-full px-3 py-2.5 pr-10 border border-gray-200 rounded-lg text-[10px] text-gray-700 placeholder:text-gray-400 focus:outline-hidden focus:border-purple-400 resize-none overflow-hidden" />
              <button className="absolute right-2 bottom-2 w-7 h-7 bg-purple-600 text-white rounded flex items-center justify-center cursor-pointer hover:bg-purple-700 transition-colors">
                <span className="text-[11px]">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
