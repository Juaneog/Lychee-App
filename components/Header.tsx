import React from 'react';
import { AppLogo } from './IconComponents';
import { Translation } from '../localization/en';

interface HeaderProps {
    t: Translation;
    onOpenLogin?: () => void;
    isLogged?: boolean;
    onLogout?: () => void;
  theme?: 'light' | 'dark';
  onSetTheme?: (theme: 'light' | 'dark') => void;
}

export const Header: React.FC<HeaderProps> = ({ t, onOpenLogin, isLogged, onLogout, theme, onSetTheme }) => {
  return (
    <header className="bg-gray-800/30 backdrop-blur-sm p-4 shadow-lg border-b border-gray-700/50 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-blue-400">
            {t.header.title}
          </h1>
          <AppLogo size="xl" className="ml-3" />
        </div>
        <div className="flex items-center space-x-2">
          {/* Theme toggle: shows 'Tema claro' or 'Tema oscuro' depending on current theme */}
          {typeof onSetTheme === 'function' ? (
            <button
              onClick={() => onSetTheme(theme === 'light' ? 'dark' : 'light')}
              className={`text-sm px-3 py-1 rounded shadow-sm ${theme === 'light' ? 'bg-gray-200 text-gray-900' : 'bg-white text-gray-800'}`}
              aria-pressed={theme === 'light'}
            >
              {theme === 'light' ? 'Tema oscuro' : 'Tema claro'}
            </button>
          ) : null}
          {isLogged ? (
            <button onClick={onLogout} className="text-sm px-3 py-1 bg-gray-700 text-gray-200 rounded">Cerrar sesión</button>
          ) : (
            <button onClick={onOpenLogin} className="text-sm px-3 py-1 bg-blue-600 text-white rounded">Admin</button>
          )}
        </div>
      </div>
    </header>
  );
};