
import React from 'react';

const MyTeamView: React.FC = () => {
  const stats = [
    { label: '天', value: '02' },
    { label: '小时', value: '04' },
    { label: '分', value: '15' },
    { label: '秒', value: '30' },
  ];

  const players = [
    { name: '布卡约·萨卡', pos: '前锋 • 7号', stat1: '7', lbl1: '进球', stat2: '10', lbl2: '助攻', img: 'https://picsum.photos/seed/saka/100/100' },
    { name: '马丁·厄德高', pos: '中场 • 8号', stat1: '92%', lbl1: '传球率', stat2: '5', lbl2: '进球', img: 'https://picsum.photos/seed/ode/100/100' },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Header */}
      <section className="bg-gradient-to-b from-plRed/10 to-transparent p-6 flex flex-col items-center text-center">
        <div className="size-32 rounded-full bg-white dark:bg-plDark p-2 shadow-2xl border border-plRed/20 mb-4 flex items-center justify-center">
           <span className="material-symbols-outlined text-6xl text-plRed">shield</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight dark:text-white mb-1">阿森纳足球俱乐部</h2>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-plPurple text-white">英格兰超级联赛</span>
           <span className="text-slate-400 text-sm">•</span>
           <span className="text-slate-500 text-sm font-medium">酋长球场</span>
        </div>
      </section>

      {/* Countdown */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-lg font-black tracking-tight dark:text-white">下场比赛倒计时</h3>
           <span className="text-plRed text-xs font-black tracking-wider">还有 2 天</span>
        </div>
        <div className="flex gap-3">
          {stats.map(s => (
            <div key={s.label} className="flex-1 flex flex-col gap-2">
               <div className="h-16 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center">
                  <span className="text-2xl font-black tabular-nums dark:text-white">{s.value}</span>
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Match Card */}
      <section className="px-4">
        <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-5 shadow-lg">
          <div className="absolute top-0 right-0 size-32 bg-plRed/5 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10 flex justify-between gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="size-2 rounded-full bg-plRed animate-pulse"></span>
                  <span className="text-plRed text-[10px] font-black uppercase tracking-widest">即将开始</span>
                </div>
                <h4 className="text-xl font-black dark:text-white">对阵 曼城</h4>
                <p className="text-slate-500 text-sm">周日, 16:30 • 伊蒂哈德球场</p>
              </div>
              <button className="bg-plRed text-white px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 w-fit shadow-lg shadow-plRed/20">
                比赛中心
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="size-24 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center self-center border border-slate-200 dark:border-white/10">
               <span className="material-symbols-outlined text-4xl text-slate-300">shield</span>
            </div>
          </div>
        </div>
      </section>

      {/* Player Stats */}
      <section className="px-4 pb-8">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-lg font-black tracking-tight dark:text-white">球员统计</h3>
           <span className="text-slate-400 text-xs font-medium">24/25 赛季</span>
        </div>
        <div className="space-y-3">
          {players.map(p => (
            <div key={p.name} className="flex items-center gap-4 bg-white dark:bg-white/5 p-3 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm">
              <img src={p.img} className="size-14 rounded-full border-2 border-plRed p-0.5 object-cover" alt="" />
              <div className="flex-1">
                <p className="font-black text-sm dark:text-white">{p.name}</p>
                <p className="text-slate-400 text-[10px] font-medium">{p.pos}</p>
              </div>
              <div className="flex gap-4 pr-2">
                <div className="text-center">
                   <p className="text-plRed font-black text-sm">{p.stat1}</p>
                   <p className="text-[10px] text-slate-400 font-black uppercase leading-none">{p.lbl1}</p>
                </div>
                <div className="text-center">
                   <p className="font-black text-sm dark:text-white">{p.stat2}</p>
                   <p className="text-[10px] text-slate-400 font-black uppercase leading-none">{p.lbl2}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Merch Promo */}
      <section className="px-4 pb-8">
        <div className="relative h-44 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
          <img src="https://picsum.photos/seed/arsenal-shirt/800/400" className="absolute inset-0 w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-r from-plDark via-plDark/70 to-transparent"></div>
          <div className="absolute inset-0 p-6 flex flex-col justify-center gap-3">
            <span className="bg-plRed text-white text-[10px] font-black px-2 py-0.5 rounded w-fit uppercase tracking-tighter shadow-sm">官方商城</span>
            <h4 className="text-2xl font-black leading-tight text-white italic">2024/25<br/>主场球衣</h4>
            <p className="text-slate-300 text-xs font-medium">现已开启预售，优先发货。</p>
            <button className="bg-white text-plRed font-black py-2.5 px-6 rounded-xl text-xs hover:scale-105 transition-transform w-fit shadow-xl">立即选购</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MyTeamView;
