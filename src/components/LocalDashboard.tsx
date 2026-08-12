/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, FileText, Rocket, ArrowRight, Flame, Building2, ChevronDown, MapPin } from 'lucide-react';
import { BaiduRegionMap } from './BaiduRegionMap';
import type { PlatformCategory } from '../types';

interface LocalDashboardProps {
  onStartSearch?: () => void;
  onPublish?: (type: 'demand' | 'achievement') => void;
  /** 按分类 + 关键词跳转（企业洞察→企业、技术探索→技术、人才智库→人才、机构导航→机构、需求分析→需求） */
  onSearchCategory?: (keyword: string, category: PlatformCategory) => void;
  /** 点击顶栏「两新智库」跳转 */
  onOpenThinkTank?: () => void;
}

/* 搜索建议 —— 输入任意词后出现在搜索框下方的备选项 */
interface SearchSuggestion {
  tag: string;
  category: PlatformCategory;
  suffix: string;
}
const SEARCH_SUGGESTIONS: SearchSuggestion[] = [
  { tag: '企业洞察', category: 'enterprise', suffix: '相关的企业' },
  { tag: '需求分析', category: 'demand', suffix: '相关需求' },
  { tag: '技术探索', category: 'technology', suffix: '相关的技术' },
  { tag: '人才智库', category: 'talent', suffix: '相关的人才' },
  { tag: '机构导航', category: 'institution', suffix: '相关的机构' },
];

const TECH_NEWS = [
  { title: '我科研团队破解超导量子计算“速度与保真度”矛盾', date: '2026-08-10' },
  { title: '智能粮库为粮食安“新家”', date: '2026-08-10' },
  { title: '5G塔机“云端”上岗 司机告别“空中蒸笼”', date: '2026-08-10' },
  { title: '第八届全国职工优秀技术创新成果交流活动启动', date: '2026-08-10' },
];

const LATEST_POLICY = [
  { title: '浙江省科学技术厅等5部门印发《关于“十五五”期间享受支持科技创新进口税收优惠政策的科研机构名单核定的实施办法》的通知', date: '2026-08-10' },
  { title: '浙江省科学技术厅印发《关于创新联合实验室建设机制 提升融合协同质效的实施方案》的通知', date: '2026-08-10' },
  { title: '浙江省科学技术厅印发《关于一体推进省“尖兵”“领雁”项目科技攻关及成果转化的若干措施（试行）》的通知', date: '2026-08-10' },
  { title: '浙江省科学技术厅 浙江省自然科学基金委员会关于印发《浙江省自然科学基金项目管理办法》的通知', date: '2026-08-10' },
];

// 数字图景 — sample data
const DIGITAL_STATS = [
  { label: '嘉兴市科技企业总数', value: '10000', unit: '家' },
  { label: '高新技术企业', value: '1000', unit: '家' },
  { label: '科技型中小企业', value: '1000', unit: '家' },
  { label: '专精特新中小企业', value: '500', unit: '家' },
  { label: '科技成果', value: '500', unit: '项' },
];

// 企业区域分布 — 各区县企业名录（区县名与行政区划数据 JIAXING_REGIONS 一一对应）
const MAP_POINTS: { name: string; enterprises: { name: string; qualification: string }[] }[] = [
  {
    name: '南湖区',
    enterprises: [
      { name: '浙江方圆电气设备检测有限公司', qualification: '高新技术企业' },
      { name: '嘉兴启睿生物医药有限公司', qualification: '科技型中小企业' },
    ],
  },
  {
    name: '秀洲区',
    enterprises: [
      { name: '浙江秀洲光电科技有限公司', qualification: '科技型中小企业' },
    ],
  },
  {
    name: '嘉善县',
    enterprises: [
      { name: '嘉善精研机械有限公司', qualification: '专精特新中小企业' },
    ],
  },
  {
    name: '平湖市',
    enterprises: [
      { name: '平湖蓝海节能科技有限公司', qualification: '高新技术企业' },
    ],
  },
  {
    name: '海宁市',
    enterprises: [
      { name: '海宁潮城智能装备有限公司', qualification: '专精特新中小企业' },
    ],
  },
  {
    name: '海盐县',
    enterprises: [
      { name: '海盐绿源环保科技有限公司', qualification: '科技型中小企业' },
    ],
  },
  {
    name: '桐乡市',
    enterprises: [
      { name: '桐乡市华章新材料有限公司', qualification: '高新技术企业' },
      { name: '桐乡宇环智能科技有限公司', qualification: '科技型中小企业' },
    ],
  },
];

// 重点企业标注 —— 红色高亮显示
const FEATURED_ENTERPRISE = {
  name: '浙江方圆电气设备检测有限公司',
  qualification: '高新技术企业',
  region: '南湖区', // 所属区县（与 JIAXING_REGIONS 联动）
};

// ===== 产业图谱数据 =====
interface IndustryNode {
  name: string;
  enterprises?: { name: string; qualification: string }[];
  children?: IndustryNode[];
}

interface Industry {
  id: string;
  label: string;
  tree: IndustryNode;
}

const INDUSTRIES: Industry[] = [
  {
    id: 'pv',
    label: '光伏',
    tree: {
      name: '光伏产业链',
      children: [
        {
          name: '上游 · 硅料',
          children: [
            {
              name: '多晶硅料',
              enterprises: [
                { name: '嘉兴晶科新能源材料有限公司', qualification: '高新技术企业' },
                { name: '桐乡硅源新材料有限公司', qualification: '科技型中小企业' },
              ],
            },
            {
              name: '单晶硅料',
              enterprises: [
                { name: '浙江晶益硅业股份有限公司', qualification: '专精特新中小企业' },
              ],
            },
          ],
        },
        {
          name: '中游 · 电池组件',
          children: [
            {
              name: '光伏电池片',
              enterprises: [
                { name: '嘉兴隆基光伏科技有限公司', qualification: '高新技术企业' },
                { name: '海宁正泰新能源有限公司', qualification: '高新技术企业' },
              ],
            },
            {
              name: '光伏组件',
              enterprises: [
                { name: '浙江优晶组件制造有限公司', qualification: '科技型中小企业' },
              ],
            },
          ],
        },
        {
          name: '下游 · 应用系统',
          children: [
            {
              name: '逆变器',
              enterprises: [
                { name: '嘉兴汇能电力电子有限公司', qualification: '高新技术企业' },
              ],
            },
            {
              name: '电站运维',
              enterprises: [
                { name: '浙江绿电运维服务有限公司', qualification: '科技型中小企业' },
                { name: '嘉兴分布式光伏运营中心', qualification: '科技型中小企业' },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'material',
    label: '新材料',
    tree: {
      name: '新材料产业链',
      children: [
        {
          name: '先进基础材料',
          children: [
            {
              name: '高性能金属材料',
              enterprises: [
                { name: '嘉兴精钢金属新材料有限公司', qualification: '专精特新中小企业' },
              ],
            },
            {
              name: '化工新材料',
              enterprises: [
                { name: '嘉兴石化新材料有限公司', qualification: '高新技术企业' },
                { name: '桐乡聚酯新材料有限公司', qualification: '科技型中小企业' },
              ],
            },
          ],
        },
        {
          name: '关键战略材料',
          children: [
            {
              name: '半导体材料',
              enterprises: [
                { name: '嘉兴合晶半导体材料有限公司', qualification: '高新技术企业' },
                { name: '平湖优科半导体材料有限公司', qualification: '专精特新中小企业' },
              ],
            },
            {
              name: '新能源材料',
              enterprises: [
                { name: '浙江正泰新能源材料有限公司', qualification: '高新技术企业' },
              ],
            },
          ],
        },
        {
          name: '前沿新材料',
          children: [
            {
              name: '纳米材料',
              enterprises: [
                { name: '嘉兴纳米之家新材料有限公司', qualification: '科技型中小企业' },
              ],
            },
            {
              name: '3D打印材料',
              enterprises: [
                { name: '嘉兴增材制造材料有限公司', qualification: '专精特新中小企业' },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'ic',
    label: '集成电路',
    tree: {
      name: '集成电路产业链',
      children: [
        {
          name: '芯片设计',
          enterprises: [
            { name: '嘉兴芯光半导体设计有限公司', qualification: '高新技术企业' },
            { name: '嘉兴海纳集成电路设计有限公司', qualification: '科技型中小企业' },
          ],
        },
        {
          name: '晶圆制造',
          enterprises: [
            { name: '嘉兴晶圆制造有限公司', qualification: '高新技术企业' },
          ],
        },
        {
          name: '封装测试',
          enterprises: [
            { name: '嘉兴精测集成电路有限公司', qualification: '专精特新中小企业' },
            { name: '平湖华天封测有限公司', qualification: '高新技术企业' },
          ],
        },
        {
          name: '设备与材料',
          children: [
            {
              name: '半导体设备',
              enterprises: [
                { name: '嘉兴半导体设备科技有限公司', qualification: '高新技术企业' },
              ],
            },
            {
              name: '半导体材料',
              enterprises: [
                { name: '嘉兴晶圆材料有限公司', qualification: '科技型中小企业' },
              ],
            },
          ],
        },
      ],
    },
  },
];

// 汇总某节点下的所有企业（含子节点）
function collectEnterprises(node: IndustryNode): { name: string; qualification: string }[] {
  if (node.enterprises && node.enterprises.length > 0) return node.enterprises;
  const all: { name: string; qualification: string }[] = [];
  if (node.children) {
    for (const c of node.children) all.push(...collectEnterprises(c));
  }
  return all;
}

// 递归树形节点组件
function IndustryTree({ node, selected, onSelect }: {
  node: IndustryNode;
  selected: IndustryNode;
  onSelect: (n: IndustryNode) => void;
}) {
  const isSelected = selected === node;
  const hasChildren = !!node.children && node.children.length > 0;
  const count = collectEnterprises(node).length;
  return (
    <div>
      <div
        className={`flex items-center gap-2 py-2 px-3 rounded-lg cursor-pointer transition-all select-none ${
          isSelected ? 'bg-[#0052D9] text-white' : 'hover:bg-[#F0F5FF] text-slate-700'
        }`}
        onClick={() => onSelect(node)}
      >
        {hasChildren ? (
          <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isSelected ? '' : 'text-slate-400'}`} />
        ) : (
          <span className="w-3.5 h-3.5 shrink-0 flex items-center justify-center">
            <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white/60' : 'bg-[#0052D9]/40'}`} />
          </span>
        )}
        <span className="text-sm font-medium whitespace-nowrap">{node.name}</span>
        {count > 0 && (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
            isSelected ? 'bg-white/20 text-white' : 'bg-[#F0F5FF] text-[#0052D9]'
          }`}>
            {count}家
          </span>
        )}
      </div>
      {hasChildren && (
        <div className="ml-4 pl-3 border-l border-slate-200/70">
          {node.children!.map((child, i) => (
            <IndustryTree key={i} node={child} selected={selected} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

function NewsRow({ title, date }: { title: string; date: string }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex items-center gap-3 cursor-pointer select-none overflow-hidden"
      title={title}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#0052D9]/40 group-hover:bg-[#0052D9] shrink-0 transition-colors" />
      <span className="flex-1 h-5 overflow-hidden whitespace-nowrap">
        <span
          className="inline-block text-xs text-slate-600 group-hover:text-[#0052D9] transition-colors"
          style={{
            animation: hovered ? 'marquee 12s linear infinite' : 'none',
            paddingRight: hovered ? '3rem' : 0,
          }}
        >
          {title}
        </span>
      </span>
      <span className="text-[10px] text-slate-400 shrink-0">{date}</span>
    </li>
  );
}

export function LocalDashboard({ onStartSearch, onPublish, onSearchCategory, onOpenThinkTank }: LocalDashboardProps) {
  const [keyword, setKeyword] = useState('');
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('首页');
  const [selectedRegion, setSelectedRegion] = useState(MAP_POINTS[0].name);
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0]);
  const [selectedIndustryNode, setSelectedIndustryNode] = useState<IndustryNode>(INDUSTRIES[0].tree);

  const NAV_ITEMS = ['首页', '两新搜索', '两新智库', '双需对接'];

  // 顶栏导航点击：两新搜索→HomeSearch，两新智库→智库页，其余仅切换高亮
  const handleNavClick = (item: string) => {
    setActiveNav(item);
    if (item === '两新搜索' && onStartSearch) {
      onStartSearch();
    } else if (item === '两新智库' && onOpenThinkTank) {
      onOpenThinkTank();
    }
  };

  const trimmedKeyword = keyword.trim();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuggestOpen(false);
    if (trimmedKeyword && onSearchCategory) onSearchCategory(trimmedKeyword, 'technology');
    else if (onStartSearch) onStartSearch();
  };

  // 点击某个建议项：按对应分类 + 关键词跳转
  const handleSuggestionClick = (sug: SearchSuggestion) => {
    setSuggestOpen(false);
    if (onSearchCategory) {
      onSearchCategory(trimmedKeyword, sug.category);
    } else if (onStartSearch) {
      onStartSearch();
    }
  };

  return (
    <div
      className="flex flex-1 h-full flex-col overflow-hidden relative"
      style={{
        backgroundImage: "url('/dist/01.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>

      {/* Faded background overlay — lightens the image so content stays readable */}
      <div className="absolute inset-0 bg-white/80 pointer-events-none" />

      {/* ——— Top navigation bar ——— */}
      <header className="relative z-20 shrink-0 w-full bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-8 h-16 flex items-center justify-between">
          {/* Left brand */}
          <div className="flex items-center gap-2.5 -ml-6">
            <div className="w-8 h-8 rounded-lg bg-[#0052D9] flex items-center justify-center text-white shadow-xs shrink-0">
              <Flame className="w-4 h-4" />
            </div>
            <span className="text-base font-black text-slate-900 tracking-tight whitespace-nowrap">
              嘉兴两新融合赋能平台
            </span>
          </div>

          {/* Center nav */}
          <nav className="flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                  activeNav === item
                    ? 'text-[#0052D9] bg-[#F0F5FF] font-semibold'
                    : 'text-slate-600 hover:text-[#0052D9] hover:bg-slate-50'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-slate-600 hover:text-[#0052D9] transition-colors cursor-pointer">
              登录
            </button>
            <button className="text-sm font-semibold text-white bg-[#0052D9] hover:bg-[#0042A9] px-4 py-1.5 rounded-lg shadow-xs transition-all cursor-pointer">
              联系合作
            </button>
          </div>
        </div>
      </header>

      {/* Ambient background glow */}
      <div className="absolute top-[-10%] left-[10%] w-[32rem] h-[32rem] rounded-full bg-blue-400/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[10%] w-[28rem] h-[28rem] rounded-full bg-emerald-400/10 blur-[130px] pointer-events-none" />

      {/* Content column */}
      <div className="relative flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-8 pt-32 pb-10 flex flex-col min-h-full">

          {/* ——— Hero: title + slogan + search + actions ——— */}
          <section className="pt-4 pb-12 text-center flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-[2rem] md:text-5xl font-black tracking-tight leading-none mb-6"
            >
              <span className="text-slate-900">科技创新 · </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052D9] via-blue-600 to-[#0052D9]">产业创新深度融合</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="text-2xl md:text-4xl text-slate-700 font-bold tracking-wide"
            >
              让技术找到产业，让产业遇见未来
            </motion.p>

            {/* Search box */}
            <motion.form
              onSubmit={handleSearchSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
              className="w-full max-w-4xl mt-12"
            >
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setSuggestOpen(e.target.value.trim().length > 0);
                  }}
                  onFocus={() => {
                    if (keyword.trim().length > 0) setSuggestOpen(true);
                  }}
                  onBlur={() => {
                    // 延迟关闭，让建议项的点击先触发
                    setTimeout(() => setSuggestOpen(false), 120);
                  }}
                  placeholder="输入关键词，搜索技术、成果、企业、人才、机构…"
                  className="w-full h-14 pl-13 pr-40 bg-white border border-[#E5E7EB] rounded-md text-sm text-slate-800 placeholder:text-slate-400 shadow-xs focus:outline-hidden focus:border-[#0052D9] focus:ring-4 focus:ring-[#0052D9]/10 transition-all font-medium"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-8 py-2.5 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-semibold rounded-md cursor-pointer transition-all flex items-center gap-1.5"
                >
                  <Search className="w-4 h-4" />
                  智能搜索
                </button>

                {/* 搜索建议下拉 —— 输入任意字后出现 */}
                {suggestOpen && trimmedKeyword.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-[#E5E7EB] shadow-lg shadow-slate-200/60 z-30 overflow-hidden">
                    <div className="px-4 pt-3 pb-1 text-[11px] text-slate-400 font-medium tracking-wide">
                      为您推荐 · 输入「{trimmedKeyword}」
                    </div>
                    <ul className="py-1">
                      {SEARCH_SUGGESTIONS.map((sug) => (
                        <li key={sug.tag}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handleSuggestionClick(sug)}
                            className="w-full flex items-center gap-2 px-4 py-2.5 text-left hover:bg-[#F0F5FF] transition-colors cursor-pointer"
                          >
                            <span className="text-sm font-semibold text-[#0052D9] shrink-0">{sug.tag}</span>
                            <span className="text-sm text-slate-600 truncate">
                              {trimmedKeyword}
                              {sug.suffix}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.form>

            {/* Publish demand / achievement buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: 'easeOut' }}
              className="flex items-center gap-6 mt-8"
            >
              <button
                onClick={() => onPublish && onPublish('demand')}
                className="inline-flex items-center justify-center gap-2 px-12 py-3 bg-[#0052D9] hover:bg-[#0042A9] text-white text-sm font-semibold rounded-md shadow-xs cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" />
                发布需求
              </button>
              <button
                onClick={() => onPublish && onPublish('achievement')}
                className="inline-flex items-center justify-center gap-2 px-12 py-3 bg-white hover:bg-slate-50 text-[#0052D9] text-sm font-semibold rounded-md border border-[#0052D9]/25 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <Rocket className="w-4 h-4" />
                发布成果
              </button>
            </motion.div>
          </section>

          {/* ——— News & Policy columns ——— */}
          <section className="flex-1 pt-2 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 科技新闻 */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xs px-5 py-3.5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">科技新闻</h3>
                  <button className="text-[10px] text-[#0052D9] font-semibold hover:text-[#0042A9] cursor-pointer flex items-center gap-0.5">
                    更多 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {TECH_NEWS.map((item, idx) => (
                    <NewsRow key={idx} title={item.title} date={item.date} />
                  ))}
                </ul>
              </div>

              {/* 最新政策 */}
              <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xs px-5 py-3.5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">最新政策</h3>
                  <button className="text-[10px] text-[#0052D9] font-semibold hover:text-[#0042A9] cursor-pointer flex items-center gap-0.5">
                    更多 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {LATEST_POLICY.map((item, idx) => (
                    <NewsRow key={idx} title={item.title} date={item.date} />
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ——— 数字图景：数据看板 ——— */}
          <section className="py-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">数字图景</h2>
                <p className="text-xs text-slate-400 mt-1">Digital Panorama · 嘉兴科技创新产业全景数据</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {DIGITAL_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-[#E5E7EB] shadow-xs px-5 py-5 text-center flex flex-col items-center justify-center"
                >
                  <div className="text-[11px] text-slate-400 font-medium mb-1.5 leading-snug">{stat.label}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl md:text-3xl font-black text-[#0052D9] tracking-tight">{stat.value}</span>
                    <span className="text-xs font-semibold text-slate-500">{stat.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ——— 企业区域分布 ——— */}
          <section className="pb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">企业区域分布</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_340px] gap-4 md:gap-0">
              {/* 嘉兴市区县地图 —— 优先真实百度地图，失败回退 SVG 行政区划图 */}
              <BaiduRegionMap
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
                hasEnterprise={(name) => {
                  const r = MAP_POINTS.find((p) => p.name === name);
                  return !!r && r.enterprises.length > 0;
                }}
                featuredName={FEATURED_ENTERPRISE.name}
                featuredRegion={FEATURED_ENTERPRISE.region}
                className="md:min-h-[540px] md:rounded-r-none md:border-r-0"
              />

              {/* 企业名录 —— 随地图选中区域联动 */}
              <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs px-5 py-5 md:rounded-l-none md:border-l-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0052D9]" />
                    <h3 className="text-sm font-bold text-slate-900">
                      {selectedRegion} · 企业名录
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {(() => {
                      const region = MAP_POINTS.find((p) => p.name === selectedRegion);
                      return region ? `${region.enterprises.length} 家` : '';
                    })()}
                  </span>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {(() => {
                    const region = MAP_POINTS.find((p) => p.name === selectedRegion);
                    const list = region ? region.enterprises : [];
                    return list.map((ent, idx) => {
                      const isFeatured = ent.name === FEATURED_ENTERPRISE.name;
                      return (
                        <li
                          key={idx}
                          className={`group flex items-center justify-between px-4 py-3 rounded-xl border cursor-pointer transition-all ${
                            isFeatured
                              ? 'border-[#FECACA] bg-red-50/60 hover:bg-red-50'
                              : 'border-slate-100 hover:border-[#D6E4FF] hover:bg-[#F0F5FF]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                isFeatured ? 'bg-red-100 text-[#ef4444]' : 'bg-blue-50 text-[#0052D9]'
                              }`}
                            >
                              {isFeatured ? <MapPin className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                            </span>
                            <span className="text-sm font-semibold text-slate-800 truncate">{ent.name}</span>
                            {isFeatured && (
                              <span className="text-[9px] font-bold text-[#ef4444] bg-red-100 px-1.5 py-0.5 rounded shrink-0">重点</span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-md shrink-0 ${
                            isFeatured ? 'text-red-600 bg-red-100' : 'text-emerald-600 bg-emerald-50'
                          }`}>
                            {ent.qualification}
                          </span>
                        </li>
                      );
                    });
                  })()}
                </ul>
              </div>
            </div>
          </section>

          {/* ——— 产业图谱 ——— */}
          <section className="pb-14">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">产业图谱</h2>
              </div>
            </div>

            {/* 产业切换按钮 */}
            <div className="flex items-center gap-3 mb-6">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => {
                    setActiveIndustry(ind);
                    setSelectedIndustryNode(ind.tree);
                  }}
                  className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                    activeIndustry.id === ind.id
                      ? 'bg-[#0052D9] text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-500 hover:text-[#0052D9] hover:border-[#0052D9]/40'
                  }`}
                >
                  {ind.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* 树状图谱 */}
              <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900">{activeIndustry.label}产业链图谱</h3>
                  <span className="text-[10px] text-slate-400 font-medium">点击节点查看企业</span>
                </div>
                <IndustryTree
                  node={activeIndustry.tree}
                  selected={selectedIndustryNode}
                  onSelect={(n) => setSelectedIndustryNode(n)}
                />
              </div>

              {/* 节点企业列表 */}
              <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0052D9]" />
                    <h3 className="text-sm font-bold text-slate-900">
                      {selectedIndustryNode.name} · 企业列表
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {collectEnterprises(selectedIndustryNode).length} 家
                  </span>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {collectEnterprises(selectedIndustryNode).map((ent, idx) => (
                    <li
                      key={idx}
                      className="group flex items-center justify-between px-4 py-3 rounded-xl border border-slate-100 hover:border-[#D6E4FF] hover:bg-[#F0F5FF] cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-blue-50 text-[#0052D9] flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-semibold text-slate-800 truncate">{ent.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md shrink-0">
                        {ent.qualification}
                      </span>
                    </li>
                  ))}
                  {collectEnterprises(selectedIndustryNode).length === 0 && (
                    <li className="text-center py-10 text-xs text-slate-400 font-medium">该节点暂无关联企业</li>
                  )}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
