import React from 'react';
import { TeamLogoKey } from '../types';

export const InfoIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="w-5 h-5 text-gray-500"
  >
    <path
      fillRule="evenodd"
      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
      clipRule="evenodd"
    />
  </svg>
);

const JdgLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" fill="#D22630"/>
        <path d="M6 9H8V15H6V9Z" fill="white"/>
        <path d="M10 9H12V15H10V9Z" fill="white"/>
        <path d="M14 9H16V15H14V9Z" fill="white"/>
        <path d="M18 9H20V15H18V9Z" fill="white"/>
    </svg>
);
const RogueLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#00AEEF"/>
        <path d="M8 9C8 7.89543 8.89543 7 10 7H14C15.1046 7 16 7.89543 16 9V15C16 16.1046 15.1046 17 14 17H10C8.89543 17 8 16.1046 8 15V9Z" fill="white"/>
        <circle cx="10.5" cy="10.5" r="1.5" fill="#00AEEF"/>
        <circle cx="13.5" cy="10.5" r="1.5" fill="#00AEEF"/>
        <path d="M9 14H15" stroke="#00AEEF" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const T1Logo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 8H20" stroke="#E3002D" strokeWidth="3" strokeLinecap="round"/>
        <path d="M12 8V16" stroke="#E3002D" strokeWidth="3" strokeLinecap="round"/>
        <path d="M18 6L22 10" stroke="#E3002D" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const RngLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 6H14C16.2091 6 18 7.79086 18 10V10C18 12.2091 16.2091 14 14 14H8V6Z" fill="#D4AF37"/>
        <path d="M8 13H12L16 18" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round"/>
        <path d="M8 6V18" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round"/>
    </svg>
);

const GengLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 6V18L12 22L20 18V6L12 2Z" fill="#B8860B"/>
        <path d="M16 12H10V14H14V16H10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 8C16 9.10457 15.1046 10 14 10H10V14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const DwgLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="#00A86B" strokeWidth="2"/>
        <path d="M12 2V22" stroke="#00A86B" strokeWidth="2"/>
        <path d="M3 7L21 17" stroke="#00A86B" strokeWidth="1.5"/>
        <path d="M21 7L3 17" stroke="#00A86B" strokeWidth="1.5"/>
    </svg>
);

const DrxLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 6L18 18" stroke="#007BFF" strokeWidth="4" strokeLinecap="round"/>
        <path d="M18 6L6 18" stroke="#007BFF" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);

const EdgLogo: React.FC = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="black"/>
        <text x="12" y="16" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">EDG</text>
    </svg>
);


export const TeamLogo: React.FC<{ logoKey: TeamLogoKey }> = ({ logoKey }) => {
  switch (logoKey) {
    case 'jdg': return <JdgLogo />;
    case 'rogue': return <RogueLogo />;
    case 't1': return <T1Logo />;
    case 'rng': return <RngLogo />;
    case 'geng': return <GengLogo />;
    case 'dwg': return <DwgLogo />;
    case 'drx': return <DrxLogo />;
    case 'edg': return <EdgLogo />;
    default: return <div className="w-6 h-6 bg-gray-300" />;
  }
};
