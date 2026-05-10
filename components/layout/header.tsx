'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-sm'>
      <div className='mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6'>
        {/* 로고 */}
        <Link href='/' className='flex items-center gap-2 font-semibold'>
          <Zap className='h-5 w-5 text-primary' />
          <span className='text-sm'>{siteConfig.name}</span>
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className='hidden items-center gap-1 md:flex'>
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                pathname === item.href
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground'
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* 우측 액션 */}
        <div className='flex items-center gap-1'>
          <ThemeToggle />
          {/* 모바일 햄버거 */}
          <Button
            variant='ghost'
            size='icon'
            className='md:hidden'
            aria-label='메뉴 열기'
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className='h-4 w-4' /> : <Menu className='h-4 w-4' />}
          </Button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {menuOpen && (
        <nav className='border-t border-border/60 bg-background px-4 py-3 md:hidden'>
          <ul className='flex flex-col gap-1'>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                    pathname === item.href
                      ? 'bg-accent text-accent-foreground font-medium'
                      : 'text-muted-foreground'
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
