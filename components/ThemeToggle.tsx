'use client';

import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded bg-blue-500 text-black dark:text-white"
    >
      {mounted ? (theme === 'dark' ? 'Switch to Light' : 'Switch to Dark') : 'Toggle Theme'}
    </button>
  );
}