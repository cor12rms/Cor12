import React from 'react';
import { Match, Team } from '../types';
import { InfoIcon, TeamLogo } from './icons';

interface TeamDisplayProps {
  team: Team;
  isWinner: boolean;
  position: 'top' | 'bottom';
}

const TeamDisplay: React.FC<TeamDisplayProps> = ({ team, isWinner, position }) => {
  const fontWeight = isWinner ? 'font-bold' : 'font-normal';
  const textColor = isWinner ? 'text-gray-900' : 'text-gray-600';
  const bgColor = isWinner ? 'bg-green-100/70' : 'bg-transparent';
  const rounded = position === 'top' ? 'rounded-t-md' : 'rounded-b-md';

  return (
    <div className={`flex items-center justify-between p-2 ${textColor} ${bgColor} ${rounded} transition-colors duration-200`}>
      <div className="flex items-center space-x-3">
        <TeamLogo logoKey={team.logo} />
        <span className={`text-sm ${fontWeight}`}>{team.name}</span>
      </div>
      <span className={`text-sm ${fontWeight}`}>{team.score}</span>
    </div>
  );
};

interface MatchCardProps {
  match: Match;
}

const MatchCard = React.forwardRef<HTMLDivElement, MatchCardProps>(({ match }, ref) => {
  const [team1, team2] = match.teams;
  const winner = team1.score > team2.score ? team1 : team2;

  return (
    <div ref={ref} className="bg-gray-100/80 rounded-md shadow-sm border border-gray-200/50 w-64 relative z-10 transition-all duration-200 hover:shadow-lg hover:scale-105">
      <TeamDisplay team={team1} isWinner={winner.name === team1.name} position="top"/>
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
        <div className="w-full h-px bg-gray-300 absolute" />
        <InfoIcon />
      </div>
      <TeamDisplay team={team2} isWinner={winner.name === team2.name} position="bottom" />
    </div>
  );
});

export default MatchCard;