/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Landmark,
  Phone,
  FileText,
  Rocket,
  Wrench,
  Handshake,
  ArrowLeftRight,
  Gauge,
  type LucideIcon,
} from 'lucide-react';

interface DualDemandPageProps {
  /** 返回首页 */
  onBack: () => void;
  /** 发布需求 / 发布成果 */
  onPublish?: (type: 'demand' | 'achievement') => void;
}

interface Demand {
  id: string;
  company: string;
  title: string;
  cooperation: '产品定制' | '联合研发' | '技术转让';
  fieldLabel: string;
  fields: string[];
  phone: string;
  detail?: DemandDetail;
}

interface DemandDetail {
  /** 需求方向 */
  direction: string;
  /** 具体技术痛点 */
  painPoints: string[];
  /** 期望成果形式 */
  expectedForm: string;
  /** 所需人才/团队类型 */
  requiredTeam: string;
  /** 已有基础 */
  existingBasis: string;
  /** 希望对接的机构类型 */
  targetInstitutions: string;
  /** 联系人 */
  contact: string;
  /** 联系电话 */
  contactPhone: string;
}

interface Achievement {
  id: string;
  title: string;
  institution: string;
  maturity: string;
  fields: string[];
  summary: string;
}

const DEMANDS: Demand[] = [
  {
    id: 'd1',
    company: '浙江轻机离心机制造有限公司',
    title: 'LX-560胶乳机清洗系统',
    cooperation: '产品定制',
    fieldLabel: '产业领域',
    fields: ['自动化'],
    phone: '137XXXXXXXX',
    detail: {
      direction: '面向胶乳机及化工离心设备的高效自动化清洗系统解决方案',
      painPoints: [
        '胶乳机在生产过程中，胶乳残留物黏附性强，现有清洗方式（人工高压水枪+化学溶剂浸泡）清洗不彻底，残留率高达8%-12%，影响下一批次产品质量一致性；',
        '清洗周期长，单台设备清洗耗时4-6小时，导致设备利用率仅为65%，严重影响产能释放；',
        '现有清洗方式对设备内壁及密封件造成一定磨损，设备寿命缩短约20%。',
      ],
      expectedForm: '智能化、自动化的LX-560胶乳机在线/离线清洗系统（产品定制），可实现清洗程序一键启动、清洗效果自动检测与反馈',
      requiredTeam: '流体力学、自动化控制方向的博士或科研团队，具备工业清洗设备研发经验',
      existingBasis: '公司已掌握离心机核心结构设计与制造技术，拥有LX-560胶乳机的全套设计图纸与工艺参数，现有清洗辅助系统（供水/供气/排污）管路已预埋到位',
      targetInstitutions: '制造企业、科研院所',
      contact: '张经理',
      contactPhone: '137XXXXXXXX',
    },
  },
  {
    id: 'd2',
    company: '赛德半导体有限公司',
    title: '半导体先进封装玻璃器件（TGV）关键工艺与机理研究',
    cooperation: '联合研发',
    fieldLabel: '技术领域',
    fields: ['半导体', '集成电路', '封装'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd3',
    company: '浙江博时新能源技术有限公司',
    title: '高比能富锂锰材料及电池组概念和中试验证',
    cooperation: '联合研发',
    fieldLabel: '产业领域',
    fields: ['新材料', '新能源'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd4',
    company: '杭州低空产业发展有限公司',
    title: '起降场终端区运行调度关键技术研究及应用',
    cooperation: '产品定制',
    fieldLabel: '技术领域',
    fields: ['数字智能化'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd5',
    company: '北京灵犀微光科技有限公司',
    title: '轻量化、大视场角、高亮度效果AR投影光机的研发与制造',
    cooperation: '产品定制',
    fieldLabel: '技术领域',
    fields: ['高端装备制造'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd6',
    company: '浙江华丰纸业科技有限公司',
    title: '功能性涂布特种纸的研究和开发',
    cooperation: '联合研发',
    fieldLabel: '技术领域',
    fields: ['新材料'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd7',
    company: '浙江杭泰数智能源开发有限公司',
    title: '分布式能源多区协同调度与单区自治科技项目',
    cooperation: '技术转让',
    fieldLabel: '技术领域',
    fields: ['新能源'],
    phone: '137XXXXXXXX',
  },
  {
    id: 'd8',
    company: '杭实数字科技(杭州)有限公司',
    title: '人防空间智算中心配套储能系统消防安全关键技术研究与应用',
    cooperation: '联合研发',
    fieldLabel: '技术领域',
    fields: ['新能源'],
    phone: '137XXXXXXXX',
  },
];

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'FBGG红外玻璃',
    institution: '杭州光学精密机械研究所',
    maturity: 'TRL 7-9',
    fields: ['光学材料', '高端装备'],
    summary:
      '中波红外透过性能优于德国Schott和美国Corning等顶级机构产品约25%，已在航空、航天、兵器等多领域重点型号武器系统中得到应用，实现低红外吸收、可大尺寸及高光学质量制备、高强度之间的最优化平衡。',
  },
  {
    id: 'a2',
    title: '原创新型抗钙化耐久性介入主动脉瓣膜研发',
    institution: '南开大学',
    maturity: 'TRL 5-6',
    fields: ['生物医用材料', '医疗器械'],
    summary:
      '围绕抗钙化瓣膜新技术研发，从组织免疫原性与交联剂双因素引发钙化机制入手，开发抗钙化瓣膜材料制备新技术，抗钙化性能低于1μg/mg，显著优于现市售产品。',
  },
  {
    id: 'a3',
    title: '主动脉瓣置换的多元辅助诊疗方案',
    institution: '上海交通大学',
    maturity: 'TRL 4',
    fields: ['数字医疗', '智能制造'],
    summary:
      '对患者主动脉CT影像进行三维重构，利用3D打印制备主动脉实体模型与数字化模型，结合图像智能识别制定定制化最优手术辅导规划，大幅降低术后并发症概率。',
  },
  {
    id: 'a4',
    title: '高稳定性液体分散染料',
    institution: '东华大学',
    maturity: '中试',
    fields: ['精细化工', '新材料'],
    summary:
      '开发分散剂合成及复配技术，掌握高稳定性液体分散染料制备技术，在涤纶及其混纺纱线、织物的免还原清洗染色领域具有广阔应用前景。',
  },
  {
    id: 'a5',
    title: '可降解高分子吸附剂及水资源保护应用',
    institution: '江南大学',
    maturity: '中试',
    fields: ['环保材料', '新材料'],
    summary:
      '研发可降解高分子絮凝剂并与超声方法联用，解决污水处理二次污染与高成本问题，重金属离子去除率大于95%，已获授权发明专利8件。',
  },
  {
    id: 'a6',
    title: '形状记忆合金微创介入医疗器械设计',
    institution: '上海交通大学',
    maturity: '实验室',
    fields: ['高端装备制造', '医疗器械'],
    summary:
      '开展超弹性镍钛合金多层复合材料超精密制造，调控血管迁徙通路迂曲各向同性抗撕裂水平，应用于微创手术器械领域。',
  },
];

// 合作形式：色彩 + 图标双重编码
const COOP_META: Record<Demand['cooperation'], { classes: string; icon: LucideIcon }> = {
  产品定制: { classes: 'text-[#0052D9] bg-[#F0F5FF] border-[#D6E4FF]', icon: Wrench },
  联合研发: { classes: 'text-emerald-700 bg-emerald-50 border-emerald-100', icon: Handshake },
  技术转让: { classes: 'text-amber-700 bg-amber-50 border-amber-100', icon: ArrowLeftRight },
};

// 卡片左侧色条，循环点缀（含意外暖色）
const ACCENTS = ['#0052D9', '#10B981', '#F59E0B', '#F43F5E'];

/* 超过三行的文本：默认折叠，点击“更多”展开 */
function ClampText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <p className={`text-xs leading-relaxed text-slate-600 text-left ${expanded ? '' : 'line-clamp-3'}`}>
        {text}
      </p>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-1.5 text-[11px] font-semibold text-[#0052D9] hover:text-[#0042A9] cursor-pointer select-none"
      >
        {expanded ? '收起' : '更多'}
      </button>
    </div>
  );
}

function DemandCard({ demand, accent, onClick }: { demand: Demand; accent: string; onClick?: () => void }) {
  const coop = COOP_META[demand.cooperation];
  const CoopIcon = coop.icon;
  return (
    <div
      onClick={onClick}
      className="mb-5 break-inside-avoid bg-white border border-[#E5E7EB] border-l-4 rounded-sm shadow-xs p-5 transition-all hover:shadow-sm cursor-pointer"
      style={{ borderLeftColor: accent }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-500 truncate">{demand.company}</span>
        </div>
        <span
          className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-sm border ${coop.classes}`}
        >
          <CoopIcon className="w-3 h-3" />
          {demand.cooperation}
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold text-slate-900 leading-snug text-left">
        {demand.title}
      </h3>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 font-medium">{demand.fieldLabel}</span>
        {demand.fields.map((f) => (
          <span
            key={f}
            className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-sm px-2 py-0.5"
          >
            {f}
          </span>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs">
        <Phone className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-400">联系方式</span>
        <span className="ml-1 font-semibold text-slate-700">{demand.phone}</span>
      </div>
    </div>
  );
}

function AchievementCard({ ach, accent }: { ach: Achievement; accent: string }) {
  return (
    <div
      className="mb-5 break-inside-avoid bg-white border border-[#E5E7EB] border-l-4 rounded-sm shadow-xs p-5 transition-all hover:shadow-sm"
      style={{ borderLeftColor: accent }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Landmark className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-500 truncate">{ach.institution}</span>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-sm border text-[#0052D9] bg-[#F0F5FF] border-[#D6E4FF]">
          <Gauge className="w-3 h-3" />
          {ach.maturity}
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold text-slate-900 leading-snug text-left">{ach.title}</h3>

      <div className="mt-2.5">
        <ClampText text={ach.summary} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 font-medium">技术领域</span>
        {ach.fields.map((f) => (
          <span
            key={f}
            className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-sm px-2 py-0.5"
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 需求详情字段卡片 */
function InfoItem({ label, value }: { label: string; value?: string }) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-sm shadow-xs p-5">
      <div className="flex items-center gap-2">
        <span className="h-4 w-1 bg-[#0052D9]" />
        <h3 className="text-sm font-bold text-slate-900">{label}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 text-left">
        {value || <span className="text-slate-300">待补充</span>}
      </p>
    </div>
  );
}

function DemandDetailView({ demand, onBack }: { demand: Demand; onBack: () => void }) {
  const coop = COOP_META[demand.cooperation];
  const CoopIcon = coop.icon;
  const detail = demand.detail;

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-50/30">
      {/* 返回 */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        返回需求广场
      </button>

      {/* 头部卡片：需求方向 + 企业 */}
      <section className="mt-6 bg-white border border-[#E5E7EB] border-l-4 rounded-sm shadow-xs p-6 md:p-8" style={{ borderLeftColor: '#0052D9' }}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-semibold text-slate-500 truncate">{demand.company}</span>
          </div>
          <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-sm border ${coop.classes}`}>
            <CoopIcon className="w-3 h-3" />
            {demand.cooperation}
          </span>
        </div>

        <h1 className="mt-5 text-xl md:text-2xl font-black text-slate-900 leading-snug text-left">
          {detail?.direction ?? demand.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">{demand.fieldLabel}</span>
          {demand.fields.map((f) => (
            <span key={f} className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-sm px-2 py-0.5">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* 需求详情字段 */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <InfoItem label="期望成果形式" value={detail?.expectedForm} />
        <InfoItem label="所需人才/团队类型" value={detail?.requiredTeam} />
        <InfoItem label="已有基础" value={detail?.existingBasis} />
        <InfoItem label="希望对接的机构类型" value={detail?.targetInstitutions} />
      </section>

      {/* 具体技术痛点 */}
      <section className="mt-6 bg-white border border-[#E5E7EB] rounded-sm shadow-xs p-6 md:p-8">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 bg-[#0052D9]" />
          <h2 className="text-sm font-bold text-slate-900">具体技术痛点</h2>
        </div>
        {detail?.painPoints && detail.painPoints.length > 0 ? (
          <ol className="mt-4 flex flex-col gap-3">
            {detail.painPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-left">
                <span className="shrink-0 w-6 h-6 rounded-sm bg-[#F0F5FF] text-[#0052D9] text-xs font-bold flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-600">{point}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm text-slate-300">待补充</p>
        )}
      </section>

      {/* 联系信息 */}
      <section className="mt-6 mb-4 bg-white border border-[#E5E7EB] rounded-sm shadow-xs p-6 md:p-8">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 bg-[#0052D9]" />
          <h2 className="text-sm font-bold text-slate-900">联系信息</h2>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">联系人</span>
            <span className="text-sm font-semibold text-slate-700">{detail?.contact || '待补充'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-400 font-medium">联系电话</span>
            <span className="text-sm font-semibold text-slate-700">{detail?.contactPhone ?? demand.phone}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DualDemandPage({ onBack, onPublish }: DualDemandPageProps) {
  const [activeSection, setActiveSection] = useState<'demand' | 'achievement'>('demand');
  const [selectedDemand, setSelectedDemand] = useState<Demand | null>(null);

  const sections = [
    { key: 'demand' as const, label: '需求广场', desc: '企业技术需求 · 找研发伙伴', count: DEMANDS.length },
    { key: 'achievement' as const, label: '成果集市', desc: '高校院所成果 · 找转化落地', count: ACHIEVEMENTS.length },
  ];

  // 需求详情视图
  if (selectedDemand) {
    return <DemandDetailView demand={selectedDemand} onBack={() => setSelectedDemand(null)} />;
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        返回
      </button>

      {/* 大横幅：标题 + slogan + 两个无边框大按钮 */}
      <section className="relative overflow-hidden mt-6 bg-[#0A1F3D] rounded-lg px-8 md:px-14 py-12 md:py-16">
        {/* 不对称背景点缀 */}
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#0052D9]/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 left-1/4 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1.5 bg-amber-400" />
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">双需对接</h1>
          </div>
          <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
            发现解决技术难题，推动场景应用，促进成果转化，产学研深度融合。
          </p>
        </div>

        <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {sections.map((s) => {
            const active = activeSection === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className={`group flex items-center justify-between px-7 py-6 text-left transition-all cursor-pointer ${
                  active ? 'bg-[#0052D9] shadow-lg shadow-[#0052D9]/30' : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                <div>
                  <div className="text-xl font-bold text-white">{s.label}</div>
                  <div className={`mt-1 text-xs font-medium ${active ? 'text-white/85' : 'text-slate-300'}`}>
                    {s.desc}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white/90">{s.count} 项</span>
                  <ArrowRight
                    className={`w-5 h-5 transition-transform ${
                      active ? 'text-white' : 'text-slate-300 group-hover:translate-x-1'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 内容区 */}
      <section className="mt-8">
        {activeSection === 'demand' ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="h-5 w-1 bg-[#0052D9]" />
                <h2 className="text-lg font-bold text-slate-900">需求广场</h2>
                <span className="text-xs text-slate-400 font-medium">共 {DEMANDS.length} 项企业需求</span>
              </div>
              <button
                onClick={() => onPublish && onPublish('demand')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-semibold rounded-md shadow-xs cursor-pointer transition-colors"
              >
                <FileText className="w-4 h-4" />
                发布需求
              </button>
            </div>

            <div className="columns-1 lg:columns-2 gap-5">
              {DEMANDS.map((d, i) => (
                <DemandCard
                  key={d.id}
                  demand={d}
                  accent={ACCENTS[i % ACCENTS.length]}
                  onClick={() => setSelectedDemand(d)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="h-5 w-1 bg-amber-400" />
                <h2 className="text-lg font-bold text-slate-900">成果集市</h2>
                <span className="text-xs text-slate-400 font-medium">共 {ACHIEVEMENTS.length} 项科技成果</span>
              </div>
              <button
                onClick={() => onPublish && onPublish('achievement')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-semibold rounded-md shadow-xs cursor-pointer transition-colors"
              >
                <Rocket className="w-4 h-4" />
                发布成果
              </button>
            </div>

            <div className="columns-1 lg:columns-2 gap-5">
              {ACHIEVEMENTS.map((a, i) => (
                <AchievementCard key={a.id} ach={a} accent={ACCENTS[i % ACCENTS.length]} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
