'use client';

import Link from 'next/link';
import { Logo } from './icons';

export function SiteHeader() {

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="inline-block font-headline text-xl font-bold">
              ComicVerse Hub
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
