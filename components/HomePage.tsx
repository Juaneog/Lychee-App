import React from 'react';
import { AppLogo, PaintBrushIcon, CuratorIcon, StudentIcon, CollectorIcon } from './IconComponents';
import type { Profile } from '../App';
import { Language, Translation } from '../localization/en';

interface HomePageProps {
  onProfileSelect: (profile: Profile) => void;
  lang: Language;
  setLanguage: (lang: Language) => void;
  t: Translation;
}

const icons: { [key in Profile]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  artist: PaintBrushIcon,
  curator: CuratorIcon,
  student: StudentIcon,
  collector: CollectorIcon,
};


export const HomePage: React.FC<HomePageProps> = ({ onProfileSelect, lang, setLanguage, t }) => {
  const profiles = (Object.keys(icons) as Profile[]).map(slug => ({
    slug,
    name: t.home.profiles[slug].name,
    description: t.home.profiles[slug].description,
    icon: icons[slug],
  }));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-blue-900/40 text-gray-200 font-sans p-4">
      <div className="text-center mb-12 animate-fade-in-down">
        <div className="flex items-center justify-center mb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-blue-400">
            {t.home.title}
          </h1>
          <AppLogo size="xl" className="ml-4" alt="Art Analysis Expert Logo" />
        </div>
        <p className="text-lg md:text-xl text-gray-400">{t.home.subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl w-full">
        {profiles.map((profile, index) => (
          <button
            key={profile.slug}
            onClick={() => onProfileSelect(profile.slug)}
            className="group bg-gray-800/50 rounded-2xl shadow-lg backdrop-blur-md border border-gray-700/50 p-8 text-center flex flex-col items-center transform hover:-translate-y-2 transition-all duration-300 ease-in-out hover:shadow-blue-500/30 hover:border-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
            style={{ animation: `fade-in-up 0.5s ${index * 0.1}s ease-out both` }}
          >
            <profile.icon className="w-16 h-16 mb-6 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
            <h2 className="text-2xl font-bold text-gray-100 mb-3">{profile.name}</h2>
            <p className="text-gray-400 flex-grow text-sm">{profile.description}</p>
          </button>
        ))}
      </div>
       <style>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 0.6s ease-out both; }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
       `}</style>
    </div>
  );
};