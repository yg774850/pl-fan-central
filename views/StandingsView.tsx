
import React from 'react';

const StandingsView: React.FC = () => {
  const tableData = [
    { rank: 1, name: '曼城', mp: 38, gd: 62, pts: 91, type: 'cl' },
    { rank: 2, name: '阿森纳', mp: 38, gd: 62, pts: 89, type: 'cl' },
    { rank: 3, name: '利物浦', mp: 38, gd: 45, pts: 82, type: 'cl' },
    { rank: 4, name: '阿斯顿维拉', mp: 38, gd: 15, pts: 68, type: 'cl' },
    { rank: 5, name: '热刺', mp: 38, gd: 13, pts: 66, type: 'none' },
    { rank: 6, name: '切尔西', mp: 38, gd: 14, pts: 63, type: 'none' },
    { rank: 18, name: '卢顿', mp: 38, gd: -33, pts: 26, type: 'rel' },
    { rank: 19, name: '伯恩利', mp: 38, gd: -37, pts: 24, type: 'rel' },
    { rank: 20, name: '谢菲联', mp: 38, gd: -69, pts: 16, type: 'rel' },
  ];

  return (
    <div className="flex flex-col">
      <div className="px-4 py-3 bg-white/95 dark:bg-plDark/95 sticky top-0 z-40">
        <div className="flex bg-slate-100 dark:bg-white/5 p-1 rounded-xl">
          <button className="flex-1 py-1.5 text-xs font-bold rounded-lg bg-plAccent text-white shadow-md shadow-plAccent/30">总榜</button>
          <button className="flex-1 py-1.5 text-xs font-bold rounded-lg text-slate-500">主场</button>
          <button className="flex-1 py-1.5 text-xs font-bold rounded-lg text-slate-500">客场</button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-slate-100/50 dark:bg-white/5 px-4 h-12 border-b border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-4 flex-1">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest w-6">排名</p>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">俱乐部</p>
        </div>
        <div className="flex gap-6 items-center">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest w-8 text-center">场次</p>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest w-10 text-center">净胜球</p>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest w-8 text-center">积分</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {tableData.map((row, idx) => {
          const isMidGap = idx > 0 && row.rank - tableData[idx-1].rank > 1;
          return (
            <React.Fragment key={row.rank}>
              {isMidGap && (
                <div className="flex items-center justify-center py-4 bg-slate-50/50 dark:bg-white/[0.02]">
                   <div className="h-px bg-slate-200 dark:bg-white/10 flex-1"></div>
                   <span className="mx-4 text-slate-300 dark:text-white/20 text-[10px] uppercase tracking-widest font-black">中游球队</span>
                   <div className="h-px bg-slate-200 dark:bg-white/10 flex-1"></div>
                </div>
              )}
              <div className={`flex items-center gap-4 px-4 h-16 transition-colors border-l-4 ${
                row.type === 'cl' ? 'border-blue-500' : row.type === 'rel' ? 'border-red-500' : 'border-transparent'
              } ${idx % 2 === 0 ? 'bg-transparent' : 'bg-slate-50/50 dark:bg-white/[0.02]'}`}>
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-sm font-black w-6">{row.rank}</span>
                  <div className="size-8 rounded-full bg-slate-200 dark:bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg text-slate-400">shield</span>
                  </div>
                  <p className="text-sm font-bold truncate dark:text-slate-200">{row.name}</p>
                </div>
                <div className="flex gap-6 items-center">
                  <p className="text-slate-500 text-sm w-8 text-center">{row.mp}</p>
                  <p className="text-slate-500 text-sm w-10 text-center tabular-nums">{row.gd > 0 ? `+${row.gd}` : row.gd}</p>
                  <p className="text-plAccent text-sm font-black w-8 text-center">{row.pts}</p>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div className="p-6 bg-slate-100 dark:bg-white/5 mt-auto">
        <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">晋级与降级规则</h4>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-blue-500 shadow-sm"></div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">欧冠区 (晋级欧冠小组赛)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="size-3 rounded-full bg-red-500 shadow-sm"></div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">降级区 (降级至英冠联赛)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandingsView;
