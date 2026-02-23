
import React from 'react';

const MoreView: React.FC = () => {
  const sections = [
    {
      title: '发现',
      items: [
        { label: '视频中心', icon: 'movie', color: 'text-plAccent' },
        { label: '转会中心', icon: 'sync_alt', color: 'text-plNeon' },
        { label: '球迷社区', icon: 'forum', color: 'text-blue-400' },
      ]
    },
    {
      title: '会员',
      items: [
        { label: '我的勋章', icon: 'emoji_events', color: 'text-yellow-500' },
        { label: '英超专业版 (PL Pro)', icon: 'workspace_premium', color: 'text-orange-500' },
      ]
    },
    {
      title: '互动',
      items: [
        { label: '比分大竞猜', icon: 'sports_soccer', color: 'text-plNeon' },
        { label: '全场最佳球员投票', icon: 'star', color: 'text-plAccent' },
      ]
    }
  ];

  return (
    <div className="flex flex-col p-4 gap-8">
      {sections.map(section => (
        <div key={section.title}>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 px-2">{section.title}</h3>
          <div className="grid grid-cols-1 gap-1">
            {section.items.map(item => (
              <button key={item.label} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`size-10 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center ${item.color}`}>
                    <span className="material-symbols-outlined font-bold">{item.icon}</span>
                  </div>
                  <span className="text-sm font-black dark:text-slate-200">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:translate-x-1 transition-transform">chevron_right</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="flex flex-col items-center justify-center py-8 text-slate-400">
         <div className="size-12 bg-slate-200 dark:bg-white/10 rounded-2xl flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-plNeon font-bold">sports_soccer</span>
         </div>
         <p className="text-[10px] font-black uppercase tracking-widest">PL Fan Central v3.2.0</p>
         <p className="text-[9px] font-medium mt-1">© 2024 Premier League Official Data</p>
      </div>
    </div>
  );
};

export default MoreView;
