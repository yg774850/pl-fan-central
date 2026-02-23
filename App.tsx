
import React, { useState } from 'react';
import { NavigationTab } from './types';
import BottomNav from './components/BottomNav';
import HomeView from './views/HomeView';
import FixturesView from './views/FixturesView';
import StandingsView from './views/StandingsView';
import MyTeamView from './views/MyTeamView';
import FantasyView from './views/FantasyView';
import MoreView from './views/MoreView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <HomeView />;
      case 'fixtures': return <FixturesView />;
      case 'standings': return <StandingsView />;
      case 'myteam': return <MyTeamView />;
      case 'fantasy': return <FantasyView />;
      case 'more': return <MoreView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-plDark flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-plPurple/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-plPurple dark:bg-plNeon p-1.5 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-plNeon dark:text-plPurple font-bold">sports_soccer</span>
          </div>
          <h1 className="text-xl font-black tracking-tight dark:text-white text-plPurple">
            {activeTab === 'home' && '首页动态'}
            {activeTab === 'fixtures' && '赛程比分'}
            {activeTab === 'standings' && '积分榜'}
            {activeTab === 'myteam' && '我的球队'}
            {activeTab === 'fantasy' && '梦幻联赛'}
            {activeTab === 'more' && '更多'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-plPurple dark:text-plNeon">account_circle</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {renderView()}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
