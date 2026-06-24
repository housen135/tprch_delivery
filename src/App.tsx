/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HomeSearch } from './components/HomeSearch';
import { EnterprisePage } from './components/EnterprisePage';
import { TechnologyPage } from './components/TechnologyPage';
import { TalentPage } from './components/TalentPage';
import { PolicyPage } from './components/PolicyPage';
import { FinancePage } from './components/FinancePage';
import { InstitutionPage } from './components/InstitutionPage';
import { AdminPage } from './components/AdminPage';
import { WorkspacePage } from './components/WorkspacePage';
import { EnterpriseAnalysisPage } from './components/EnterpriseAnalysisPage';
import { InvestmentPromotionPage } from './components/InvestmentPromotionPage';
import { CapitalInvestmentPage } from './components/CapitalInvestmentPage';
import { IndustryChainPage } from './components/IndustryChainPage';
import { SpecialListPage } from './components/SpecialListPage';
import { ListDetailPage } from './components/ListDetailPage';
import { OpsWorkspacePage } from './components/OpsWorkspacePage';
import { InstitutionWorkspacePage } from './components/InstitutionWorkspacePage';
import { AuthModals, EnterpriseCertification } from './components/AuthModals';
import { PageID, PlatformCategory, INITIAL_HISTORY } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageID>('home');
  const [loggedInCompany, setLoggedInCompany] = useState<string | null>('杭州启明医疗器械股份有限公司');
  const [historyList, setHistoryList] = useState<string[]>(INITIAL_HISTORY);
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('enterprise');
  const [searchKeyword, setSearchKeyword] = useState('高分子瓣叶材料在经导管介入环境下的多模态力学耦合失效机制建模与寿命预测');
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
    else if (category === 'policy') setCurrentPage('policy');
    else if (category === 'finance') setCurrentPage('finance');
    else if (category === 'institution') setCurrentPage('institution');
    else if (category === 'enterprise_analysis') setCurrentPage('enterprise_analysis');
    else if (category === 'investment_analysis') setCurrentPage('enterprise_analysis');
    else if (category === 'project_analysis') setCurrentPage('enterprise_analysis');
    else if (category === 'bank_risk_analysis') setCurrentPage('enterprise_analysis');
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
      setCurrentPage('enterprise');
    } else if (category === 'technology') {
      setCurrentPage('technology');
    } else if (category === 'talent') {
      setCurrentPage('talent');
    } else if (category === 'policy') {
      setCurrentPage('policy');
    } else if (category === 'finance') {
      setCurrentPage('finance');
    } else if (category === 'institution') {
      setCurrentPage('institution');
    } else if (category === 'enterprise_analysis' || category === 'investment_analysis' || category === 'project_analysis' || category === 'bank_risk_analysis') {
      setCurrentPage('enterprise_analysis');
    } else if (category === 'capital_investment_cat') {
      setCurrentPage('capital_investment');
    } else if (category === 'industry_chain_map') {
      setCurrentPage('industry_chain');
    } else if (category === 'special_list') {
      setCurrentPage('special_list_page');
    } else if (category === 'investment_promotion' || category === 'investment_list') {
      setCurrentPage('investment_promotion');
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
      case 'technology':
        return <TechnologyPage searchKeyword={searchKeyword} />;
      case 'talent':
        return <TalentPage searchKeyword={searchKeyword} />;
      case 'policy':
        return <PolicyPage />;
      case 'finance':
        return <FinancePage />;
      case 'institution':
        return <InstitutionPage />;
      case 'certification':
        return (
          <EnterpriseCertification
            companyName={loggedInCompany || '自定义注册企业'}
            onClose={() => setCurrentPage('home')}
          />
        );
      case 'admin':
        return (
          <AdminPage
            currentPage={currentPage}
            historyList={historyList}
            onClearHistory={handleClearHistory}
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
      case 'enterprise_analysis':
        return <EnterpriseAnalysisPage />;
      case 'investment_promotion':
        return <InvestmentPromotionPage onNavigate={(page: string) => setCurrentPage(page as PageID)} />;
      case 'capital_investment':
        return <CapitalInvestmentPage />;
      case 'industry_chain':
        return <IndustryChainPage />;
      case 'special_list_page':
        return <SpecialListPage onNavigate={(page: string) => setCurrentPage(page as PageID)} />;
      case 'list_detail':
        return <ListDetailPage onNavigate={(page: string) => setCurrentPage(page as PageID)} />;
      case 'ops_workspace':
        return <OpsWorkspacePage />;
      case 'institution_workspace':
        return <InstitutionWorkspacePage />;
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
      
      {/* 1. Left site navigation menu (Default collapsed) */}
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* 2. Primary layout body wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Row Panel */}
        <Header 
          loggedInCompany={loggedInCompany}
          onLogout={handleLogout}
          onOpenLogin={() => setAuthModalOpen(true)}
          setCurrentPage={setCurrentPage}
          onSearchZhejiangVenus={handleSearchZhejiangVenus}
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
              className="w-full h-full"
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>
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
