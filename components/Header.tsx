'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-bg-primary p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-text-primary">
        Flatmate Finder
      </Link>
      <ThemeToggle />
    </header>
  );
}
