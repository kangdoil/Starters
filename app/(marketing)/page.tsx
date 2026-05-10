import Link from 'next/link';
import {
  ArrowRight,
  Zap,
  Layers,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const features = [
  {
    icon: Rocket,
    title: 'Next.js 16 App Router',
    description:
      'React Server Components, 스트리밍, 중첩 레이아웃을 활용한 최신 Next.js 아키텍처',
    badge: '프레임워크',
  },
  {
    icon: ShieldCheck,
    title: 'TypeScript',
    description:
      '엄격한 타입 체크로 런타임 오류를 방지하고 IDE 자동완성을 극대화',
    badge: '언어',
  },
  {
    icon: Palette,
    title: 'Tailwind CSS v4',
    description:
      'OKLch 색상 공간과 CSS 변수 기반 테마 시스템. 라이트/다크 모드 완벽 지원',
    badge: '스타일링',
  },
  {
    icon: Layers,
    title: 'shadcn/ui',
    description:
      'Radix UI 기반의 접근성 높은 컴포넌트. 필요한 것만 복사해 완전히 커스터마이징 가능',
    badge: 'UI',
  },
  {
    icon: Code2,
    title: 'lucide-react',
    description:
      '1,000개 이상의 일관된 오픈소스 아이콘. Tree-shaking으로 번들 크기 최소화',
    badge: '아이콘',
  },
  {
    icon: Zap,
    title: 'next-themes',
    description:
      '시스템 설정 감지 + 수동 전환을 지원하는 깜빡임 없는 다크모드 구현',
    badge: '테마',
  },
];

export default function HomePage() {
  return (
    <div className='flex flex-col'>
      {/* Hero 섹션 */}
      <section className='relative flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-36'>
        <Badge variant='secondary' className='rounded-full px-4 py-1 text-xs'>
          Next.js 16 + TypeScript + Tailwind v4
        </Badge>

        <h1 className='max-w-3xl font-heading text-4xl font-bold tracking-tight md:text-6xl'>
          더 빠르게 시작하는
          <br />
          <span className='text-primary'>모던 웹 스타터킷</span>
        </h1>

        <p className='max-w-xl text-base text-muted-foreground md:text-lg'>
          Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui가 모두 설정된 상태로
          시작하세요. 반복 설정 없이 바로 비즈니스 로직에 집중할 수 있습니다.
        </p>

        <div className='flex flex-wrap items-center justify-center gap-3'>
          <Button asChild size='lg' className='gap-2 rounded-full'>
            <Link href='/showcase'>
              컴포넌트 살펴보기
              <ArrowRight className='h-4 w-4' />
            </Link>
          </Button>
          <Button asChild variant='outline' size='lg' className='gap-2 rounded-full'>
            <Link href='/dashboard'>대시보드 예시</Link>
          </Button>
        </div>
      </section>

      {/* Features 섹션 */}
      <section className='bg-muted/40 px-4 py-16 md:py-24'>
        <div className='mx-auto max-w-6xl'>
          <div className='mb-12 text-center'>
            <h2 className='font-heading text-3xl font-bold tracking-tight md:text-4xl'>
              포함된 기술 스택
            </h2>
            <p className='mt-3 text-muted-foreground'>
              최신 도구로 구성된 프로덕션 레디 스택
            </p>
          </div>

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {features.map(({ icon: Icon, title, description, badge }) => (
              <Card
                key={title}
                className='border-border/60 transition-shadow hover:shadow-md'
              >
                <CardHeader className='pb-3'>
                  <div className='mb-2 flex items-center justify-between'>
                    <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10'>
                      <Icon className='h-5 w-5 text-primary' />
                    </div>
                    <Badge variant='outline' className='text-xs'>
                      {badge}
                    </Badge>
                  </div>
                  <CardTitle className='text-base'>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className='text-sm leading-relaxed'>
                    {description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className='px-4 py-16 text-center md:py-24'>
        <div className='mx-auto max-w-2xl'>
          <h2 className='font-heading text-3xl font-bold tracking-tight md:text-4xl'>
            지금 바로 시작하세요
          </h2>
          <p className='mt-4 text-muted-foreground'>
            이 레포지토리를 클론하거나 포크해서 바로 개발을 시작할 수 있습니다.
          </p>
          <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
            <Button asChild size='lg' className='gap-2 rounded-full'>
              <Link href='https://github.com' target='_blank' rel='noopener noreferrer'>
                GitHub에서 보기
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Button>
            <Button asChild variant='outline' size='lg' className='rounded-full'>
              <Link href='/showcase'>Showcase 보기</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
