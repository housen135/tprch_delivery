/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeSearch } from './components/HomeSearch';
import { LocalDashboard } from './components/LocalDashboard';
import { EnterprisePage } from './components/EnterprisePage';
import { EnterpriseMatchPage } from './components/EnterpriseMatchPage';
import { DemandMatchPage } from './components/DemandMatchPage';
import { TalentMatchPage } from './components/TalentMatchPage';
import { ThinkTankPage } from './components/ThinkTankPage';
import { TechnologyPage } from './components/TechnologyPage';
import { TechAchievementPage } from './components/TechAchievementPage';
import { DualDemandPage } from './components/DualDemandPage';
import { TalentPage } from './components/TalentPage';
import { TalentExpertPage } from './components/TalentExpertPage';
import { InstitutionPage } from './components/InstitutionPage';
import { InstitutionMatchPage } from './components/InstitutionMatchPage';
import { WorkspacePage } from './components/WorkspacePage';
import { AuthModals, EnterpriseCertification } from './components/AuthModals';
import { PageID, PlatformCategory, INITIAL_HISTORY } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageID>('home');
  const [loggedInCompany, setLoggedInCompany] = useState<string | null>('杭州启明医疗器械股份有限公司');
  const [historyList, setHistoryList] = useState<string[]>(INITIAL_HISTORY);
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('enterprise');
  const [searchKeyword, setSearchKeyword] = useState('高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测');
  const [enterpriseMatchKeyword, setEnterpriseMatchKeyword] = useState('海康威视');
  const [talentMatchKeyword, setTalentMatchKeyword] = useState('孙志锋');
  const [institutionMatchKeyword, setInstitutionMatchKeyword] = useState('实验室');
  const [demandKeyword, setDemandKeyword] = useState('高收率四氯苯酐水洗工艺研发');
  const [workspaceTab, setWorkspaceTab] = useState<'profile' | 'requirement' | 'history'>('profile');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  
  // Handler to search Zhejiang Venus directly when clicking sidebar shortcuts or Enterprise panels
  const handleSearchZhejiangVenus = (category: PlatformCategory) => {
    setActiveCategory(category);
    const companyName = '杭州启明医疗器械股份有限公司';
    
    // Add to search history if not already there
    if (!historyList.includes(companyName)) {
      setHistoryList(prev => [companyName, ...prev]);
    }
    
    // Route page depending on selected category
    if (category === 'enterprise') setCurrentPage('enterprise');
    else if (category === 'technology') setCurrentPage('technology');
    else if (category === 'talent') setCurrentPage('talent');
    else if (category === 'institution') setCurrentPage('institution');
  };

  // Main search action handler from Home search box or recommendation chips
  const handleSearch = (keyword: string, category: PlatformCategory) => {
    setActiveCategory(category);
    
    // Deduplicate and push search keyword to history list
    if (keyword && !historyList.includes(keyword)) {
      setHistoryList(prev => [keyword, ...prev]);
    }

    setSearchKeyword(keyword);

    // Direct routing maps
    if (category === 'enterprise') {
      // 企业洞察：先进模糊匹配页，供用户精准选择企业
      setEnterpriseMatchKeyword(keyword);
      setCurrentPage('enterprise_match');
    } else if (category === 'technology') {
      // 技术探索（首页搜索）→ 独立技术成果页
      setCurrentPage('tech_achievement');
    } else if (category === 'talent') {
      // 人才智库（首页搜索）→ 先进模糊匹配页，供用户精准选择专家
      setTalentMatchKeyword(keyword);
      setCurrentPage('talent_match');
    } else if (category === 'institution') {
      // 机构导航（首页搜索）→ 匹配页，列出全部机构
      setInstitutionMatchKeyword(keyword);
      setCurrentPage('institution_match');
    } else if (category === 'demand') {
      // 需求分析：落地到独立的需求匹配页
      setDemandKeyword(keyword);
      setCurrentPage('demand_match');
    }
  };

  const handleClearHistory = () => {
    setHistoryList([]);
  };

  const handleAddHistory = (keyword: string) => {
    if (keyword && !historyList.includes(keyword)) {
      setHistoryList(prev => [keyword, ...prev]);
    }
  };

  const handleLogout = () => {
    setLoggedInCompany(null);
  };

  const handleLoginSuccess = (companyName: string) => {
    setLoggedInCompany(companyName);
  };

  // Render Page Content conditionally
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <LocalDashboard
            onStartSearch={() => setCurrentPage('search')}
            onSearchCategory={handleSearch}
            onPublish={() => {
              setWorkspaceTab('requirement');
              setCurrentPage('workspace');
            }}
          />
        );
      case 'search':
        return (
          <HomeSearch
            onSearch={handleSearch}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            historyList={historyList}
            onClearHistory={handleClearHistory}
            onAddHistory={handleAddHistory}
            onNavigateToWorkspace={() => { setWorkspaceTab('history'); setCurrentPage('workspace'); }}
          />
        );
      case 'enterprise':
        return <EnterprisePage onNavigateToCategory={handleSearchZhejiangVenus} />;
      case 'enterprise_match':
        return (
          <EnterpriseMatchPage
            keyword={enterpriseMatchKeyword}
            onBack={() => setCurrentPage('search')}
            onSelectEnterprise={() => setCurrentPage('enterprise')}
          />
        );
      case 'demand_match':
        return (
          <DemandMatchPage
            keyword={demandKeyword}
            onBack={() => setCurrentPage('search')}
          />
        );
      case 'think_tank':
        return (
          <ThinkTankPage
            onBack={() => setCurrentPage('home')}
            onSelectEnterprise={() => setCurrentPage('enterprise')}
          />
        );
      case 'dual_demand':
        return (
          <DualDemandPage
            onBack={() => setCurrentPage('home')}
            onPublish={(type) => {
              setWorkspaceTab('requirement');
              setCurrentPage('workspace');
            }}
          />
        );
      case 'tech_achievement':
        return (
          <TechAchievementPage
            keyword={searchKeyword}
            onBack={() => setCurrentPage('search')}
          />
        );
      case 'technology':
        return <TechnologyPage searchKeyword={searchKeyword} onBack={() => setCurrentPage('enterprise')} />;
      case 'talent_expert':
        return (
          <TalentExpertPage
            onBack={() => setCurrentPage('search')}
          />
        );
      case 'talent_match':
        return (
          <TalentMatchPage
            keyword={talentMatchKeyword}
            onBack={() => setCurrentPage('search')}
            onSelectExpert={() => setCurrentPage('talent_expert')}
          />
        );
      case 'talent':
        return <TalentPage searchKeyword={searchKeyword} onBack={() => setCurrentPage('enterprise')} />;
      case 'institution':
        return <InstitutionPage onBack={() => setCurrentPage('enterprise')} />;
      case 'institution_match':
        return (
          <InstitutionMatchPage
            keyword={institutionMatchKeyword}
            onBack={() => setCurrentPage('search')}
            onSelectInstitution={() => setCurrentPage('institution')}
          />
        );
      case 'certification':
        return (
          <EnterpriseCertification
            companyName={loggedInCompany || '自定义注册企业'}
            onClose={() => setCurrentPage('home')}
          />
        );
      case 'workspace':
        return (
          <WorkspacePage
            companyName={loggedInCompany || '未登录企业'}
            searchHistory={historyList}
            initialTab={workspaceTab}
          />
        );
      default:
        return (
          <div className="flex-1 flex items-center justify-center text-xs font-semibold text-slate-400">
            板块正在算力建设中...
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans">

      {/* 1. Left site navigation menu (非首页显示) */}
      {currentPage !== 'home' && (
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* 2. Primary layout body wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">

        {/* Top Header Row Panel（全页面统一顶栏） */}
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          loggedInCompany={loggedInCompany}
          onLogout={handleLogout}
          onOpenLogin={() => setAuthModalOpen(true)}
        />

        {/* Content Viewer viewport */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -7 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full"
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>

          {/* 页面底部信息（仅首页显示） */}
          {currentPage === 'home' && <Footer />}
        </main>
      </div>

      {/* 3. Authentication dialog container */}
      <AuthModals
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onShowCertification={() => {
          setCurrentPage('certification');
        }}
      />

    </div>
  );
}