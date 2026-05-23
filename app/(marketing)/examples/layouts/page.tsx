import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function LayoutsPage() {
  return (
    <ExamplePageLayout
      badgeText='Layout'
      title='레이아웃 예제'
      description='사이드바, 그리드, 카드 배열 등 다양한 레이아웃 구조와 모바일·태블릿·데스크톱 반응형 패턴을 확인하세요.'
    >
      <Section
        title='사이드바 레이아웃'
        description='flex를 활용한 사이드바 + 본문 구조입니다. 모바일에서는 사이드바가 상단으로 이동합니다.'
      >
        <div className='overflow-hidden rounded-lg border border-border/60'>
          <div className='flex flex-col md:flex-row'>
            {/* 사이드바 */}
            <aside className='w-full border-b border-border/60 bg-muted/40 p-4 md:w-48 md:border-b-0 md:border-r'>
              <p className='mb-3 text-xs font-semibold uppercase text-muted-foreground'>사이드바</p>
              <nav className='flex flex-row gap-1 md:flex-col'>
                {['대시보드', '사용자', '설정', '도움말'].map((item) => (
                  <div
                    key={item}
                    className='rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  >
                    {item}
                  </div>
                ))}
              </nav>
            </aside>
            {/* 본문 */}
            <main className='flex-1 p-6'>
              <p className='text-xs font-semibold uppercase text-muted-foreground'>본문 영역</p>
              <p className='mt-2 text-sm text-muted-foreground'>
                flex-1로 남은 공간을 모두 채웁니다. 사이드바의 너비는 고정(w-48)이고,
                본문은 가변 너비를 갖습니다.
              </p>
              <div className='mt-4 grid grid-cols-2 gap-3'>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className='h-16 rounded-md bg-muted/60 border border-border/60'
                  />
                ))}
              </div>
            </main>
          </div>
        </div>
      </Section>

      <Section
        title='그리드 레이아웃'
        description='CSS Grid를 활용한 반응형 카드 그리드입니다. 화면 크기에 따라 열 수가 자동 조정됩니다.'
      >
        <div className='space-y-4'>
          <div>
            <p className='mb-2 text-xs text-muted-foreground'>
              1열 (모바일) → 2열 (sm) → 4열 (lg)
            </p>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'>
              {['주문', '사용자', '매출', '방문자'].map((label, i) => (
                <div
                  key={label}
                  className='flex h-20 flex-col items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-sm'
                >
                  <span className='font-semibold'>{label}</span>
                  <span className='text-xs text-muted-foreground'>col {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className='mb-2 text-xs text-muted-foreground'>
              1열 (모바일) → 2열 (sm) → 3열 (lg)
            </p>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className='flex h-16 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-sm text-muted-foreground'
                >
                  item {i}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        title='카드 레이아웃'
        description='shadcn/ui Card 컴포넌트를 활용한 정보 카드 배열입니다.'
      >
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <Card>
            <CardHeader className='pb-2'>
              <Badge variant='secondary' className='w-fit text-xs'>기본</Badge>
              <CardTitle className='text-base'>기본 카드</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                CardHeader, CardTitle, CardContent, CardDescription으로 구성됩니다.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className='border-primary/30 bg-primary/5'>
            <CardHeader className='pb-2'>
              <Badge className='w-fit text-xs'>강조</Badge>
              <CardTitle className='text-base'>강조 카드</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                border-primary와 bg-primary로 시각적 강조를 표현합니다.
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='pb-2'>
              <Badge variant='outline' className='w-fit text-xs'>액션</Badge>
              <CardTitle className='text-base'>액션 카드</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>CardFooter에 버튼 등 액션 요소를 배치합니다.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        title='반응형 컨테이너'
        description='max-w 유틸리티로 콘텐츠 최대 너비를 제한합니다. mx-auto로 중앙 정렬을 적용합니다.'
      >
        <div className='space-y-2'>
          {[
            { label: 'max-w-sm', maxW: 'max-w-sm', px: '384px' },
            { label: 'max-w-md', maxW: 'max-w-md', px: '448px' },
            { label: 'max-w-lg', maxW: 'max-w-lg', px: '512px' },
            { label: 'max-w-xl', maxW: 'max-w-xl', px: '576px' },
            { label: 'max-w-2xl', maxW: 'max-w-2xl', px: '672px' },
            { label: 'max-w-4xl', maxW: 'max-w-4xl', px: '896px' },
          ].map(({ label, maxW, px }) => (
            <div key={label} className={`${maxW} rounded bg-muted/60 border border-border/60 px-3 py-2`}>
              <span className='font-mono text-xs font-medium'>{label}</span>
              <span className='ml-2 text-xs text-muted-foreground'>{px}</span>
            </div>
          ))}
        </div>
      </Section>
    </ExamplePageLayout>
  );
}
