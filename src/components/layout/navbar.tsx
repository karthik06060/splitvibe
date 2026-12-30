'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export function Navbar() {
  const router = useRouter();

  return (
    <nav className="bg-sv-surface border-b border-sv-elevated sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-violet bg-clip-text text-transparent">
              SplitVibe
            </span>
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="/dashboard" className="text-sv-text-secondary hover:text-sv-text transition">
              Dashboard
            </Link>
            <Link href="/arena" className="text-sv-text-secondary hover:text-sv-text transition">
              Cyber Arena
            </Link>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={() => router.push('/login')}>
            Sign In
          </Button>
          <Button size="sm" onClick={() => router.push('/register')}>
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}
