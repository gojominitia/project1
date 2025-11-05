// src/components/layout/FeedFooterNav.jsx - FIXED NO RELOAD VERSION
import React from 'react';

const FeedFooterNav = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'explore', icon: 'fas fa-compass', label: 'Explore' },
    { id: 'rankings', icon: 'fas fa-trophy', label: 'Rankings' },
    { id: 'arguments', icon: 'fas fa-comments', label: 'Arguments' }
  ];

  const handleTabClick = (tabId) => {
    // Prevent page reload by using setActiveTab instead of preloader
    setActiveTab(tabId);
    
    // Optional: Update URL without reload (if you want URL to change)
    if (window.history && window.history.replaceState) {
      const newUrl = `${window.location.pathname}?tab=${tabId}`;
      window.history.replaceState({ path: newUrl }, '', newUrl);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border py-2 px-4 safe-area-inset-bottom md:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map(item => {
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className="flex flex-col items-center gap-1 flex-1 min-w-0 active:scale-95 transition-transform"
            >
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center 
                border-2 transition-all duration-200
                ${isActive 
                  ? 'bg-accent/10 border-accent text-accent' 
                  : 'bg-surface border-border text-text/70 hover:bg-surface/80'
                }
              `}>
                <i className={`text-lg ${item.icon}`}></i>
              </div>
              
              <span className={`text-xs font-medium transition-colors ${
                isActive ? 'text-accent' : 'text-text/60'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default FeedFooterNav;