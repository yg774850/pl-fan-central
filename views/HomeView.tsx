
import React from 'react';
import { Match, NewsStory } from '../types';

const HomeView: React.FC = () => {
  const featuredStories = [
    {
      id: '1',
      tag: '爆料新闻',
      title: '曼城对阵阿森纳：决定争冠走势的天王山之战',
      img: 'https://picsum.photos/seed/pl1/800/500',
      color: 'plNeon'
    },
    {
      id: '2',
      tag: '转会动态',
      title: '转会窗口截止：最后几小时可能发生的重磅交易',
      img: 'https://picsum.photos/seed/pl2/800/500',
      color: 'white'
    }
  ];

  const liveMatches: Match[] = [
    {
      id: 'm1',
      homeTeam: '利物浦',
      awayTeam: '切尔西',
      homeScore: 1,
      awayScore: 0,
      homeLogo: 'shield',
      awayLogo: 'shield',
      status: 'LIVE',
      minute: "42'",
      venue: '安菲尔德球场'
    },
    {
      id: 'm2',
      homeTeam: '曼联',
      awayTeam: '热刺',
      homeScore: 2,
      awayScore: 2,
      homeLogo: 'shield',
      awayLogo: 'shield',
      status: 'LIVE',
      minute: "78'",
      venue: '老特拉福德'
    }
  ];

  const news: NewsStory[] = [
    {
      id: 'n1',
      title: '深度解析：联赛领头羊是如何通过高位压迫瓦解对手防线的',
      category: '战术分析',
      timeAgo: '刚刚',
      imageUrl: 'https://picsum.photos/seed/sport1/300/300',
      comments: 128
    },
    {
      id: 'n2',
      title: '锋线核心因大腿拉伤将缺席本周末的关键德比战',
      category: '伤病通报',
      timeAgo: '4小时前',
      imageUrl: 'https://picsum.photos/seed/sport2/300/300',
      comments: 45
    }
  ];

  return (
    <div className="flex flex-col gap-8 py-4">
      {/* Featured Carousel */}
      <section>
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 gap-4">
          {featuredStories.map(story => (
            <div key={story.id} className="flex-none w-[85vw] max-w-[340px] snap-center">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-lg">
                <img src={story.img} className="absolute inset-0 w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-plPurple/90 via-plPurple/20 to-transparent"></div>
                <div className="absolute bottom-0 p-5">
                   <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider mb-2 ${story.color === 'plNeon' ? 'bg-plNeon text-plPurple' : 'bg-white/20 backdrop-blur-md text-white'}`}>
                    {story.tag}
                   </span>
                   <h2 className="text-white text-lg font-bold leading-tight">{story.title}</h2>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Scores */}
      <section>
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <h3 className="text-lg font-black tracking-tight dark:text-white text-plPurple">实时比分</h3>
          </div>
          <button className="text-sm font-bold text-plPurple dark:text-plNeon">查看全部</button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-4 pb-4">
          {liveMatches.map(match => (
            <div key={match.id} className="flex-none w-72 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-5">
                <span className="text-[10px] font-black text-white bg-red-500 px-2 py-0.5 rounded-full uppercase tracking-widest">{match.minute} 直播中</span>
                <span className="text-[10px] text-slate-400 font-medium">{match.venue}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-white/20">shield</span>
                  <span className="text-xs font-bold text-center">{match.homeTeam}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-black tabular-nums">{match.homeScore} - {match.awayScore}</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-white/20">shield</span>
                  <span className="text-xs font-bold text-center">{match.awayTeam}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hot Stories */}
      <section className="px-4">
        <h3 className="text-lg font-black tracking-tight dark:text-white text-plPurple mb-4">热门故事</h3>
        <div className="flex flex-col gap-5">
          {news.map(story => (
            <div key={story.id} className="flex gap-4 group cursor-pointer">
              <div className="w-24 h-24 flex-none rounded-xl overflow-hidden">
                <img src={story.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
              </div>
              <div className="flex flex-col justify-center gap-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-plPurple dark:text-plNeon uppercase tracking-widest">{story.category}</span>
                  <span className="text-[10px] text-slate-500">• {story.timeAgo}</span>
                </div>
                <h4 className="font-bold text-sm leading-snug dark:text-slate-200">{story.title}</h4>
                <div className="flex items-center gap-1 mt-1 text-slate-400">
                  <span className="material-symbols-outlined text-xs">chat_bubble</span>
                  <span className="text-[10px] font-medium">{story.comments} 条评论</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
