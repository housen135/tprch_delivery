/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface TalentExpertPageProps {
  /** 返回上一页 */
  onBack: () => void;
}

const EXPERT = {
  name: '孙志锋',
  tags: ['国家科技进步奖', '国家教委科技进步奖', '国家科学技术进步奖', '宁波市科技进步奖', '浙江省科技进步奖'],
  basicInfo: [
    { label: '地址', value: '浙江大学玉泉校区电机工程楼324室' },
    { label: '出生日期', value: '1964-1' },
    { label: '最高学位', value: '博士' },
    { label: '职称', value: '教授' },
    { label: '机构', value: '浙江大学' },
  ],
  bio: '孙志锋，男，1964年1月出生于浙江慈溪，浙江大学电气工程学院副教授，硕士生导师，现任浙江大学智能家电研究室主任，从事智能控制、人工智能、计算机软硬件技术的研究工作。\n\n职业经历\n副教授，1994.12-至今，浙江大学电气工程学院；区长助理（挂职），2014.1-2015.1，杭州市下城区人民政府；市长助理（挂职），2010.1-2013.6，浙江省慈溪市人民政府；讲师，1989.12-1994.11，浙江大学电机系；助教，1983.8-1989.11，浙江大学电机系。\n\n教育背景\n1979.9–1983.7，浙江大学电机系工业自动控制专业，工学学士；1985.9–1989.6，浙江大学电机系工业电气自动化专业，工学硕士。\n\n社会服务\n浙江大学教职工羽毛球协会副会长兼秘书长，环球慈溪籍教授联谊会秘书长，慈溪中学杭州校友会会长，杭州慈溪经促会浙江大学顾问团团长兼秘书长；曾经挂职担任慈溪市市长助理3年、杭州市下城区区长助理1年，是浙江省委省政府块状经济转型升级慈溪家电专家服务组的主要负责人；曾荣获2004-2008年度浙江省教育工会优秀工会积极分子荣誉称号，多次获得浙江大学先进工作者、优秀班主任等荣誉称号。\n\n学术成就\n曾主持或参加5项国家自然科学基金项目、1项国家科技重大专项，主持1项浙江省重大科技专项重点项目、1项浙江省重点科研社会发展项目和多项浙江省一般科技计划项目，在国内外核心期刊上发表论文数十篇，主编大学理工类规划教材《数据结构与数据库技术》（浙江大学出版社，2004年8月第1版）一本，合著《超越ZARA的秘密武器：商品管理智能系统》（中国书籍出版社，2015年1月第1版），获得国家发明专利和实用新型专利数十项。\n\n荣誉奖励\n获国家科技进步三等奖1项，国家教委科技进步二等奖1项，浙江省科技进步一等奖1项、二等奖2项、三等奖2项，宁波市科技进步三等奖1项。',
  directions: [
    {
      title: '微电网技术与新能源并网系统优化设计',
      desc: '鉴于孙教授在微电网技术方面的研究成果，本研发项目聚焦于构建高效、稳定、可扩展的微电网系统，特别是针对新能源（如太阳能、风能）的接入与消纳问题。项目将设计一种先进的能源管理系统，通过智能算法动态平衡各能源供给与需求，确保微电网在不同负荷条件下的稳定运行。同时，研究如何利用储能设备（如锂离子电池、超级电容器）实现电能的高效储存与释放，解决新能源发电的间歇性问题。',
    },
    {
      title: '基于图像处理的PET/PVC材料智能识别系统',
      desc: '考虑到孙教授在图像处理领域的研究积累，本项目旨在开发一款适用于回收行业的低成本PET/PVC材料识别传感器。系统将整合高精度图像采集与深度学习算法，能够快速准确地区分PET（聚对苯二甲酸乙二醇酯）和PVC（聚氯乙烯）等常见塑料材质，以实现高效分拣与资源回收。项目将重点解决光照变化、形状扭曲等实际应用场景中的识别难题，提升识别率至95%以上，为循环经济的发展提供技术支持。',
    },
    {
      title: '大数据驱动的家电产品销量预测与库存管理策略',
      desc: '结合孙教授在大数据与人工智能领域的研究，本项目致力于构建一套面向家电行业的销量预测模型及相应的库存管理策略。通过整合历史销售数据、市场趋势、季节性因素及消费者行为分析，采用优化灰色-马尔可夫链等高级预测方法，提高预测准确性。同时，基于预测结果动态调整生产计划与库存水平，减少积压与缺货风险，提升供应链整体效率。项目还将探索AI在个性化推荐、客户关系管理中的应用，进一步增强家电企业的市场竞争力。',
    },
  ],
};

interface FusionEnterprise {
  id: string;
  name: string;
  topic: string;
  techAnalysis: string;
  matchReason: string;
}

const FUSION_TABS = ['合作企业', '合作专家', '合作机构'];

const ENTERPRISE_MATCHES: FusionEnterprise[] = [
  {
    id: 'ent-1',
    name: '杭州方泰电子有限公司',
    topic: '移动终端对家用电器运行模式的自适应远程调度算法',
    techAnalysis: '随着物联网技术普及，越来越多家用电器具备无线通信能力，可通过智能手机等移动设备进行远程操控。当前主流方案集中于状态查询与手动指令下发，如开启/关闭设备、设定工作模式或查看运行日志。部分高端产品引入简单的时间计划功能，允许用户预设启停时刻。然而，这些操作仍属于被动响应式控制，未充分结合环境参数、用户习惯与能耗特性进行智能化决策。例如，空气净化类设备虽能检测空气质量指数，但多数仅依据阈值触发开关机，缺乏对未来污染趋势的预测能力，也无法根据人员活动轨迹优化送风时机与强度。类似地，加热类产品常忽略房间热惯性与外部气温变化的影响，造成能源浪费。\n\n攻关难点：该方向的根本性挑战在于多源异构数据融合下的不确定性推理与最优控制策略生成。用户行为具有高度随机性，单纯依赖历史数据难以建立可靠的行为模型；环境变量如室外PM2.5浓度、室内外温差等又具有时空变异性，需接入外部数据源并进行可信度加权。更重要的是，设备自身动态响应存在延迟与非线性特征，使得开环预测容易偏离实际效果。真正的技术壁垒在于构建轻量化、可部署于边缘设备的在线学习框架，能够在有限算力条件下完成状态估计、意图识别与滚动优化决策。此外，隐私保护与本地计算之间的平衡也构成实施障碍——敏感行为数据不宜上传云端，但本地样本不足又制约模型训练效果。突破需融合贝叶斯推断、联邦学习与模型预测控制（MPC）理论，发展兼顾实时性、鲁棒性与隐私安全的分布式智能调度架构。',
    matchReason: '1. 技术目标一致性：双方均聚焦家电智能化控制，强调通过机器学习实现用户习惯预测（如空调/电磁炉优化 vs 空气净化器送风优化），并需解决环境参数动态响应问题（温度/Pm2.5）。\n\n2. 关键技术重叠：均涉及物联网架构下的异构数据融合（用户行为+环境数据）、边缘计算部署（轻量化算法）及隐私保护需求（本地化处理），企业攻关难点中的MPC与联邦学习正是用户项目所需的理论支撑。\n\n3. 应用场景互补：用户侧重系统级创新（异常检测/联动控制），企业需求细化到具体算法（调度架构），二者结合可形成从底层算法到上层应用的完整技术链。\n\n4. 企业资质匹配：方泰电子的“智能控制”标签及高企资质表明其具备产业化能力，与用户项目的“关键技术支撑”定位形成产学研互补。\n\n综上，技术协同性与商业化潜力构成强匹配基础。',
  },
  {
    id: 'ent-2',
    name: '一杉科技(杭州)有限公司',
    topic: '智能控制系统优化',
    techAnalysis: '智能控制系统在现代家电和医疗设备中扮演着关键角色，其核心在于通过传感器和嵌入式软件实现对设备运行状态的实时监控与调整。当前市场上的智能控制系统多采用基础传感器和简单的反馈机制，能够实现基本的自动化操作，但面对复杂环境和多样化需求时，系统的响应速度和精确度往往难以满足要求。此外，系统在长时间运行中的稳定性也是一个亟待解决的问题，尤其是在高温、高湿等极端条件下，控制系统的可靠性容易受到影响。攻关难点：在不增加硬件成本的前提下，如何通过软件算法优化实现更快速、更精确的控制响应，同时确保系统在复杂环境下的稳定性。这需要在传感器数据处理算法、反馈控制机制以及系统容错设计等方面进行深入研究和突破。',
    matchReason: '1. 技术领域高度契合：用户输入的“智能控制在家电领域应用”与文档中的“智能控制系统优化”均聚焦智能控制技术在家电场景的研发，核心目标均为提升系统响应速度、精确度和稳定性。\n\n2. 需求痛点一致：用户提出的“机器学习优化家电控制”与文档中“通过软件算法优化控制响应”的攻关难点高度吻合，均强调算法优化（如传感器数据处理、反馈机制）对复杂环境的适应性。\n\n3. 应用场景重叠：用户研究涵盖空调、电磁炉等家电的智能联动，而文档提及企业产品涉及“空气炸锅”等家电，且均需解决极端环境（如高温高湿）下的可靠性问题。\n\n4. 技术互补性：用户项目的“异常检测与物联网技术”可补充文档企业对系统容错设计和远程操控的需求，形成技术协同潜力。\n\n综上，双方在技术方向、应用场景及研发痛点上深度匹配，具备合作或技术对接的基础。',
  },
];

/* 超过指定行数的文本：默认折叠，点击“更多”展开 */
function ClampText({ text, lines = 2 }: { text: string; lines?: number }) {
  const [expanded, setExpanded] = useState(false);
  const clampClass = lines === 3 ? 'line-clamp-3' : 'line-clamp-2';
  return (
    <div>
      <p className={`text-xs leading-relaxed text-slate-600 whitespace-pre-line ${expanded ? '' : clampClass}`}>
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

export function TalentExpertPage({ onBack }: TalentExpertPageProps) {
  const [selectedDirections, setSelectedDirections] = useState<number[]>([]);
  const [activeFusionTab, setActiveFusionTab] = useState<string | null>(null);

  const toggleDirection = (i: number) => {
    setSelectedDirections((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 + 标题 */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回
        </button>
        <h1 className="text-lg font-bold text-slate-900">人才智库</h1>
      </div>

      {/* 专家头部：头像 + 姓名 + 标签 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs px-6 py-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-lg bg-[#F0F5FF] text-[#0052D9] border border-[#D6E4FF] flex items-center justify-center text-xl font-bold shrink-0">
            {EXPERT.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-2xl font-black text-[#0052D9] leading-tight tracking-tight">
              {EXPERT.name}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {EXPERT.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-sm text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 基本信息 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-5 mb-6">
        <div className="text-base font-bold text-slate-900 mb-4">基本信息</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {EXPERT.basicInfo.map((item) => (
            <div key={item.label} className="flex items-start gap-2 text-xs">
              <span className="text-slate-400 shrink-0">{item.label}</span>
              <span className="text-slate-700 font-medium min-w-0 break-words flex-1">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 个人简介 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-5 mb-6">
        <div className="text-base font-bold text-slate-900 mb-3">个人简介</div>
        <ClampText text={EXPERT.bio} lines={3} />
      </div>

      {/* 科研方向 + 两新融合赋能 */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs p-5">
        <div className="text-base font-bold text-slate-900 mb-4">科研方向</div>

        {/* 可勾选科研方向（多选） */}
        <div className="flex flex-col gap-3">
          {EXPERT.directions.map((dir, i) => {
            const checked = selectedDirections.includes(i);
            return (
              <div
                key={i}
                onClick={() => toggleDirection(i)}
                className={`cursor-pointer rounded-lg border p-4 transition-all select-none ${
                  checked
                    ? 'border-[#0052D9] bg-[#F0F5FF]'
                    : 'border-slate-200 hover:border-[#D6E4FF]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 transition-all ${
                      checked
                        ? 'bg-[#0052D9] border-[#0052D9]'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 text-white" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 leading-snug">
                      {i + 1}、{dir.title}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed text-left mt-1">{dir.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 两新融合赋能 */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="text-base font-bold text-slate-900 mb-4">两新融合赋能</div>

          {selectedDirections.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-base text-slate-400">勾选科研方向，点击相关推荐</p>
            </div>
          )}

          {/* 推荐维度按钮 */}
          <div className="flex items-center gap-2">
            {FUSION_TABS.map((tab) => {
              const isActive = activeFusionTab === tab;
              const disabled = selectedDirections.length === 0;
              return (
                <button
                  key={tab}
                  type="button"
                  disabled={disabled}
                  onClick={() => setActiveFusionTab(tab)}
                  className={`px-5 py-2 text-sm font-semibold rounded-lg border transition-all ${
                    disabled
                      ? 'bg-white text-slate-300 border-slate-100 cursor-not-allowed'
                      : isActive
                        ? 'bg-[#0052D9] text-white border-[#0052D9] shadow-xs cursor-pointer'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#D6E4FF] hover:text-[#0052D9] cursor-pointer'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {selectedDirections.length > 0 && activeFusionTab && (
            <div className="mt-4">
              {activeFusionTab === '合作企业' ? (
                <div className="flex flex-col gap-4">
                  {ENTERPRISE_MATCHES.map((ent, idx) => (
                    <div key={ent.id} className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs px-5 py-4">
                      <div className="flex items-start gap-3 mb-3">
                        <span className="mt-0.5 w-5 h-5 rounded bg-[#0052D9] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-slate-900 leading-snug">{ent.name}</div>
                          {ent.topic && (
                            <div className="text-xs text-slate-500 font-medium mt-0.5">{ent.topic}</div>
                          )}
                        </div>
                      </div>

                      <div className="text-xs font-bold text-slate-800 mb-1.5">技术分析</div>
                      <ClampText text={ent.techAnalysis} />

                      <div className="mt-3 pt-3 border-t border-slate-100">
                        <div className="text-xs font-bold text-slate-800 mb-1.5">匹配理由</div>
                        <ClampText text={ent.matchReason} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-[#E5E7EB] rounded-lg shadow-xs py-16 text-center text-sm text-slate-400">
                  暂无匹配数据
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
