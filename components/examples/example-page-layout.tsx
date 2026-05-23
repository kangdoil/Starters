import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ExamplePageLayoutProps {
  title: string;
  description: string;
  badgeText: string;
  children: React.ReactNode;
}

export function ExamplePageLayout({
  title,
  description,
  badgeText,
  children,
}: ExamplePageLayoutProps) {
  return (
    <div className='mx-auto max-w-4xl px-4 py-8 md:px-6'>
      <div className='mb-10'>
        <Button asChild variant='ghost' size='sm' className='mb-4 gap-1 pl-0'>
          <Link href='/examples'>
            <ArrowLeft className='h-4 w-4' />
            예제 모음으로
          </Link>
        </Button>
        <Badge variant='secondary' className='mb-3 rounded-full px-3 py-0.5 text-xs'>
          {badgeText}
        </Badge>
        <h1 className='font-heading text-3xl font-bold tracking-tight'>{title}</h1>
        <p className='mt-2 text-muted-foreground'>{description}</p>
      </div>
      <div className='space-y-12'>{children}</div>
    </div>
  );
}
