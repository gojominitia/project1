// src/components/layout/DesktopSidebar.jsx - IMPROVED VERSION
import React, { useState } from 'react';

const DesktopSidebar = ({ activeTab, setActiveTab }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const navigationSections = [
    {
      title: 'Main Feed',
      items: [
        { 
          id: 'explore', 
          icon: 'fas fa-compass', 
          label: 'Explore', 
          description: 'Discover trending content',
          badge: 'Hot',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/feed?tab=explore');
            }
          }
        },
        { 
          id: 'rankings', 
          icon: 'fas fa-trophy', 
          label: 'Rankings', 
          description: 'Community voted rankings',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/feed?tab=rankings');
            }
          }
        },
        { 
          id: 'arguments', 
          icon: 'fas fa-comments', 
          label: 'Arguments', 
          description: 'Join hot debates',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/feed?tab=arguments');
            }
          }
        },
        { 
          id: 'trending', 
          icon: 'fas fa-fire', 
          label: 'Trending', 
          description: "What's popular now",
          badge: 'New',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/feed?tab=trending');
            }
          }
        }
      ]
    },
    {
      title: 'Categories',
      items: [
        { 
          id: 'movies', 
          icon: 'fas fa-film', 
          label: 'Movies & TV', 
          description: 'Film rankings and debates',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/category/movies');
            }
          }
        },
        { 
          id: 'technology', 
          icon: 'fas fa-laptop', 
          label: 'Technology', 
          description: 'Tech reviews and comparisons',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/category/technology');
            }
          }
        },
        { 
          id: 'gaming', 
          icon: 'fas fa-gamepad', 
          label: 'Gaming', 
          description: 'Games and consoles',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/category/gaming');
            }
          }
        }
      ]
    },
    {
      title: 'Create Content',
      items: [
        { 
          id: 'create-ranking', 
          icon: 'fas fa-plus-circle', 
          label: 'Create Ranking', 
          description: 'Start your own top 10 list',
          featured: true,
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/create-ranking');
            }
          }
        },
        { 
          id: 'start-debate', 
          icon: 'fas fa-comments', 
          label: 'Start Debate', 
          description: 'Create a new argument',
          action: () => {
            if (window.showInappPreloader) {
              window.showInappPreloader('/create-argument');
            }
          }
        }
      ]
    }
  ];

  return (
    <aside className={`
      hidden lg:flex flex-col bg-surface border-r border-border 
      transition-all duration-300 ease-in-out h-screen sticky top-0
      ${isExpanded ? 'w-80' : 'w-20'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {isExpanded && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <i className="fas fa-trophy text-white text-sm"></i>
            </div>
            <div>
              <span className="font-bold text-text block">YOTop10</span>
              <span className="text-xs text-muted">Community</span>
            </div>
          </div>
        )}
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 rounded-lg hover:bg-background transition-all text-muted hover:text-text"
          title={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <i className={`fas fa-chevron-${isExpanded ? 'left' : 'right'} text-sm`}></i>
        </button>
      </div>

      {/* Navigation Content */}
      <div className="flex-1 overflow-y-auto py-4">
        {navigationSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6 last:mb-0">
            {/* Section Title */}
            {isExpanded && (
              <div className="px-4 mb-3">
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">
                  {section.title}
                </h3>
              </div>
            )}

            {/* Section Items */}
            <div className="space-y-1 px-2">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  onClick={item.action}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-xl transition-all group relative
                    ${activeTab === item.id 
                      ? 'bg-accent/10 text-accent border border-accent/20' 
                      : 'hover:bg-background text-text hover:border-border'
                    }
                    ${isExpanded ? 'justify-start' : 'justify-center'}
                    border border-transparent
                  `}
                >
                  {/* Icon */}
                  <div className={`
                    flex-shrink-0 rounded-lg flex items-center justify-center transition-all
                    ${item.featured 
                      ? 'bg-accent text-white' 
                      : activeTab === item.id 
                        ? 'bg-accent/20 text-accent' 
                        : 'bg-background text-muted group-hover:bg-accent/10 group-hover:text-accent'
                    }
                    ${isExpanded ? 'w-10 h-10' : 'w-12 h-12'}
                  `}>
                    <i className={`${item.icon} ${isExpanded ? 'text-sm' : 'text-base'}`}></i>
                  </div>
                  
                  {/* Text Content - Only when expanded */}
                  {isExpanded && (
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">{item.label}</span>
                        {item.badge && (
                          <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-xs font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted truncate">{item.description}</p>
                    </div>
                  )}

                  {/* Tooltip for collapsed state */}
                  {!isExpanded && (
                    <div className="absolute left-14 bg-gray-900 text-white text-xs py-1.5 px-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none shadow-lg">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-gray-300 text-xs">{item.description}</div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      {isExpanded && (
        <div className="p-4 border-t border-border bg-background">
          <div className="space-y-2 text-xs text-muted">
            <div className="flex justify-between">
              <button 
                onClick={() => window.showInappPreloader && window.showInappPreloader('/about')}
                className="hover:text-text transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => window.showInappPreloader && window.showInappPreloader('/help')}
                className="hover:text-text transition-colors"
              >
                Help
              </button>
            </div>
            <div className="flex justify-between">
              <button 
                onClick={() => window.showInappPreloader && window.showInappPreloader('/privacy')}
                className="hover:text-text transition-colors"
              >
                Privacy
              </button>
              <button 
                onClick={() => window.showInappPreloader && window.showInappPreloader('/terms')}
                className="hover:text-text transition-colors"
              >
                Terms
              </button>
            </div>
          </div>

          {/* Version */}
          <div className="text-center mt-3 pt-3 border-t border-border">
            <span className="text-muted text-xs">YOTop10 v1.0.0</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default DesktopSidebar;