'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Bell, Check, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className='space-y-4'>
      <div>
        <h2 className='font-heading text-xl font-semibold tracking-tight'>{title}</h2>
        {description && (
          <p className='mt-1 text-sm text-muted-foreground'>{description}</p>
        )}
      </div>
      <Separator />
      <div>{children}</div>
    </section>
  );
}

export default function ShowcasePage() {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className='mx-auto max-w-4xl px-4 py-8 md:px-6'>
      <div className='mb-10'>
        <h1 className='font-heading text-2xl font-bold tracking-tight md:text-3xl'>
          컴포넌트 Showcase
        </h1>
        <p className='mt-2 text-muted-foreground'>
          shadcn/ui 컴포넌트 모음. 복사해서 바로 사용하세요.
        </p>
      </div>

      <div className='space-y-12'>
        {/* Buttons */}
        <Section title='Button' description='다양한 variant와 size를 제공합니다.'>
          <div className='space-y-4'>
            <div className='flex flex-wrap gap-2'>
              <Button variant='default'>Default</Button>
              <Button variant='secondary'>Secondary</Button>
              <Button variant='outline'>Outline</Button>
              <Button variant='ghost'>Ghost</Button>
              <Button variant='destructive'>Destructive</Button>
              <Button variant='link'>Link</Button>
            </div>
            <div className='flex flex-wrap items-center gap-2'>
              <Button size='sm'>Small</Button>
              <Button size='default'>Default</Button>
              <Button size='lg'>Large</Button>
              <Button size='icon' aria-label='알림'>
                <Bell className='h-4 w-4' />
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </Section>

        {/* Badges */}
        <Section title='Badge' description='상태 및 레이블 표시에 사용합니다.'>
          <div className='flex flex-wrap gap-2'>
            <Badge>Default</Badge>
            <Badge variant='secondary'>Secondary</Badge>
            <Badge variant='outline'>Outline</Badge>
            <Badge variant='destructive'>Destructive</Badge>
            <Badge className='bg-emerald-500 text-white hover:bg-emerald-600'>
              성공
            </Badge>
            <Badge className='bg-amber-500 text-white hover:bg-amber-600'>
              경고
            </Badge>
          </div>
        </Section>

        {/* Cards */}
        <Section title='Card' description='컨텐츠를 담는 컨테이너 컴포넌트입니다.'>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <Card className='border-border/60'>
              <CardHeader>
                <CardTitle>프로젝트 A</CardTitle>
                <CardDescription>웹 애플리케이션 리뉴얼 프로젝트</CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-muted-foreground'>
                  Next.js와 TypeScript를 활용한 풀스택 웹 애플리케이션 개발
                  프로젝트입니다.
                </p>
              </CardContent>
              <CardFooter className='flex justify-between'>
                <Badge variant='secondary'>진행 중</Badge>
                <Button variant='outline' size='sm'>
                  자세히 보기
                </Button>
              </CardFooter>
            </Card>

            <Card className='border-border/60'>
              <CardHeader>
                <div className='flex items-start justify-between'>
                  <div>
                    <CardTitle>통계</CardTitle>
                    <CardDescription>이번 달 요약</CardDescription>
                  </div>
                  <Badge>
                    <Check className='mr-1 h-3 w-3' />
                    완료
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className='space-y-2'>
                {[
                  { label: '배포 횟수', value: '24회' },
                  { label: '해결된 이슈', value: '137개' },
                  { label: '코드 리뷰', value: '58건' },
                ].map(({ label, value }) => (
                  <div key={label} className='flex justify-between text-sm'>
                    <span className='text-muted-foreground'>{label}</span>
                    <span className='font-medium'>{value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Input & Label */}
        <Section title='Input & Label' description='폼 입력 컴포넌트입니다.'>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='email'>이메일</Label>
              <Input
                id='email'
                type='email'
                placeholder='example@email.com'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='password'>비밀번호</Label>
              <Input id='password' type='password' placeholder='••••••••' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='disabled-input'>비활성 입력</Label>
              <Input id='disabled-input' placeholder='비활성 상태' disabled />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='search'>검색</Label>
              <Input id='search' type='search' placeholder='검색어를 입력하세요...' />
            </div>
          </div>
        </Section>

        {/* Tabs */}
        <Section title='Tabs' description='탭 기반 컨텐츠 전환 컴포넌트입니다.'>
          <Tabs defaultValue='tab1'>
            <TabsList>
              <TabsTrigger value='tab1'>계정 설정</TabsTrigger>
              <TabsTrigger value='tab2'>보안</TabsTrigger>
              <TabsTrigger value='tab3'>알림</TabsTrigger>
            </TabsList>
            <TabsContent value='tab1' className='mt-4 space-y-3'>
              <div className='space-y-2'>
                <Label>이름</Label>
                <Input defaultValue='홍길동' />
              </div>
              <div className='space-y-2'>
                <Label>이메일</Label>
                <Input defaultValue='hong@example.com' />
              </div>
              <Button size='sm'>저장</Button>
            </TabsContent>
            <TabsContent value='tab2' className='mt-4'>
              <p className='text-sm text-muted-foreground'>
                비밀번호 변경, 2단계 인증 설정 등 보안 관련 설정이 여기에 표시됩니다.
              </p>
            </TabsContent>
            <TabsContent value='tab3' className='mt-4'>
              <p className='text-sm text-muted-foreground'>
                이메일, 푸시 알림 설정이 여기에 표시됩니다.
              </p>
            </TabsContent>
          </Tabs>
        </Section>

        {/* Avatar */}
        <Section title='Avatar' description='사용자 프로필 이미지 컴포넌트입니다.'>
          <div className='flex flex-wrap items-end gap-4'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src='' />
              <AvatarFallback className='text-xs'>김민</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src='' />
              <AvatarFallback>이서</AvatarFallback>
            </Avatar>
            <Avatar className='h-12 w-12'>
              <AvatarImage src='' />
              <AvatarFallback>박지</AvatarFallback>
            </Avatar>
            <Avatar className='h-16 w-16'>
              <AvatarImage src='' />
              <AvatarFallback className='text-lg'>JD</AvatarFallback>
            </Avatar>
          </div>
        </Section>

        {/* Dropdown Menu */}
        <Section title='Dropdown Menu' description='컨텍스트 메뉴 컴포넌트입니다.'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' className='gap-2'>
                <Avatar className='h-5 w-5'>
                  <AvatarFallback className='text-xs'>김민</AvatarFallback>
                </Avatar>
                내 계정
                <ChevronDown className='h-4 w-4 text-muted-foreground' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start' className='w-48'>
              <DropdownMenuLabel>내 계정</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className='mr-2 h-4 w-4' />
                프로필
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className='mr-2 h-4 w-4' />
                설정
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className='text-destructive focus:text-destructive'>
                <LogOut className='mr-2 h-4 w-4' />
                로그아웃
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Section>

        {/* Toast / Sonner */}
        <Section
          title='Toast (Sonner)'
          description='알림 토스트 컴포넌트입니다. 버튼을 클릭해보세요.'
        >
          <div className='flex flex-wrap gap-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={() => toast('일반 알림 메시지입니다.')}
            >
              기본 토스트
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() =>
                toast.success('작업이 성공적으로 완료되었습니다!')
              }
            >
              성공
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() => toast.error('오류가 발생했습니다.')}
            >
              오류
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() =>
                toast.warning('주의가 필요한 상황입니다.')
              }
            >
              경고
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() =>
                toast.info('참고할 정보가 있습니다.', {
                  description: '자세한 내용은 설정 페이지를 확인하세요.',
                })
              }
            >
              정보 (설명 포함)
            </Button>
          </div>
        </Section>
      </div>
    </div>
  );
}
