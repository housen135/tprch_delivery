/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Building2, ExternalLink, MapPin, Phone, CircleDollarSign, Calendar, Fingerprint, ArrowLeft, CircleUserRound } from 'lucide-react';

interface EnterpriseMatch {
  name: string;
  status: string;
  legalRep: string;
  capital: string;
  establishDate: string;
  creditCode: string;
  phone: string;
  address: string;
  tags: string[];
}

const MATCH_RESULTS: EnterpriseMatch[] = [
  {
    name: '杭州海康威视数字技术股份有限公司',
    status: '存续',
    legalRep: '胡扬忠',
    capital: '916487.155万人民币',
    establishDate: '2001-11-30',
    creditCode: '91330000733796106P',
    phone: '暂无号码',
    address: '浙江省杭州市滨江区阡陌路555号',
    tags: ['守合同重信用企业', 'A股上市', '劳动保障诚信A级', '国家企业技术中心'],
  },
  {
    name: '广州海康威视技术有限公司',
    status: '注销企业',
    legalRep: '周治平',
    capital: '20000万人民币',
    establishDate: '2019-11-12',
    creditCode: '91440101MA5D1GWX0E',
    phone: '暂无号码',
    address: '广州市黄埔区中新知识城亿创街1号406房之39',
    tags: [],
  },
  {
    name: '武汉海康威视技术有限公司',
    status: '存续',
    legalRep: '金艳',
    capital: '60000万人民币',
    establishDate: '2018-01-19',
    creditCode: '91420100MA4KXL8L22',
    phone: '暂无号码',
    address: '武汉东湖新技术开发区软件园东路1号软件产业4.1期B4栋8层01室（自贸区武汉片区）',
    tags: ['经营年限全国同行前20%', '上市企业子公司'],
  },
  {
    name: '杭州海康威视电子有限公司',
    status: '存续',
    legalRep: '陈军科',
    capital: '38526.1217万人民币',
    establishDate: '2014-10-15',
    creditCode: '913301223112399591',
    phone: '暂无号码',
    address: '浙江省杭州市桐庐县桐庐经济开发区求是路299号',
    tags: ['A级纳税人', '拥有绿色资质', '权威产品认证', '权威管理体系认证'],
  },
  {
    name: '天津海康威视信息技术有限公司',
    status: '存续',
    legalRep: '徐礼荣',
    capital: '5000万人民币',
    establishDate: '2019-09-16',
    creditCode: '91120111MA06TBPXXB',
    phone: '暂无号码',
    address: '天津市西青经济技术开发区赛达新兴产业园C座6层6-833',
    tags: ['连续2年A级纳税人', '上市企业子公司'],
  },
  {
    name: '焦作海康威视网络科技有限公司',
    status: '存续',
    legalRep: '张涛',
    capital: '2000万人民币',
    establishDate: '2017-05-25',
    creditCode: '91410825MA42D5LC21',
    phone: '暂无号码',
    address: '温县司马大街中原鞋城3栋北1号',
    tags: ['A级纳税人', '政府供应商', '经营年限全国同行前20%', '绝对控股1家公司'],
  },
  {
    name: '杭州海康威视科技有限公司',
    status: '存续',
    legalRep: '陈军科',
    capital: '100000万人民币',
    establishDate: '2009-03-06',
    creditCode: '91330108685810195B',
    phone: '暂无号码',
    address: '浙江省杭州市滨江区东流路700号2号楼',
    tags: ['劳动保障诚信A级', '拥有多项著作权', '拥有高价值专利', '权威产品认证'],
  },
  {
    name: '郑州海康威视科技有限公司',
    status: '存续',
    legalRep: '陈军科',
    capital: '30000万人民币',
    establishDate: '2023-12-29',
    creditCode: '91410100MAD97YCL83',
    phone: '暂无号码',
    address: '郑州经济技术开发区航海东路1766号中兴产业园85号楼4楼02室',
    tags: ['政府供应商', '2024年公开项目中标', '上市企业子公司', '国有企业'],
  },
  {
    name: '重庆海康威视科技有限公司',
    status: '存续',
    legalRep: '陈军科',
    capital: '10000万人民币',
    establishDate: '2011-03-15',
    creditCode: '91500104569932806X',
    phone: '暂无号码',
    address: '重庆市大渡口区建桥工业园C区海康路118号',
    tags: ['A级纳税人', '劳动保障诚信A级', '国有企业', '拥有多项著作权'],
  },
  {
    name: '杭州海康威视通讯技术有限公司',
    status: '存续',
    legalRep: '赵国辉',
    capital: '1000万人民币',
    establishDate: '2016-08-25',
    creditCode: '91330108MA27YJ5J1T',
    phone: '暂无号码',
    address: '浙江省杭州市富阳区大源镇阳平山路719号第3幢',
    tags: ['权威管理体系认证', '拥有实用新型专利', '拥有著作权', '权威产品认证'],
  },
];

interface EnterpriseMatchPageProps {
  /** 搜索关键词（企业洞察的输入） */
  keyword: string;
  /** 返回上一页 */
  onBack: () => void;
  /** 选中某个企业，进入其详情 */
  onSelectEnterprise: (name: string) => void;
}

/* 把公司名中的关键词（如「海康威视」）标红 */
function highlightName(name: string, kw: string): React.ReactNode {
  const key = kw?.trim();
  if (!key) return name;
  const idx = name.indexOf(key);
  if (idx === -1) return name;
  return (
    <>
      {name.slice(0, idx)}
      <span className="text-red-600">{name.slice(idx, idx + key.length)}</span>
      {name.slice(idx + key.length)}
    </>
  );
}

export function EnterpriseMatchPage({ keyword, onBack, onSelectEnterprise }: EnterpriseMatchPageProps) {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-slate-50/30">
      {/* 顶部：返回 + 标题 + 当前搜索词 */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0052D9] hover:border-[#D6E4FF] shadow-xs cursor-pointer transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          返回
        </button>
        <div className="text-sm text-slate-500">
          企业洞察 · 为您匹配到
          <span className="font-bold text-[#0052D9] mx-1">{MATCH_RESULTS.length}</span>
          家与
          <span className="font-bold text-slate-900 mx-1">「{keyword}」</span>
          相关的企业
        </div>
      </div>

      {/* 所有匹配企业 —— 单行一条，垂直排列 */}
      <div className="flex flex-col gap-3">
        {MATCH_RESULTS.map((ent, idx) => (
          <motion.div
            key={ent.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.04 * idx }}
            className="bg-white border border-[#E5E7EB] rounded-xl shadow-xs hover:shadow-md hover:border-[#D6E4FF] transition-all cursor-pointer px-5 py-4 flex items-start gap-4"
            onClick={() => onSelectEnterprise(ent.name)}
          >
            {/* 企业图标 */}
            <div className="w-10 h-10 rounded-lg bg-[#F0F5FF] text-[#0052D9] border border-[#D6E4FF] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>

            {/* 信息主体 */}
            <div className="flex-1 min-w-0">
              {/* 公司名 + 状态 */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-[15px] font-bold text-slate-900">
                  {highlightName(ent.name, keyword)}
                </span>
                <span className={`text-[10px] font-bold rounded px-1.5 py-0.5 ${
                  ent.status === '存续'
                    ? 'text-emerald-600 bg-emerald-50 border border-emerald-100'
                    : 'text-rose-500 bg-rose-50 border border-rose-100'
                }`}>
                  {ent.status}
                </span>
              </div>

              {/* 标签 */}
              {ent.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {ent.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md text-[#0052D9] bg-[#F0F5FF] border border-[#D6E4FF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* 工商信息网格 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mt-2.5">
                <InfoRow icon={<CircleUserRound className="w-3.5 h-3.5" />} label="法定代表人" value={ent.legalRep} />
                <InfoRow icon={<CircleDollarSign className="w-3.5 h-3.5" />} label="注册资本" value={ent.capital} />
                <InfoRow icon={<Calendar className="w-3.5 h-3.5" />} label="成立时间" value={ent.establishDate} />
                <InfoRow icon={<Fingerprint className="w-3.5 h-3.5" />} label="社会信用代码" value={ent.creditCode} />
                <InfoRow icon={<Phone className="w-3.5 h-3.5" />} label="电话" value={ent.phone} />
                <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} label="地址" value={ent.address} />
              </div>
            </div>

            <ExternalLink className="w-4 h-4 text-slate-300 shrink-0 self-center" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 text-xs">
      <span className="text-slate-400 mt-0.5 shrink-0">{icon}</span>
      <span className="text-slate-400 shrink-0">{label}</span>
      <span className="text-slate-700 font-medium min-w-0 break-words flex-1">{value}</span>
    </div>
  );
}
