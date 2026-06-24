/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Search/Platform Categories
export type PlatformCategory = 'enterprise' | 'technology' | 'talent' | 'policy' | 'finance' | 'institution' | 'enterprise_analysis' | 'investment_analysis' | 'project_analysis' | 'investment_promotion' | 'industry_chain_map' | 'investment_list' | 'special_list' | 'capital_investment_cat' | 'bank_risk_analysis';

// Router Navigation Pages
export type PageID = 'home' | 'enterprise' | 'technology' | 'talent' | 'policy' | 'finance' | 'institution' | 'enterprise_analysis' | 'investment_analysis' | 'project_analysis' | 'investment_promotion' | 'capital_investment' | 'industry_chain' | 'special_list_page' | 'list_detail' | 'certification' | 'admin' | 'workspace' | 'ops_workspace' | 'institution_workspace';

// Search History Type
export interface SearchHistoryItem {
  id: string;
  keyword: string;
  category: PlatformCategory;
  timestamp: string;
}

// Enterprise Type
export interface EnterpriseData {
  name: string;
  englishName: string;
  tags: {
    green: string[];
    blue: string[];
    orange: string[];
  };
  creditCode: string;
  legalRepresentative: string;
  registeredCapital: string;
  phone: string;
  email: string;
  website: string;
  establishDate: string;
  address: string;
  description: string;
}

// Shareholder Info Type
export interface ShareholderItem {
  name: string;
  ratio: string;
  subscribedCapital: string;
  paidCapital: string;
}

// Honor Item Type
export interface HonorItem {
  title: string;
  level: string;
  year: string;
}

// Product Item Type
export interface ProductItem {
  name: string;
  purpose: string;
  status: string;
}

// Bid Item Type
export interface BidItem {
  date: string;
  title: string;
  buyer: string;
}

// Patent Item Type
export interface PatentItem {
  name: string;
  type: string;
  appId: string;
  status: string;
}

// Trademark Item Type
export interface TrademarkItem {
  name: string;
  category: string;
  regId: string;
  date: string;
  status: string;
}

// Software Copyright Type
export interface SoftCopyrightItem {
  approveDate: string;
  name: string;
  regId: string;
}

// Innovation Platform Type
export interface PlatformItem {
  name: string;
  level: string;
  province: string;
}

// Research Direction Type
export interface ResearchDirection {
  title: string;
  description: string;
}

// Talent Item Type
export interface TalentItem {
  name: string;
  institution: string;
  directions: ResearchDirection[];
  degree: string;
  title: string;
  biography: string;
  researchProjects: ResearchDirection[];
}

// Technology Match Result Type
export interface TechnologyMatch {
  id: string;
  name: string;
  description: string;
  brief: string;
  advantages: string[];
  analysis: {
    originality: number; // 1-5 stars
    originalityDesc: string;
    ipQuality: number;
    ipQualityDesc: string;
    maturity: number;
    maturityDesc: string;
    viability: number;
    viabilityDesc: string;
    teamPower: number;
    teamPowerDesc: string;
  };
  scenes: {
    title: string;
    desc: string;
  }[];
}

// Policy Item Type
export interface PolicyItem {
  id: string;
  title: string;
  source: string;
  date: string;
}

// Financial Credit Type
export interface FinanceItem {
  bank: string;
  product: string;
  description: string;
  type: string;
  term: string;
  repayment: string;
  limit: string;
}

// Institution Item Type
export interface InstitutionItem {
  name: string;
  address: string;
  description: string;
}

// =================== STATIC DATA / DATABASE ===================

export const DEFAULT_ENTERPRISE: EnterpriseData = {
  name: "杭州启明医疗器械股份有限公司",
  englishName: "Zhejiang Venus Medtech (Hangzhou) Co., Ltd.",
  tags: {
    green: ["港交所主板"],
    blue: ["高新技术企业", "省级单项冠军", "国家级小巨人", "科技服务类企业"],
    orange: ["生命健康产业"]
  },
  creditCode: "91330100691707450N",
  legalRepresentative: "lim hou-sen",
  registeredCapital: "44,101.1万元",
  phone: "0571-86759022",
  email: "venus@venusmedtech.com",
  website: "www.venusmedtech.com",
  establishDate: "2009-07-03",
  address: "浙江省杭州市滨江区江陵路88号2幢3楼311室",
  description: "杭州启明医疗器械股份有限公司是一家专注于结构性心脏病高值医疗器械研发与生产的港澳台投资上市企业。公司是致力于经导管心脏瓣膜微创治疗领域的开拓者，提供结构性心脏病领域的全套治疗方案，目前核心产品在中国及全球其他学术医疗机构中获得了广泛应用。"
};

export const SHAREHOLDERS_DATABASE: ShareholderItem[] = [
  {
    name: "无限售条件流通股",
    ratio: "99.00%",
    subscribedCapital: "--",
    paidCapital: "40,018,300"
  },
  {
    name: "有限售条件流通股",
    ratio: "2.00%",
    subscribedCapital: "930.3994",
    paidCapital: "--"
  }
];

export const HONORS_DATABASE: HonorItem[] = [
  { title: "专精特新小巨人企业", level: "国家级", year: "2023" },
  { title: "浙江省制造业单项冠军培育企业", level: "省级", year: "2023" },
  { title: "浙江省“浙江制造精品”", level: "省级", year: "2020" }
];

export const PRODUCTS_DATABASE: ProductItem[] = [
  { name: "VenusA-Valve", purpose: "主动脉瓣狭窄", status: "已上市" },
  { name: "VenusP-Valve", purpose: "肺动脉瓣疾病", status: "已上市" },
  { name: "Cardiovalve", purpose: "二尖瓣反流", status: "认证申请" }
];

export const BIDS_DATABASE: BidItem[] = []; // empty bid data as requested

export const PATENTS_DATABASE: PatentItem[] = [
  {
    name: "一种引导人工植入物形变的压握套装",
    type: "发明公布",
    appId: "CN202610312935.6",
    status: "专利公布"
  }
];

export const TRADEMARKS_DATABASE: TrademarkItem[] = [
  {
    name: "VENUSP PRO",
    category: "10类-医疗器械",
    regId: "2024-11-13",
    date: "2024-11-13",
    status: "商标已注册"
  }
];

export const SOFTWARE_COPYRIGHTS: SoftCopyrightItem[] = [
  {
    approveDate: "2024-07-15",
    name: "启明医疗仓库管理系统",
    regId: "2024SR0999964"
  }
];

export const INNOVATION_PLATFORMS: PlatformItem[] = [
  {
    name: "杭州启明医疗器械股份有限公司技术中心",
    level: "市级",
    province: "浙江省"
  }
];

export const TECH_KEYWORDS = [
  { label: "功能化生物基质材料", count: 1619 },
  { label: "高分子板业材料", count: 1823 },
  { label: "促内皮化生物材料", count: 1634 },
  { label: "可植入材料", count: 1543 },
  { label: "自褶皱裙边", count: 1789 }
];

export const TECH_MATCH_DATABASE: Record<string, TechnologyMatch[]> = {
  "default": [
    {
      id: "tech-1",
      name: "原创新型抗钙化耐久性介入主动脉瓣膜研发",
      brief: "本项目针对“介入主动脉瓣膜置换手术(TAVI)技术临床应用中所面临的耐久性核心问题”，我们围绕“抗钙化瓣膜新技术”研发，从组织免疫原性与交联剂双因素引发钙化发生机制入手...",
      description: "本项目针对“介入主动脉瓣膜置换手术(TAVI)技术临床应用中所面临的耐久性核心问题”，我们围绕“抗钙化瓣膜新技术”研发，从组织免疫原性与交联剂双因素引发钙化发生机制入手，通过联合脱细胞方法改进与应用新型天然交联剂的优势，开发获得2项抗钙化瓣膜材料制备新技术，已申请中国专利，正在进行PCT申请。利用细胞学实验与动物实验，验证了所制备的瓣叶材料抗钙化性、力学性能以及细胞相容性，均显著优于现市售产品。",
      advantages: [
        "抗钙化性能低于 1μg/mg 。与传统戊二醛交联相比，抗钙化性能降低数十倍，远低于现有市售产品。"
      ],
      analysis: {
        originality: 4,
        originalityDesc: "国内首创天然交联体系，鱼鳔基材全球差异化",
        ipQuality: 3,
        ipQualityDesc: "核心专利有效授权，国际布局有限",
        maturity: 3,
        maturityDesc: "TRL 5–6，产品雏形已成，临床前系统验证待完成",
        viability: 3,
        viabilityDesc: "市场需求强，但临床注册路径长、资金需求大",
        teamPower: 4,
        teamPowerDesc: "多学科交叉背景，国际访学经历，成果产出持续"
      },
      scenes: [
        {
          title: "高龄患者微创主动脉瓣置换手术中的抗钙化应用",
          desc: "在80岁以上高龄患者的TAVI手术中，新型抗钙化瓣膜可显著提升手术长期效果。传统生物瓣膜在高龄患者体内5年钙化率高达30%，而本产品通过专利脱细胞技术和天然交联剂处理，使瓣膜钙化沉积量控制在1μg/mg以下。手术中采用经导管介入方式，通过股动脉将压缩状态的瓣膜输送至主动脉瓣区，在X光引导下精确定位释放。术后CT随访显示，新型瓣膜在钙化易发的高磷血症患者中仍保持良好开闭功能，瓣口流速维持在1.5m/s以下。"
        }
      ]
    },
    {
      id: "tech-2",
      name: "主动脉瓣置换的多元辅助诊疗方案",
      brief: "我国瓣膜性心脏病患者约400万例，外科主动脉瓣置换术和经导管主动脉瓣置换术作为治疗瓣膜性心脏病的重要手段，综合治愈率却仅有56%。术中瓣膜选型难、定位难等问题是影响治疗效果的关键。本产品对患者主动脉CT影像进行三维重构，利用3D打印等技术制备主动脉实体模型和数字化模型...",
      description: "我国瓣膜性心脏病患者约400万例，外科主动脉瓣置换术和经导管主动脉瓣置换术作为治疗瓣膜性心脏病的重要手段，综合治愈率却仅有56%。术中瓣膜选型难、定位难等问题是影响治疗效果的关键。本产品对患者主动脉CT影像进行三维重构，利用3D打印等技术制备主动脉实体模型和数字化模型，分别进行粒子图像测速（PIV）和虚拟瓣膜植入模拟不同手术方案，以获取全局流场信息，结合图像智能识别进行综合评估，制定高度定制化的最优手术辅导规划。",
      advantages: [
        "大幅降低术后漏流等并发症概率，将手术综合规划用时缩短40%。",
        "国内首个高保真心血管数字孪生仿真流场拟合系统。"
      ],
      analysis: {
        originality: 5,
        originalityDesc: "医学影像CFD动力学分析与高保真3D打印流体力学匹配",
        ipQuality: 4,
        ipQualityDesc: "软著与设备发明专利构成闭环保障",
        maturity: 4,
        maturityDesc: "已在4家三甲医院开展科研临床验证",
        viability: 4,
        viabilityDesc: "医院采购意愿强烈，正加速申报创新医疗器械绿色通道",
        teamPower: 5,
        teamPowerDesc: "集结三甲大外科主任及上海交通大学医疗机器人团队"
      },
      scenes: [
        {
          title: "经股动脉介入主动脉瓣膜置换术（TAVI）术前数字化推演与实体演练",
          desc: "针对具有严重主动脉瓣狭窄并伴随极度钙化不对称的复杂病患，术前将患者的DICOM影像导入分析平台。提取关键力学层与几何尺寸创建三维软组织及钙化灶实体孪生模型，通过AI生成数字化虚拟移植物应变图。利用3D打印快速制造柔性结构件，安装至微升精密脉动流泵测试平台中，实施实体置换探路，精确定量由于瓣膜位置高低引起的跨瓣压差及冠脉漏流隐患，极大降低医生实操失误率。"
        }
      ]
    }
  ]
};

export const TALENTS_DATABASE: TalentItem[] = [
  {
    name: "章同华",
    institution: "长海医院",
    degree: "博士",
    title: "主任医师 / 教授",
    biography: "章同华，长海医院胸心外科教授，博士生导师，中华医学会胸心血管外科分会常务委员。长期致力于植介入医疗器械创新和无源瓣膜设计与开发，在微创人工心脏瓣膜置换领域的临床技术及产品提升上有三十余年学术和实践积淀。",
    directions: [
      {
        title: "无源植介入器械微创化技术革新",
        description: "随着微创外科技术的发展，如何使传统的心脏瓣膜置换等复杂手术变得更加安全便捷成为当前研究热点之一。章同华教授领导的研究小组正致力于开发一系列适用于微创手术路径下的新型无源植介入器械，比如可经导管递送的小型化人工瓣膜装置、低创伤性的封堵器等。这些创新产品需具备良好的操控性和定位准确性，并能在确保疗效的同时显著降低手术风险和恢复时间。为此，项目组将采用多学科交叉融合的方式，整合医学影像处理、机器人辅助导航等多个前沿科技领域的成果，力争实现从概念设计到原型制造再到临床验证全过程的技术突破。"
      },
      {
        title: "人工心脏瓣膜的临床应用与改进",
        description: "基于章同华教授在心血管植入领域尤其是人工心脏瓣膜方面积累的丰富经验，本研究旨在进一步探索不同类型人工心脏瓣膜（机械瓣膜和生物瓣膜）在临床应用中的长期效果及患者生活质量影响。通过回顾性分析大量病例资料，结合最新的材料科学进展，提出对现有瓣膜设计的改进建议，如优化血流动力学性能、提高耐久性和减少抗凝需求等，以期为未来人工心脏瓣膜的研发提供理论依据和技术支持。此外，还将重点关注围手术期管理策略的创新，包括术前评估标准制定、术后护理流程优化以及并发症预防措施等方面的研究，力求全面提升人工心脏瓣膜置换手术的安全性和有效性。"
      }
    ],
    researchProjects: [
      {
        title: "国家自然科学基金重点项目《全降解经导管介入心脏瓣膜复合生物相容性基质材料演化机理及服役周期动态调控》",
        description: "本课题深度探查聚乳酸类生物可降解结构对微血管重建与内皮侵入的多尺度引导关系，实现力学衰减曲线与原位组织新生增长的高度协同平衡。"
      }
    ]
  },
  {
    name: "常程康",
    institution: "上海交通大学",
    degree: "博士",
    title: "副教授",
    biography: "常程康，教授，博士生导师，江苏兴化人。现任上海应用技术学院材料学院教授、副院长、硕士生导师。2000年来，历任上海交通大学副教授、硕士生导师、博士生导师。长期从事无机功能材料及智能形状记忆材料的研究，主要研究方向为纳米材料、发光材料与新能源材料、形状记忆合金微创器械制备。",
    directions: [
      {
        title: "基于形状记忆合金的微创介入医疗器械设计",
        description: "形状记忆合金以其独特的热力学特性，在生物医学工程特别是微创手术器械领域展现出了巨大潜力。本方向开展超弹性镍钛合金多层复合材料超精密制造，调控血管迁徙通路迂曲各向同性抗撕裂水平。"
      }
    ],
    researchProjects: [
      {
        title: "长余辉发光材料Sr_4Al_(14)O_(25):Eu~(2+),Dy~(3+)的研究",
        description: "长余辉发光材料因其独特的光学性质，在应急照明、夜视显示等领域展现出广阔的应用前景。对其中激活剂离子的受激捕获、能级跃迁和浅陷阱深陷阱配比机制进行物理建模，极大提高光学利用时效。"
      },
      {
        title: "载Ti4+商级羟基磷灰石纳米粉体吸附消毒材料的制备及其应用",
        description: "随着环境污染问题日益严重，开发高效低成本的吸附消毒材料成为当前环境保护领域的热点之一。本课题利用离子溶剂热法，设计带有特定晶面配位活性点的羟基磷灰石多晶载体，针对有机高分子化合物具有强大的解聚降解效应。"
      }
    ]
  },
  {
    name: "张敏州",
    institution: "广州中医药大学",
    degree: "博士",
    title: "主任医师 / 广东省名中医",
    biography: "张敏州，广州中医药大学二级教授，博士生导师，胸痛中心主任，享受国务院政府特殊津贴专家。致力于中西医结合心血管危重症救治，开创了冠心病心肌梗死中西医结合微入干预新方法，大力推进心血管器质性退变材料在中医康复领域的匹配化服务。",
    directions: [
      {
        title: "退变性瓣膜病变及支架植入术后中西医结合心脏康复",
        description: "研究在TAVI或PCI手术后，生物相容性支架和介入瓣膜在心肌宿主环境中的应激机制，结合中草药小分子促进瓣膜内皮化进程并预防晚期血栓的机制。"
      }
    ],
    researchProjects: [
      {
        title: "省部共建重大支撑计划《植入式瓣膜流固耦合运动微观应力演化及中药精油促内皮分子屏障防护效应研究》",
        description: "通过临床高灵敏显像，追踪瓣膜置换术后冠脉顺应性变化及中医药干预后微血管新生指数，建立全疗程主动闭环保障方案。"
      }
    ]
  }
];

export const POLICIES_DATABASE: PolicyItem[] = [
  {
    id: "policy-1",
    title: "【浙江省】浙江省科学技术厅印发《关于支持企业主导实施省“尖兵”“领雁”项目的若干措施（试行）》的通知",
    source: "浙江省科学技术厅",
    date: "2026-03-30"
  },
  {
    id: "policy-2",
    title: "关于印发《浙江省“315”科技创新体系建设工程2026 年工作计划》的通知",
    source: "浙江省科学技术厅",
    date: "2026-02-03"
  }
];

export const FINANCE_DATABASE: FinanceItem[] = [
  {
    bank: "中国建设银行",
    product: "善新贷",
    description: "面向专精特新、高新技术、科技型等小微企业，纯信用贷款。",
    type: "纯信用",
    term: "3年（1-3年）",
    repayment: "先息后本，随借随还",
    limit: "1000万元"
  },
  {
    bank: "北京银行",
    product: "领航e贷 / 领航AI贷",
    description: "为“专精特新”企业量身打造的线上信用贷款产品，流程便捷，最快5分钟可出额度。",
    type: "信用",
    term: "—",
    repayment: "—",
    limit: "1000万-2000万元"
  },
  {
    bank: "招商银行",
    product: "科创贷",
    description: "面向专精特新、国家高新技术企业等，关注企业科创属性及创新能力，纯信用、可循环使用。",
    type: "纯信用为主，辅以自然人担保、融资担保公司担保等",
    term: "12个月",
    repayment: "随借随还",
    limit: "3000万元"
  }
];

export const INSTITUTION_DATABASE: InstitutionItem[] = [
  {
    name: "心脏大血管外科微创诊疗湖北省工程研究中心",
    address: "湖北省武汉市武昌区东湖路169号",
    description: "心脏大血管外科微创诊疗湖北省工程研究中心 位于湖北省武汉市武昌区东湖路169号，专注心血管重症置入、介入机械及生物学瓣叶寿命预测评估，承担多项国家级高值耗材评测及中试任务。"
  },
  {
    name: "心血管系统疾病江西省重点实验室",
    address: "江西省南昌市民德路1号",
    description: "心血管系统疾病江西省重点实验室 位于江西省南昌市民德路1号，深耕在结构性多模态血流动力学仿真领域，配备世界一流的高保真瓣膜疲劳测试系统，是华中及南方区域主要的科技匹配和成果评定机构。"
  },
  {
    name: "上海市组织工程研究重点实验室",
    address: "上海市黄浦区制造局路639号",
    description: "上海市组织工程研究重点实验室 位于上海市黄浦区制造局路639号，中国组织器官再生及可降解生物支架研发的重镇，致力于为心脏瓣膜、血管等植入软组织提供先进的抗钙化和促内皮化配对方案。"
  }
];

// Initial Search History
export const INITIAL_HISTORY: string[] = [
  "杭州五渡科技有限公司",
  "杭州技术转移转化有限公司",
  "杭州阿里巴巴科技有限公司",
  "杭州极兔科技有限公司",
  "浙江省电机汽车轮科技中心"
];
