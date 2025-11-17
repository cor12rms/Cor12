export type TeamLogoKey = 'jdg' | 'rogue' | 't1' | 'rng' | 'geng' | 'dwg' | 'drx' | 'edg';

export interface Team {
  name: string;
  logo: TeamLogoKey;
  score: number;
}

export interface Match {
  id: number;
  teams: [Team, Team];
}

export interface Round {
  title: string;
  matches: Match[];
}
