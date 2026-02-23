
import React from 'react';
import { Match } from '../types';

const FixturesView: React.FC = () => {
  const dates = [
    { month: '8月', day: '14', active: false },
    { month: '8月', day: '15', active: false },
    { month: '8月', day: '16', active: true },
    { month: '8月', day: '17', active: false },
    { month: '8月', day: '18', active: false },
    { month: '8月', day: '19', active: false },
  ];

  const matches: Match[] = [
    {
      id: 'f1',
      homeTeam: '曼联',
      awayTeam: '富勒姆',
      homeScore: 2,
      awayScore: 1,
      homeLogo: 'shield',
      awayLogo: 'shield',
      status: 'LIVE',
      minute: "64'",
      venue: '老特拉福德球场'
    },
    {
      id: 'f2',
      homeTeam: '曼城',
      awayTeam: '切尔西',
      time: '20:00',
      homeLogo: 'shield',
      awayLogo: 'shield',
      status: 'UPCOMING',
      venue: '伊蒂哈德球场'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Filters & Dates */}
      <div className="sticky top-0 z-40 bg-white/95 dark:bg-plDark/95 backdrop-blur-md px-4 py-3 border-b border-slate-100 dark:border-white/5">
        <div className="flex bg-slate-100 dark:bg-white/5 p-1 rounded-xl mb-4">
          <button className="flex-1 py-1.5 text-xs font-bold rounded-lg bg-white dark:bg-plDark shadow-sm text-plAccent">全部比赛</button>
          <button className="flex-1 py-1.5 text-xs font-bold rounded-lg text-slate-500">我的球队</button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {dates.map((d, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center min-w-[56px] h-10 rounded-xl transition-all ${
                d.active ? 'bg-plAccent text-white shadow-lg shadow-plAccent/30' : 'bg-slate-100 dark:bg-white/5 text-slate-400'
              }`}
            >
              <span className={`text-[10px] font-bold uppercase ${d.active ? 'text-white/70' : 'text-slate-400'}`}>{d.month}</span>
              <span className={`text-sm font-black ${d.active ? 'text-white' : 'dark:text-white text-slate-800'}`}>{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="p-4 space-y-6">
        <div>
          <h3 className="text-base font-black mb-4 dark:text-white">8月16日 星期五</h3>
          <div className="space-y-4">
            {matches.map(match => (
              <div key={match.id} className="bg-white dark:bg-white/5 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5 flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-50 dark:border-white/5 pb-3">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                    <span className="material-symbols-outlined text-xs">location_on</span>
                    {match.venue}
                  </div>
                  {match.status === 'LIVE' ? (
                    <span className="flex items-center gap-1 bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> 直播中 {match.minute}
                    </span>
                  ) : (
                    <span className="text-slate-400 text-[10px] font-bold uppercase">开赛时间</span>
                  )}
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-3xl">shield</span>
                    </div>
                    <span className="text-sm font-bold text-center">{match.homeTeam}</span>
                  </div>

                  <div className="flex flex-col items-center px-4">
                    {match.status === 'LIVE' ? (
                      <div className="flex items-center gap-4">
                        <span className="text-3xl font-black">{match.homeScore}</span>
                        <span className="text-slate-300 dark:text-slate-600 font-light text-2xl">-</span>
                        <span className="text-3xl font-black text-slate-400">{match.awayScore}</span>
                      </div>
                    ) : (
                      <span className="text-lg font-black bg-plAccent/10 text-plAccent px-4 py-1.5 rounded-xl">{match.time}</span>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center">
                      <span className="material-symbols-outlined text-3xl">shield</span>
                    </div>
                    <span className="text-sm font-bold text-center">{match.awayTeam}</span>
                  </div>
                </div>

                <button className="w-full bg-slate-50 dark:bg-white/5 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors">赛事详情</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FixturesView;
