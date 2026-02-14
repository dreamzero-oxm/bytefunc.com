import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = stored ? stored === 'true' : prefersDark;
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('darkMode', String(newDark));
    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="fixed top-6 right-6 w-12 h-12 rounded-full bg-white/80 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300 z-50 dark:bg-black/80 dark:shadow-indigo-500/20 dark:hover:shadow-indigo-500/40 flex items-center justify-center hover:scale-105 active:scale-95"
      aria-label="Toggle dark mode"
    >
      <span className="relative w-6 h-6 overflow-hidden">
        <span
          className={`absolute inset-0 flex items-center justify-center text-lg transition-all duration-500 ${
            isDark ? 'opacity-0 -rotate-90 translate-y-full' : 'opacity-100 rotate-0 translate-y-0'
          }`}
        >
          🌙
        </span>
        <span
          className={`absolute inset-0 flex items-center justify-center text-lg transition-all duration-500 ${
            isDark ? 'opacity-100 rotate-0 translate-y-0' : 'opacity-0 rotate-90 -translate-y-full'
          }`}
        >
          ☀️
        </span>
      </span>
    </button>
  );
}
