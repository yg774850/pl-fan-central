
import React from 'react';

const FantasyView: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Stats Board */}
      <div className="flex flex-wrap gap-3 p-4">
        <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-2xl p-4 bg-plNeon text-plPurple shadow-xl shadow-plNeon/10">
          <p className="text-[11px] font-black uppercase tracking-wider opacity-70 leading-none">当前比赛周积分</p>
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-4xl font-black leading-none italic">84</p>
            <span className="text-xs font-black">+12</span>
          </div>
        </div>
        <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-2xl p-4 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-wider leading-none">总分</p>
          <p className="text-3xl font-black mt-2 dark:text-white italic">1,240</p>
        </div>
        <div className="flex min-w-[100px] flex-1 flex-col gap-1 rounded-2xl p-4 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-wider leading-none">全球排名</p>
          <div className="flex items-center gap-1 mt-2">
            <span className="material-symbols-outlined text-plNeon text-lg font-black">trending_up</span>
            <p className="text-3xl font-black dark:text-white italic">15.4万</p>
          </div>
        </div>
      </div>

      {/* My Team Pitch Preview */}
      <section className="px-4">
         <div className="flex items-center justify-between mb-3">
           <h3 className="text-lg font-black tracking-tight dark:text-white">我的阵容</h3>
           <span className="text-plNeon text-[10px] font-black uppercase tracking-widest bg-plNeon/10 px-2 py-1 rounded">3-4-3 阵型</span>
         </div>
         <div className="rounded-3xl overflow-hidden bg-gradient-to-b from-emerald-800 to-emerald-950 p-6 border-4 border-white/5 shadow-2xl relative">
            {/* Pitch Markings */}
            <div className="absolute inset-0 border border-white/10 m-4 rounded-t-full opacity-50"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 border-t border-x border-white/10 opacity-30"></div>

            <div className="relative space-y-8">
              {/* Forwards */}
              <div className="flex justify-around items-end">
                {[
                  { name: '哈兰德', score: '13', captain: true },
                  { name: '沃特金斯', score: '5', captain: false },
                  { name: '伊萨克', score: '2', captain: false }
                ].map((p, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div className={`size-12 rounded-full bg-slate-200 border-2 shadow-lg transition-transform group-active:scale-95 ${p.captain ? 'border-plNeon ring-2 ring-plNeon/20' : 'border-white/20'}`}>
                      <img src={`https://picsum.photos/seed/${p.name}/100/100`} className="w-full h-full rounded-full object-cover" alt="" />
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-md text-[9px] font-black text-white whitespace-nowrap">
                      {p.name} <span className="text-plNeon">{p.score}</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Midfielders */}
              <div className="flex justify-between px-2">
                {[
                  { name: '萨拉赫', score: '2' },
                  { name: '帕尔默', score: '12' },
                  { name: '萨卡', score: '7' },
                  { name: '鲍文', score: '2' }
                ].map((p, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div className="size-11 rounded-full bg-slate-200 border-2 border-white/20 shadow-lg">
                      <img src={`https://picsum.photos/seed/${p.name}/100/100`} className="w-full h-full rounded-full object-cover" alt="" />
                    </div>
                    <div className="bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-md text-[9px] font-black text-white whitespace-nowrap">
                      {p.name} <span className="text-plNeon">{p.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
         </div>
      </section>

      {/* Private Leagues */}
      <section className="px-4 pb-12">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-lg font-black tracking-tight dark:text-white">私人联赛排名</h3>
           <button className="text-plNeon text-xs font-black">查看全部</button>
        </div>
        <div className="space-y-2">
          {[
            { rank: 1, name: '无敌之师', owner: 'Arsene Wenger', pts: '2,405', trend: 'stable', highlight: false },
            { rank: 2, name: '克洛普的孩子们', owner: 'Jurgen K.', pts: '2,390', trend: 'down', highlight: false },
            { rank: 5, name: '我的梦幻球队', owner: '你', pts: '1,240', trend: 'up', highlight: true }
          ].map(l => (
            <div key={l.name} className={`flex items-center justify-between p-4 rounded-2xl border transition-colors ${
              l.highlight ? 'bg-plNeon/20 border-plNeon/40' : 'bg-white dark:bg-white/5 border-slate-100 dark:border-white/5 shadow-sm'
            }`}>
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <span className={`text-lg font-black ${l.highlight ? 'text-plNeon' : 'dark:text-white text-slate-800'}`}>{l.rank}</span>
                  <span className={`material-symbols-outlined text-[10px] ${l.trend === 'up' ? 'text-plNeon' : l.trend === 'down' ? 'text-red-500' : 'text-slate-400'}`}>
                    {l.trend === 'up' ? 'arrow_upward' : l.trend === 'down' ? 'arrow_downward' : 'remove'}
                  </span>
                </div>
                <div className="flex flex-col">
                  <p className="font-black text-sm dark:text-white">{l.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{l.owner}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-sm dark:text-white">{l.pts}</p>
                <p className={`text-[9px] font-black uppercase ${l.highlight ? 'text-plNeon' : 'text-slate-400'}`}>{l.highlight ? '我' : '活跃'}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FantasyView;
