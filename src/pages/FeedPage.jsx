// src/pages/FeedPage.jsx - FIXED LOADING STATES
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useModal } from '../contexts/ModalContext';

// Layout Components
import FeedHeader from '../components/layout/headers/FeedHeader';
import DesktopHeader from '../components/layout/DesktopHeader';
import DesktopSidebar from '../components/layout/DesktopSidebar';
import FeedFooterNav from '../components/layout/FeedFooterNav';

// Content Components
import ExploreContent from '../components/feed/ExploreContent';
import RankingsContent from '../components/feed/RankingsContent';
import ArgumentsContent from '../components/feed/ArgumentsContent';

const FeedPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('explore');
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { openModal } = useModal();

  // Mock current user
  const currentUser = localStorage.getItem('user') 
    ? JSON.parse(localStorage.getItem('user'))
    : null;

  // Reliable mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800); // Simulate initial load time

    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  // Set active tab from URL params with loading state
  useEffect(() => {
    const tab = searchParams.get('tab');
    
    if (!tab) {
      setSearchParams({ tab: 'explore' });
      setActiveTab('explore');
    } else if (['explore', 'rankings', 'arguments'].includes(tab)) {
      // Only show loading if tab is actually changing
      if (tab !== activeTab) {
        setIsTabLoading(true);
        setTimeout(() => {
          setActiveTab(tab);
          setIsTabLoading(false);
        }, 400); // Simulate tab loading time
      }
    } else {
      setSearchParams({ tab: 'explore' });
      setActiveTab('explore');
    }
  }, [searchParams, setSearchParams, activeTab]);

  // Handle tab change with loading state
  const handleTabChange = useCallback((tab) => {
    if (tab === activeTab) return; // Don't reload same tab
    
    setIsTabLoading(true);
    setSearchParams({ tab });
    
    // Simulate loading time for smooth transition
    setTimeout(() => {
      setActiveTab(tab);
      setIsTabLoading(false);
    }, 300);
  }, [activeTab, setSearchParams]);

  // Search functionality
  const handleSearchClick = useCallback(() => {
    openModal('search');
  }, [openModal]);

  const handleSearchQueryChange = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Content handlers
  const handleViewRanking = useCallback((ranking) => {
    if (!currentUser) {
      openModal('auth');
      return;
    }
    if (window.showInappPreloader) {
      window.showInappPreloader(`/ranking/${ranking.id}`);
    }
  }, [currentUser, openModal]);

  const handleViewArgument = useCallback((argument) => {
    if (!currentUser) {
      openModal('auth');
      return;
    }
    if (window.showInappPreloader) {
      window.showInappPreloader(`/argument/${argument.id}`);
    }
  }, [currentUser, openModal]);

  const handleExploreTopic = useCallback((topic) => {
    if (!currentUser) {
      openModal('auth');
      return;
    }
    if (window.showInappPreloader) {
      window.showInappPreloader(`/explore/topic/${topic.id}`);
    }
  }, [currentUser, openModal]);

  // Render loading spinner
  const renderLoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mb-4"></div>
      <p className="text-text/60 text-lg">Loading feed...</p>
    </div>
  );

  // Render active content
  const renderContent = () => {
    // Show loading state when switching tabs
    if (isTabLoading) {
      return renderLoadingSpinner();
    }

    const contentProps = {
      currentUser,
      onViewRanking: handleViewRanking,
      onViewArgument: handleViewArgument,
      onExploreTopic: handleExploreTopic
    };

    switch (activeTab) {
      case 'rankings':
        return <RankingsContent {...contentProps} />;
      case 'arguments':
        return <ArgumentsContent {...contentProps} />;
      case 'explore':
      default:
        return <ExploreContent {...contentProps} />;
    }
  };

  // Initial loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent"></div>
          <p className="text-text/60 text-lg">Loading feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text">
      {/* Mobile Header */}
      {isMobile && (
        <FeedHeader
          onGetStarted={() => openModal('auth')}
          searchQuery={searchQuery}
          onSearchQueryChange={handleSearchQueryChange}
          onSearchIconClick={handleSearchClick}
        />
      )}

      {/* Desktop Header */}
      {!isMobile && (
        <DesktopHeader
          currentUser={currentUser}
          onSearchClick={handleSearchClick}
        />
      )}

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <DesktopSidebar
            activeTab={activeTab}
            setActiveTab={handleTabChange}
          />
        )}

        {/* Main Content */}
        <main className={`
          flex-1 w-full
          ${!isMobile ? 'lg:ml-0' : ''}
          transition-all duration-300
          ${isMobile ? 'pb-20' : ''}
        `}>
          {/* Mobile header spacer */}
          {isMobile && <div className="h-16" />}
          
          {/* Content Area */}
          <div className="w-full max-w-full overflow-x-hidden">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile Footer Navigation */}
      {isMobile && (
        <FeedFooterNav
          activeTab={activeTab}
          setActiveTab={handleTabChange}
        />
      )}
    </div>
  );
};

export default FeedPage;