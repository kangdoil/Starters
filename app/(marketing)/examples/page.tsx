import Link from 'next/link';
import {
  Layers,
  FormInput,
  LayoutTemplate,
  DatabaseZap,
  Settings2,
  BookOpen,
  ArrowRight,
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

const examples = [
  {
    icon: Layers,
    title: '컴포넌트 쇼케이스',
    description:
      '버튼, 인풋, 모달, 테이블 등 모든 UI 컴포넌트의 동작을 직접 확인하고 복사 가능한 코드 예제를 살펴보세요.',
    badge: 'UI',
    href: '/examples/components',
  },
  {
    icon: FormInput,
    title: '폼 예제',
    description:
      'React Hook Form과 Zod를 활용한 유효성 검사, 다단계 폼, 동적 필드 등 다양한 폼 구현 패턴을 확인하세요.',
    badge: 'Form',
    href: '/examples/forms',
  },
  {
    icon: LayoutTemplate,
    title: '레이아웃 예제',
    description:
      '사이드바, 그리드, 카드 배열 등 다양한 레이아웃 구조와 모바일·태블릿·데스크톱 반응형 패턴을 확인하세요.',
    badge: 'Layout',
    href: '/examples/layouts',
  },
  {
    icon: DatabaseZap,
    title: '데이터 페칭',
    description:
      'Server Component fetch, SWR, React Query를 이용한 API 호출과 로딩 상태, 에러 처리 등 데이터 관리 예제를 확인하세요.',
    badge: 'Data',
    href: '/examples/data-fetching',
  },
  {
    icon: Settings2,
    title: '설정 및 최적화',
    description:
      '이미지 최적화, 메타데이터 SEO 설정, PWA manifest 구성 등 프로덕션 환경을 위한 설정 예제를 확인하세요.',
    badge: 'Config',
    href: '/examples/optimization',
  },
  {
    icon: BookOpen,
    title: 'usehooks-ts 예제',
    description:
      'useLocalStorage, useDebounce, useIntersectionObserver 등 usehooks-ts 라이브러리의 다양한 훅 사용법과 실용적인 예제를 확인하세요.',
    badge: 'Hooks',
    href: '/examples/usehooks',
  },
];

export default function ExamplesPage() {
  return (
    <div className='flex flex-col'>
      {/* 헤더 섹션 */}
      <section className='px-4 py-16 text-center md:py-24'>
        <div className='mx-auto max-w-2xl'>
          <Badge variant='secondary' className='mb-4 rounded-full px-4 py-1 text-xs'>
            예제 모음
          </Badge>
          <h1 className='font-heading text-3xl font-bold tracking-tight md:text-5xl'>
            실전 예제로 배우는
            <br />
            <span className='text-primary'>모던 Next.js 패턴</span>
          </h1>
          <p className='mt-4 text-base text-muted-foreground md:text-lg'>
            컴포넌트 사용법부터 데이터 페칭, 성능 최적화까지
            <br />
            바로 가져다 쓸 수 있는 예제 모음입니다.
          </p>
        </div>
      </section>

      {/* 예제 카드 리스트 */}
      <section className='bg-muted/40 px-4 py-12 md:py-16'>
        <div className='mx-auto max-w-6xl'>
          <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {examples.map(({ icon: Icon, title, description, badge, href }) => (
              <Card
                key={title}
                className='group flex flex-col border-border/60 transition-shadow hover:shadow-md'
              >
                <CardHeader className='pb-3'>
                  <div className='mb-3 flex items-center justify-between'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20'>
                      <Icon className='h-5 w-5 text-primary' />
                    </div>
                    <Badge variant='outline' className='text-xs'>
                      {badge}
                    </Badge>
                  </div>
                  <CardTitle className='text-base'>{title}</CardTitle>
                </CardHeader>
                <CardContent className='flex flex-1 flex-col justify-between gap-4'>
                  <CardDescription className='text-sm leading-relaxed'>
                    {description}
                  </CardDescription>
                  <Button asChild variant='outline' size='sm' className='w-full gap-2'>
                    <Link href={href}>
                      예제 보기
                      <ArrowRight className='h-3.5 w-3.5' />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
