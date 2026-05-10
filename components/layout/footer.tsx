import Link from 'next/link';
import { Zap } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export function Footer() {
  return (
    <footer className='border-t border-border/60 bg-background'>
      <div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground md:flex-row md:px-6'>
        <div className='flex items-center gap-2'>
          <Zap className='h-4 w-4 text-primary' />
          <span className='font-medium text-foreground'>{siteConfig.name}</span>
        </div>

        <div className='flex items-center gap-4'>
          {siteConfig.links.github && (
            <Link
              href={siteConfig.links.github}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-foreground transition-colors'
            >
              GitHub
            </Link>
          )}
          {siteConfig.links.docs && (
            <Link
              href={siteConfig.links.docs}
              className='hover:text-foreground transition-colors'
            >
              Docs
            </Link>
          )}
        </div>

        <p>© {new Date().getFullYear()} Next.js Starter Kit. MIT License.</p>
      </div>
    </footer>
  );
}
