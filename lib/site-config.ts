import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Next.js Starter Kit',
  description:
    'Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui로 빠르게 시작하는 모던 웹 스타터킷',
  url: 'https://github.com',
  links: {
    github: 'https://github.com',
    docs: '/showcase',
  },
  nav: [
    { title: 'Home', href: '/' },
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Showcase', href: '/showcase' },
    { title: '예제 모음', href: '/examples' },
  ],
};
