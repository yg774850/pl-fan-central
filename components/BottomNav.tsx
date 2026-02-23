
import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'home', label: '首页', icon: 'home' },
    { id: 'fixtures', label: '赛程', icon: 'calendar_month' },
    { id: 'standings', label: '积分榜', icon: 'leaderboard' },
    { id: 'myteam', label: '我的球队', icon: 'shield' },
    { id: 'fantasy', label: '梦幻', icon: 'stars' },
    { id: 'more', label: '更多', icon: 'more_horiz' },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-[60] max-w-md mx-auto bg-white/95 dark:bg-plPurple/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 pt-3 pb-8 px-4">
      <div className="flex justify-around items-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === tab.id
                ? 'text-plPurple dark:text-plNeon scale-110'
                : 'text-slate-400 dark:text-slate-400/60'
            }`}
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: activeTab === tab.id ? "'FILL' 1" : "'FILL' 0" }}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-black">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
