import React, { useState, useEffect } from 'react';
import Timer from './components/Timer';
import ThemeToggle from './components/ThemeToggle';

const App: React.FC = () => {
  // Use a lazy initializer to check system preference immediately before first render
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Sync the 'dark' class on the document root
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center transition-colors duration-500 relative bg-[#FFFBEC] dark:bg-black overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] opacity-40 dark:opacity-20 pointer-events-none select-none">
        <div className="w-[60vw] h-[60vw] sm:w-[40vw] sm:h-[40vw] bg-yellow-300 dark:bg-orange-900 rounded-full blur-[80px] sm:blur-[120px]"></div>
      </div>
      <div className="absolute bottom-[-10%] right-[-10%] opacity-40 dark:opacity-20 pointer-events-none select-none">
        <div className="w-[70vw] h-[70vw] sm:w-[50vw] sm:h-[50vw] bg-orange-200 dark:bg-zinc-900 rounded-full blur-[100px] sm:blur-[150px]"></div>
      </div>
      
      <header className="w-full p-4 sm:p-8 flex justify-between items-center max-w-5xl z-50">
        <div className="flex items-center gap-3 sm:gap-4 group cursor-default">
          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-yellow-400 dark:bg-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl border-2 sm:border-4 border-white dark:border-zinc-900">
            <span className="text-xl sm:text-3xl">🍳</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-2xl sm:text-4xl font-black text-yellow-500 dark:text-orange-500 tracking-tighter">KITTY</span>
            <span className="text-[8px] sm:text-[10px] font-bold text-zinc-400 dark:text-zinc-600 tracking-[0.3em] uppercase">EGG</span>
          </div>
        </div>
        <ThemeToggle isDark={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
      </header>

      <main className="flex-1 w-full flex flex-col items-center justify-center relative z-10 px-4 sm:px-6 overflow-hidden">
        <Timer />
      </main>

      <footer className="p-4 sm:p-8 w-full flex justify-center z-20">
        <span className="text-yellow-600/40 dark:text-orange-600/30 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.6em] animate-pulse">
          Cat-Crafted • Perfect Yolks • 🐾
        </span>
      </footer>
    </div>
  );
};

export default App;