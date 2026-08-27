/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowLeft, MapPin, CircleDollarSign, SlidersHorizontal } from 'lucide-react';

interface ThinkTankPageProps {
  /** 返回上一页 */
  onBack: () => void;
  /** 选中某企业，进入详情 */
  onSelectEnterprise?: (name: string) => void;
}

type ThinkTabId = 'enterprise' | 'achievement' | 'talent' | 'institution';

const THINK_TABS: { id: ThinkTabId; label: string }[] = [
  { id: 'enterprise', label: '企业库' },
  { id: 'achievement', label: '成果库' },
  { id: 'talent', label: '人才库' },
  { id: 'institution', label: '机构库' },
];

/* 企业库 —— 示例数据 */
interface ThinkEnterprise {
  name: string;
  desc: string;
  capital: string;
  location: string;
  /** 所属产业领域 */
  industry: string;
}

const INDUSTRIES = ['集成电路', '新材料', '数字经济', '光伏', '环保能源'];

/* 省市区级联数据（示例） */
const REGIONS: Record<string, Record<string, string[]>> = {
  浙江省: {
    杭州市: ['滨江区', '余杭区', '西湖区'],
    宁波市: ['鄞州区', '海曙区', '北仑区'],
    台州市: ['椒江区', '黄岩区'],
    衢州市: ['柯城区', '衢江区'],
  },
  广东省: {
    深圳市: ['南山区', '福田区', '宝安区'],
  },
};

const ENTERPRISE_LIBRARY: ThinkEnterprise[] = [
  { name: '杭州汽轮动力集团股份有限公司', desc: '杭州汽轮机股份有限公司是一家拥有悠久历史…', capital: '117490.4765万元', location: '浙江省杭州市', industry: '新材料' },
  { name: '杭州启明医疗器械股份有限公司', desc: '杭州启明医疗器械股份有限公司成立于2009…', capital: '44101.1443万元', location: '浙江省杭州市', industry: '数字经济' },
  { name: '杭州灵西机器人智能科技有限公司', desc: '灵西机器人（LINX ROBOT）是国内知名的…', capital: '170.839133万元', location: '浙江省杭州市', industry: '集成电路' },
  { name: '归创通桥医疗科技股份有限公司', desc: '归创通桥医疗科技股份有限公司（简称"归创…', capital: '33018.2001万元', location: '浙江省杭州市', industry: '新材料' },
  { name: '深圳新声半导体有限公司', desc: '新声半导体于2020年3月开始筹备创立，202…', capital: '2482.4358万元', location: '广东省深圳市', industry: '集成电路' },
  { name: '浙江强脑科技有限公司', desc: '强脑科技（BrainCo）创立于2015年，是入…', capital: '25750.0万元', location: '浙江省杭州市', industry: '数字经济' },
  { name: '吉利汽车集团有限公司', desc: '吉利汽车集团有限公司于1973年2月23日赴…', capital: '90000.0万元', location: '浙江省宁波市', industry: '光伏' },
  { name: '伟星集团有限公司', desc: '伟星集团创业于1976年9月，经过四十多年…', capital: '36200.0万元', location: '浙江省台州市', industry: '新材料' },
  { name: '阿里巴巴（中国）有限公司', desc: '阿里巴巴集团经营多元化的互联网业务，致…', capital: '15460.55039万元', location: '浙江省杭州市', industry: '数字经济' },
  { name: '仙鹤股份有限公司', desc: '仙鹤股份有限公司是我国特种纸行业领军者…', capital: '70597.5551万元', location: '浙江省衢州市', industry: '环保能源' },
];

/* 成果库 —— 示例数据 */
interface ThinkAchievement {
  name: string;
  desc: string;
  inventors: string;
  publishDate: string;
}

const ACHIEVEMENT_LIBRARY: ThinkAchievement[] = [
  { name: '我国北方铝土矿找矿快速评价及远景区划', desc: '该项目是针对提高中国铝土矿资源量，由企业自主研发…', inventors: '郭文波、樊金…', publishDate: '—' },
  { name: '航空用稀土永磁电机计算机辅助设计', desc: '航空用稀土永磁电机计算机辅助设计软件适应于多种转子…', inventors: '—', publishDate: '—' },
  { name: '含缺陷阀壳高温结构完整性评定技术', desc: '随着火电机组的快速发展和高温高压蒸汽阀壳的大量国产…', inventors: '史志刚、马红…', publishDate: '—' },
  { name: '800kV气体绝缘金属封闭开关设备', desc: '该设备是建设750kV输电线路所必需的关键核心设备，它…', inventors: '张猛、韩书谟…', publishDate: '—' },
  { name: '风湿类风湿特效纳米新药-丹皮酚纳米乳', desc: '该品的体外抗菌活性试验表明随着浓度的增加丹皮酚纳米…', inventors: '—', publishDate: '—' },
  { name: '超长大直径钢管拱肋现场中频煨弯技术', desc: '1.课题依托的汉中市汉江城市桥闸工程，是国内最大的桥…', inventors: '孙剑峰、雷权…', publishDate: '—' },
  { name: '卫生陶瓷压力注浆技术及装备的研究', desc: '1.将少空气干燥科研成果成功应用于石膏模成形在线干燥…', inventors: '贾书雄、刘明…', publishDate: '—' },
  { name: '300MW循环流化床空冷机组的启动', desc: '主要内容：大型循环流化床锅炉启动技术与运行、流化床…', inventors: '赵志丹、党黎…', publishDate: '—' },
  { name: '超约化算子', desc: '超约化算子共分五部分，《超约化算子Ⅰ》，《超约化算子…', inventors: '—', publishDate: '—' },
  { name: '鄱阳湖区发展工业的考察报告', desc: '该成果对鄱阳湖区工业生产的现状和特点作了详尽的科学…', inventors: '杨荣俊、龚绍…', publishDate: '—' },
];

/* 人才库 —— 示例数据 */
export interface ThinkExpert {
  name: string;
  desc: string;
  institution: string;
  title: string;
  /** 荣誉与人才称号标签，如科技奖励、人才计划 */
  tags?: string[];
}

export const EXPERT_LIBRARY: ThinkExpert[] = [
  {
    name: '孙志锋',
    desc: '长期从事化工过程机械与流体机械的教学和科研工作，主持国家自然科学基金、浙江省重大科技专项等课题多项，发表学术论文百余篇。',
    institution: '浙江大学',
    title: '教授',
    tags: ['浙江省科技进步奖', '浙江省钱江学者'],
  },
  {
    name: '苏为科',
    desc: '教授、博士、博士生导师，长期致力于绿色化工与制药工程研究，主持国家重点研发计划课题，获多项省部级科技奖励。',
    institution: '浙江工业大学',
    title: '教授',
    tags: ['国家科技进步奖', '长江学者奖励计划'],
  },
  {
    name: '杨辉',
    desc: '教授、博导，主要研究方向为新型功能材料与表面工程，承担国家自然科学基金重点项目，成果广泛应用于航空航天与高端装备领域。',
    institution: '浙江大学',
    title: '教授',
    tags: ['国家科学技术进步奖', '长江学者奖励计划'],
  },
  {
    name: '朱祖超',
    desc: '二级教授、博导，教育部新世纪优秀人才，长期从事流体机械及工程研究，主持国家级科研项目十余项。',
    institution: '浙江理工大学',
    title: '教授',
    tags: ['浙江省科技进步奖', '浙江省杰出青年科学基金获得者'],
  },
  {
    name: '顾正华',
    desc: '工学博士，水利工程专家，长期从事水利水电工程与水环境研究，主持多项国家和省级科研课题。',
    institution: '浙江大学',
    title: '教授',
    tags: ['浙江省钱江学者'],
  },
  {
    name: '赵章风',
    desc: '工学博士，副教授、博士生导师，主要研究方向为智能制造与机电一体化，主持多项企业横向合作项目。',
    institution: '浙江工业大学',
    title: '教授',
    tags: ['宁波市科技进步奖'],
  },
  {
    name: '章坚武',
    desc: '博士后，教授、博士生导师，长期从事控制科学与自动化研究，发表高水平学术论文八十余篇。',
    institution: '杭州电子科技大学',
    title: '教授',
    tags: ['浙江省科技进步奖', '浙江省杰出青年科学基金获得者'],
  },
  {
    name: '郑裕国',
    desc: '中国工程院院士，生物化工专家，长期从事生物催化与生物转化研究，获国家科技进步奖等多项国家级奖励。',
    institution: '浙江工业大学',
    title: '教授',
    tags: ['国家科技进步奖', '长江学者奖励计划'],
  },
  {
    name: '张水寒',
    desc: '研究员、博士生导师，长期从事中医药基础研究与新药开发，主持国家自然科学基金项目多项。',
    institution: '湖南省中医药研究院',
    title: '研究员',
    tags: ['国家教委科技进步奖'],
  },
  {
    name: '丁建丽',
    desc: '教授、博士生导师，主要研究方向为遥感与地理信息科学，主持国家重点研发计划课题多项。',
    institution: '新疆大学',
    title: '教授',
    tags: ['长江学者奖励计划青年学者'],
  },
];

/* 机构库 —— 示例数据 */
export interface ThinkInstitution {
  name: string;
  desc: string;
  types: string;
  address: string;
}

export const INSTITUTION_LIBRARY: ThinkInstitution[] = [
  { name: '之江实验室', desc: '之江实验室是浙江省人民政府主导举办、浙江…', types: '省实验室；新型研…', address: '浙江省杭州市余杭区文一西…' },
  { name: '良渚实验室', desc: '良渚实验室（系统医学与精准诊治浙江省实验…', types: '省实验室,新型研发…', address: '浙江省杭州市余杭区文一西…' },
  { name: '西湖实验室', desc: '西湖实验室（生命科学和生物医学浙江省实验…', types: '省实验室,新型研发…', address: '浙江省杭州市西湖区云栖小…' },
  { name: '天目山实验室', desc: '天目山实验室是经浙江省政府批准设立的航空…', types: '省实验室,新型研发…', address: '浙江省杭州市余杭区瓶窑镇…' },
  { name: '湘湖实验室', desc: '湘湖实验室（现代农学与生物制造浙江省实验…', types: '省实验室,新型研发…', address: '浙江省杭州市萧山经济技术…' },
  { name: '甬江实验室', desc: '甬江实验室（新材料浙江省实验室）是浙江省…', types: '省实验室', address: '浙江省宁波市镇海区慈海南…' },
  { name: '国家同步辐射实验室（合肥…', desc: '国家同步辐射实验室是1983年4月8日由国家计…', types: '国家实验室', address: '安徽省合肥市蜀山区中国科…' },
  { name: '湖畔实验室', desc: '湖畔实验室（数据科学与应用浙江省实验室）…', types: '省实验室,新型研发…', address: '浙江省杭州市余杭区南湖西侧' },
  { name: '东海实验室', desc: '东海实验室是浙江省政府于2022年5月17日批…', types: '省实验室,新型研发…', address: '浙江省舟山市临城区甬东区…' },
  { name: '嵩山实验室', desc: '嵩山实验室是河南省第一家省实验室，于2021…', types: '省实验室', address: '河南省郑州市郑东新区中原…' },
];

export function ThinkTankPage({ onBack, onSelectEnterprise }: ThinkTankPageProps) {
  const [activeTab, setActiveTab] = useState<ThinkTabId>('enterprise');
  const [searchInput, setSearchInput] = useState('');
  const [achievementSearch, setAchievementSearch] = useState('');
  const [expertSearch, setExpertSearch] = useState('');
  const [institutionSearch, setInstitutionSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [industry, setIndustry] = useState('');

  const clearRegionBelow = (level: 'province' | 'city') => {
    if (level === 'province') { setCity(''); setDistrict(''); }
    else if (level === 'city') setDistrict('');
  };

  const filtered = ENTERPRISE_LIBRARY.filter((e) => {
    const kw = searchInput.trim();
    if (kw && !e.name.includes(kw) && !e.desc.includes(kw)) return false;
    if (province && !e.location.startsWith(province)) return false;
    if (city && !e.location.includes(city)) return false;
    if (district && !e.location.includes(district)) return false;
    if (industry && e.industry !== industry) return false;
    return true;
  });

  const hasFilter = !!province || !!city || !!district || !!industry;

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 + 标题 */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回
        </button>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">两新智库</h1>
        </div>
      </div>

      {/* 四标签 —— 无间隔连体分段控件（与下方筛选栏、列表相接成一体） */}
      <div className="flex rounded-t-lg overflow-hidden border border-b-0 border-[#E5E7EB] bg-white">
        {THINK_TABS.map((tab, idx) => {
          const isSel = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-8 py-3 text-lg font-bold transition-all cursor-pointer ${
                idx > 0 ? 'border-l border-[#E5E7EB]' : ''
              } ${
                isSel
                  ? 'bg-[#0052D9] text-white'
                  : 'bg-white text-slate-600 hover:text-[#0052D9] hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 标签页内容 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {activeTab === 'enterprise' && (
            <EnterpriseLibrary
              keyword={searchInput}
              setKeyword={setSearchInput}
              filterOpen={filterOpen}
              setFilterOpen={setFilterOpen}
              province={province}
              setProvince={(p) => { setProvince(p); clearRegionBelow('province'); }}
              city={city}
              setCity={(c) => { setCity(c); clearRegionBelow('city'); }}
              district={district}
              setDistrict={setDistrict}
              industry={industry}
              setIndustry={setIndustry}
              hasFilter={hasFilter}
              onClearFilter={() => { setProvince(''); setCity(''); setDistrict(''); setIndustry(''); }}
              data={filtered}
              total={ENTERPRISE_LIBRARY.length}
              onSelectEnterprise={onSelectEnterprise}
            />
          )}

          {activeTab === 'achievement' && (
            <AchievementLibrary
              keyword={achievementSearch}
              setKeyword={setAchievementSearch}
              data={ACHIEVEMENT_LIBRARY.filter((a) => {
                const kw = achievementSearch.trim();
                return !kw || a.name.includes(kw) || a.desc.includes(kw) || a.inventors.includes(kw);
              })}
              total={ACHIEVEMENT_LIBRARY.length}
            />
          )}
          {activeTab === 'talent' && (
            <ExpertLibrary
              keyword={expertSearch}
              setKeyword={setExpertSearch}
              data={EXPERT_LIBRARY.filter((x) => {
                const kw = expertSearch.trim();
                return !kw || x.name.includes(kw) || x.desc.includes(kw) || x.institution.includes(kw);
              })}
              total={EXPERT_LIBRARY.length}
            />
          )}
          {activeTab === 'institution' && (
            <InstitutionLibrary
              keyword={institutionSearch}
              setKeyword={setInstitutionSearch}
              data={INSTITUTION_LIBRARY.filter((inst) => {
                const kw = institutionSearch.trim();
                return !kw || inst.name.includes(kw) || inst.desc.includes(kw) || inst.types.includes(kw);
              })}
              total={INSTITUTION_LIBRARY.length}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function EnterpriseLibrary({
  keyword,
  setKeyword,
  filterOpen,
  setFilterOpen,
  province,
  setProvince,
  city,
  setCity,
  district,
  setDistrict,
  industry,
  setIndustry,
  hasFilter,
  onClearFilter,
  data,
  total,
  onSelectEnterprise,
}: {
  keyword: string;
  setKeyword: (k: string) => void;
  filterOpen: boolean;
  setFilterOpen: (open: boolean) => void;
  province: string;
  setProvince: (p: string) => void;
  city: string;
  setCity: (c: string) => void;
  district: string;
  setDistrict: (d: string) => void;
  industry: string;
  setIndustry: (i: string) => void;
  hasFilter: boolean;
  onClearFilter: () => void;
  data: ThinkEnterprise[];
  total: number;
  onSelectEnterprise?: (name: string) => void;
}) {
  const cities = province ? Object.keys(REGIONS[province]) : [];
  const districts = province && city ? REGIONS[province][city] : [];

  return (
    <div>
      {/* 筛选条件 + 搜索 + 统计（与标签栏相接） */}
      <div className="px-4 py-3 bg-white border border-b-0 border-[#E5E7EB]">
        <div className="flex items-center gap-3 flex-wrap">
          {/* 搜索企业名称（放最前） */}
          <div className="relative w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索企业名称…"
              className="w-full h-8 pl-10 pr-4 bg-slate-50 border border-[#E5E7EB] rounded-md text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
            />
          </div>

          {/* 筛选条件按钮 */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen(!filterOpen)}
              className={`flex items-center gap-1.5 px-3 h-8 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                hasFilter || filterOpen
                  ? 'bg-[#0052D9] text-white border-[#0052D9]'
                  : 'bg-slate-50 text-slate-600 border-[#E5E7EB] hover:border-[#0052D9] hover:text-[#0052D9]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              筛选条件
              {hasFilter && <span className="w-4 h-4 rounded-full bg-white/25 text-[10px] font-bold flex items-center justify-center">{(province ? 1 : 0) + (industry ? 1 : 0)}</span>}
            </button>

            {/* 筛选下拉面板 */}
            {filterOpen && (
              <div className="absolute left-0 top-full mt-2 w-[560px] bg-white border border-[#E5E7EB] rounded-lg shadow-lg shadow-slate-200/60 z-20 p-4 space-y-4">
                {/* 省 / 市 / 区 */}
                <div>
                  <div className="text-xs font-bold text-slate-700 mb-2">所在地区</div>
                  <div className="flex items-center gap-3">
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="h-9 px-3 flex-1 bg-slate-50 border border-[#E5E7EB] rounded-md text-xs font-medium text-slate-600 focus:outline-none focus:border-[#0052D9] cursor-pointer"
                    >
                      <option value="">省（不限）</option>
                      {Object.keys(REGIONS).map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      disabled={!province}
                      className="h-9 px-3 flex-1 bg-slate-50 border border-[#E5E7EB] rounded-md text-xs font-medium text-slate-600 focus:outline-none focus:border-[#0052D9] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <option value="">市（不限）</option>
                      {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      disabled={!city}
                      className="h-9 px-3 flex-1 bg-slate-50 border border-[#E5E7EB] rounded-md text-xs font-medium text-slate-600 focus:outline-none focus:border-[#0052D9] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <option value="">区（不限）</option>
                      {districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 产业领域 */}
                <div>
                  <div className="text-xs font-bold text-slate-700 mb-2">产业领域</div>
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map((ind) => {
                      const isSel = industry === ind;
                      return (
                        <button
                          key={ind}
                          type="button"
                          onClick={() => setIndustry(isSel ? '' : ind)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#0052D9] text-white border-[#0052D9]'
                              : 'bg-white text-slate-600 border-[#E5E7EB] hover:border-[#0052D9] hover:text-[#0052D9]'
                          }`}
                        >
                          {ind}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 底部操作 */}
                <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
                  {hasFilter && (
                    <button
                      type="button"
                      onClick={onClearFilter}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-[#0052D9] cursor-pointer transition-colors"
                    >
                      清空筛选
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setFilterOpen(false)}
                    className="px-4 py-1.5 bg-[#0052D9] text-white text-xs font-semibold rounded-md hover:bg-[#0042A9] cursor-pointer transition-colors"
                  >
                    确定
                  </button>
                </div>
              </div>
            )}
          </div>

          <span className="text-xs text-slate-400 font-medium ml-auto">
            共 <span className="font-bold text-[#0052D9]">{total}</span> 家企业 · 筛选出 <span className="font-bold text-slate-700">{data.length}</span> 家
          </span>
        </div>
      </div>

      {/* 企业列表 —— 普通表格（与筛选栏相接） */}
      <div className="bg-white border border-[#E5E7EB] rounded-b-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-14">序号</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">企业名称</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">企业简介</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-28">产业领域</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-44">注册资本</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-40">所在地</th>
            </tr>
          </thead>
          <tbody>
            {data.map((ent, idx) => (
              <tr
                key={ent.name}
                onClick={() => onSelectEnterprise && onSelectEnterprise(ent.name)}
                className="border-b border-slate-100 last:border-b-0 hover:bg-[#F8FAFF] transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4 text-slate-400 text-sm">{idx + 1}</td>
                <td className="py-3.5 px-4 font-semibold text-slate-800 text-sm whitespace-nowrap">
                  {ent.name}
                </td>
                <td className="py-3.5 px-4 text-slate-500 text-sm">{ent.desc}</td>
                <td className="py-3.5 px-4 text-sm whitespace-nowrap">
                  <span className="text-xs font-semibold text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF] px-2 py-0.5 rounded-md">
                    {ent.industry}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600 text-sm whitespace-nowrap">
                  <span className="flex items-center gap-1.5">
                    <CircleDollarSign className="w-3.5 h-3.5 text-slate-400" />
                    {ent.capital}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600 text-sm whitespace-nowrap">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {ent.location}
                  </span>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={6} className="py-14 text-center text-xs text-slate-400 font-medium">
                  未找到匹配的企业
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InstitutionLibrary({
  keyword,
  setKeyword,
  data,
  total,
}: {
  keyword: string;
  setKeyword: (k: string) => void;
  data: ThinkInstitution[];
  total: number;
}) {
  return (
    <div>
      {/* 搜索 + 统计（与标签栏相接） */}
      <div className="px-4 py-3 bg-white border border-b-0 border-[#E5E7EB]">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索机构名称、类型…"
              className="w-full h-8 pl-10 pr-4 bg-slate-50 border border-[#E5E7EB] rounded-md text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium ml-auto">
            共 <span className="font-bold text-[#0052D9]">{total}</span> 家机构 · 筛选出 <span className="font-bold text-slate-700">{data.length}</span> 家
          </span>
        </div>
      </div>

      {/* 机构列表 —— 普通表格 */}
      <div className="bg-white border border-[#E5E7EB] rounded-b-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-14">序号</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">机构名称</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">机构简介</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-44">机构类型</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-52">所在地</th>
            </tr>
          </thead>
          <tbody>
            {data.map((inst, idx) => (
              <tr
                key={inst.name}
                className="border-b border-slate-100 last:border-b-0 hover:bg-[#F8FAFF] transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4 text-slate-400 text-sm">{idx + 1}</td>
                <td className="py-3.5 px-4 font-semibold text-slate-800 text-sm whitespace-nowrap">
                  {inst.name}
                </td>
                <td className="py-3.5 px-4 text-slate-500 text-sm">{inst.desc}</td>
                <td className="py-3.5 px-4 text-sm whitespace-nowrap">
                  <span className="text-xs font-semibold text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF] px-2 py-0.5 rounded-md">
                    {inst.types}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600 text-sm whitespace-nowrap">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {inst.address}
                  </span>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} className="py-14 text-center text-xs text-slate-400 font-medium">
                  未找到匹配的机构
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AchievementLibrary({
  keyword,
  setKeyword,
  data,
  total,
}: {
  keyword: string;
  setKeyword: (k: string) => void;
  data: ThinkAchievement[];
  total: number;
}) {
  return (
    <div>
      {/* 搜索 + 统计（与标签栏相接） */}
      <div className="px-4 py-3 bg-white border border-b-0 border-[#E5E7EB]">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索成果名称、发明人…"
              className="w-full h-8 pl-10 pr-4 bg-slate-50 border border-[#E5E7EB] rounded-md text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium ml-auto">
            共 <span className="font-bold text-[#0052D9]">{total}</span> 项成果 · 筛选出 <span className="font-bold text-slate-700">{data.length}</span> 项
          </span>
        </div>
      </div>

      {/* 成果列表 —— 普通表格 */}
      <div className="bg-white border border-[#E5E7EB] rounded-b-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-14">序号</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">成果名称</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">成果简介</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-40">发明人</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-28">公布日期</th>
            </tr>
          </thead>
          <tbody>
            {data.map((a, idx) => (
              <tr
                key={a.name}
                className="border-b border-slate-100 last:border-b-0 hover:bg-[#F8FAFF] transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4 text-slate-400 text-sm">{idx + 1}</td>
                <td className="py-3.5 px-4 font-semibold text-slate-800 text-sm whitespace-nowrap">
                  {a.name}
                </td>
                <td className="py-3.5 px-4 text-slate-500 text-sm">{a.desc}</td>
                <td className="py-3.5 px-4 text-slate-600 text-sm whitespace-nowrap">{a.inventors}</td>
                <td className="py-3.5 px-4 text-slate-400 text-sm whitespace-nowrap">{a.publishDate}</td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} className="py-14 text-center text-xs text-slate-400 font-medium">
                  未找到匹配的成果
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ExpertLibrary({
  keyword,
  setKeyword,
  data,
  total,
}: {
  keyword: string;
  setKeyword: (k: string) => void;
  data: ThinkExpert[];
  total: number;
}) {
  return (
    <div>
      {/* 搜索 + 统计（与标签栏相接） */}
      <div className="px-4 py-3 bg-white border border-b-0 border-[#E5E7EB]">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索专家名称、所属机构…"
              className="w-full h-8 pl-10 pr-4 bg-slate-50 border border-[#E5E7EB] rounded-md text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0052D9] focus:ring-2 focus:ring-[#0052D9]/10 transition-all"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium ml-auto">
            共 <span className="font-bold text-[#0052D9]">{total}</span> 位专家 · 筛选出 <span className="font-bold text-slate-700">{data.length}</span> 位
          </span>
        </div>
      </div>

      {/* 专家列表 —— 普通表格 */}
      <div className="bg-white border border-[#E5E7EB] rounded-b-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F0F5FF] border-b-2 border-[#0052D9]/20">
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-14">序号</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-28">专家名称</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm">专家简介</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-44">所属机构</th>
              <th className="py-3.5 px-4 font-bold text-[#334155] text-sm w-24">职称</th>
            </tr>
          </thead>
          <tbody>
            {data.map((x, idx) => (
              <tr
                key={x.name}
                className="border-b border-slate-100 last:border-b-0 hover:bg-[#F8FAFF] transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4 text-slate-400 text-sm">{idx + 1}</td>
                <td className="py-3.5 px-4 font-semibold text-slate-800 text-sm whitespace-nowrap">
                  {x.name}
                </td>
                <td className="py-3.5 px-4 text-slate-500 text-sm">{x.desc}</td>
                <td className="py-3.5 px-4 text-slate-600 text-sm whitespace-nowrap">{x.institution}</td>
                <td className="py-3.5 px-4 text-sm whitespace-nowrap">
                  <span className="text-xs font-semibold text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF] px-2 py-0.5 rounded-md">
                    {x.title}
                  </span>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} className="py-14 text-center text-xs text-slate-400 font-medium">
                  未找到匹配的专家
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
