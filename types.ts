
export type NavigationTab = 'home' | 'fixtures' | 'standings' | 'myteam' | 'fantasy' | 'more';

export interface NewsStory {
  id: string;
  title: string;
  category: string;
  timeAgo: string;
  imageUrl: string;
  comments: number;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  homeLogo: string;
  awayLogo: string;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  time?: string;
  venue: string;
  minute?: string;
}

export interface PlayerStats {
  name: string;
  position: string;
  goals: number;
  assists: number;
  imageUrl: string;
}
