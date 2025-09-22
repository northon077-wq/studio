'use client';

import Link from 'next/link';
import { Logo } from './icons';

export function SiteHeader() {

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-3">
          <Logo className="h-10 w-10 text-primary" />
          <span className="font-headline text-2xl font-bold tracking-wider">
            ComicVerse Hub
          </span>
        </Link>
      </div>
    </header>
  );
}
