import React from 'react';
import TournamentBracket from './components/TournamentBracket';
import Rules from './components/Rules';

const App: React.FC = () => {
  const backgroundImageUrl = 'https://storage.googleapis.com/aistudio-project-files/55a9b707-1b32-4876-8025-a134b22db740/_project_files%2Foriginal_image.png';

  return (
    <div
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      {/* Main content */}
      <div className="relative z-10 min-h-screen text-gray-800 p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Kekw 公會活動｜誰是靠賽幫幫主？</h1>
          </header>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <Rules />
            </div>
            <div className="lg:w-3/4 overflow-x-auto bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
              <TournamentBracket />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;