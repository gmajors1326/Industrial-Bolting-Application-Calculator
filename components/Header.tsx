'use client';

import { useTheme } from './ThemeProvider';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-black dark:bg-black text-white py-4 px-6 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-4">
        <div className="flex-shrink-0">
          <h1 className="text-xl sm:text-2xl font-bold whitespace-nowrap">The Torq King</h1>
          <p className="text-gray-300 text-xs sm:text-sm mt-1 whitespace-nowrap">
            Bolt Load Calculator
          </p>
        </div>
        <nav className="flex flex-row gap-2 sm:gap-4 flex-shrink-0 items-center">
          <button
            onClick={toggleTheme}
            className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors whitespace-nowrap"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
}
