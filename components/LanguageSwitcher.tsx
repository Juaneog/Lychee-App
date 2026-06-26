import React from 'react';
import { Language } from '../localization/en';

interface LanguageSwitcherProps {
  lang: Language;
  setLanguage: (lang: Language) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ lang, setLanguage }) => {
  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
  ];

  const baseClasses = "px-4 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors duration-200";
  const activeClasses = "bg-blue-600 text-white shadow-md";
  const inactiveClasses = "bg-gray-700 text-gray-300 hover:bg-gray-600";

  return (
    <div className="absolute top-4 right-4 bg-gray-800 p-1 rounded-lg shadow-lg flex space-x-1">
      {languages.map(({ code, name }) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          className={`${baseClasses} ${lang === code ? activeClasses : inactiveClasses}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
};
