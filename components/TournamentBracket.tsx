import React, { useLayoutEffect, useRef, useState } from 'react';
import { leftBracketData, rightBracketData, finalMatch, thirdPlaceMatch } from '../constants';
import MatchCard from './MatchCard';
import { Round } from '../types';

const RoundColumn: React.FC<{ round: Round; getMatchRef: (matchId: number) => (el: HTMLDivElement | null) => void }> = ({ round, getMatchRef }) => {
  const matchCount = round.matches.length;
  // Dynamic gap calculation for proper connector alignment
  const gap = matchCount > 1 ? `gap-12` : 'gap-0';

  return (
    <div className={`flex flex-col justify-around h-full ${gap}`}>
      {round.matches.map((match) => (
        <MatchCard ref={getMatchRef(match.id)} key={match.id} match={match} />
      ))}
    </div>
  );
};

const TournamentBracket: React.FC = () => {
    const headerStyles = "text-lg font-semibold text-white bg-gray-400 px-6 py-1 rounded-md";
    const bracketContainerRef = useRef<HTMLDivElement>(null);
    const matchCardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
    const [connectorPaths, setConnectorPaths] = useState<string[]>([]);

    const getMatchRef = (matchId: number) => (el: HTMLDivElement | null) => {
      if (el) {
        matchCardRefs.current.set(matchId, el);
      } else {
        matchCardRefs.current.delete(matchId);
      }
    };
    
    useLayoutEffect(() => {
        const newPaths: string[] = [];
        const bracketRect = bracketContainerRef.current?.getBoundingClientRect();
        if (!bracketRect) return;
    
        const calculatePath = (startMatchId: number, endMatchId: number, direction: 'left' | 'right') => {
          const startEl = matchCardRefs.current.get(startMatchId);
          const endEl = matchCardRefs.current.get(endMatchId);
    
          if (!startEl || !endEl) return;
    
          const startRect = startEl.getBoundingClientRect();
          const endRect = endEl.getBoundingClientRect();
    
          const startX = (direction === 'left' ? startRect.right : startRect.left) - bracketRect.left;
          const startY = startRect.top + startRect.height / 2 - bracketRect.top;
    
          const endX = (direction === 'left' ? endRect.left : endRect.right) - bracketRect.left;
          const endY = endRect.top + endRect.height / 2 - bracketRect.top;
    
          const controlX1 = startX + (endX - startX) / 2;
          const controlX2 = endX - (endX - startX) / 2;
    
          newPaths.push(`M ${startX} ${startY} C ${controlX1} ${startY}, ${controlX2} ${endY}, ${endX} ${endY}`);
        };
    
        // Connect matches within the left bracket
        leftBracketData.forEach((round, roundIndex) => {
          if (roundIndex >= leftBracketData.length - 1) return;
          const nextRound = leftBracketData[roundIndex + 1];
          round.matches.forEach((match, matchIndex) => {
            const nextMatch = nextRound.matches[Math.floor(matchIndex / 2)];
            if (nextMatch) {
              calculatePath(match.id, nextMatch.id, 'left');
            }
          });
        });
    
        // Connect matches within the right bracket
        rightBracketData.forEach((round, roundIndex) => {
            if (roundIndex >= rightBracketData.length - 1) return;
            const nextRound = rightBracketData[roundIndex + 1];
            round.matches.forEach((match, matchIndex) => {
                const nextMatch = nextRound.matches[Math.floor(matchIndex / 2)];
                if (nextMatch) {
                    calculatePath(match.id, nextMatch.id, 'right');
                }
            });
        });

        // Connect semifinals to the final match
        const leftSemifinalId = leftBracketData[leftBracketData.length - 1].matches[0].id;
        calculatePath(leftSemifinalId, finalMatch.id, 'left');

        const rightSemifinalId = rightBracketData[rightBracketData.length - 1].matches[0].id;
        calculatePath(rightSemifinalId, finalMatch.id, 'right');

        setConnectorPaths(newPaths);
      }, []);
  
  return (
    <div className="p-4 bg-white min-w-max relative" ref={bracketContainerRef}>
       <div className="flex justify-between mb-4">
        <div className="flex-1 flex justify-around">
            {leftBracketData.map((r) => <h2 key={r.title} className={`${headerStyles} z-10 relative`}>{r.title}</h2>)}
        </div>
        <div className="w-80 text-center">
            <h2 className={`${headerStyles} z-10 relative`}>決賽</h2>
        </div>
        <div className="flex-1 flex flex-row-reverse justify-around">
            {rightBracketData.map((r) => <h2 key={r.title} className={`${headerStyles} z-10 relative`}>{r.title}</h2>)}
        </div>
      </div>
      
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <g fill="none" stroke="#9CA3AF" strokeWidth="2">
            {connectorPaths.map((path, i) => <path key={i} d={path} />)}
        </g>
      </svg>

      <div className="flex justify-between items-center">
        {/* Left Bracket */}
        <div className="flex items-center space-x-8">
          {leftBracketData.map((round) => (
            <RoundColumn key={round.title} round={round} getMatchRef={getMatchRef}/>
          ))}
        </div>

        {/* Finals Section */}
        <div className="flex flex-col items-center justify-center gap-8 px-4">
           <MatchCard ref={getMatchRef(finalMatch.id)} match={finalMatch} />
           <div className="text-center mt-12">
            <h2 className={`${headerStyles} mb-4`}>
                季軍賽
            </h2>
            <MatchCard ref={getMatchRef(thirdPlaceMatch.id)} match={thirdPlaceMatch} />
           </div>
        </div>

        {/* Right Bracket */}
        <div className="flex flex-row-reverse items-center space-x-8 space-x-reverse">
        {rightBracketData.map((round) => (
            <RoundColumn key={round.title} round={round} getMatchRef={getMatchRef}/>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TournamentBracket;