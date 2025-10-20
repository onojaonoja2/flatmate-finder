'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-text-primary">
        Flatmate Finder
      </Link>
      <ThemeToggle />
    </header>
  );
}
