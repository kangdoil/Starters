'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Bell, User, Settings, LogOut, Star, Zap, Heart } from 'lucide-react';
import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';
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

export default function ComponentsPage() {
  const [inputValue, setInputValue] = useState('');

  return (
    <ExamplePageLayout
      badgeText='UI'
      title='컴포넌트 쇼케이스'
      description='shadcn/ui 기반의 모든 UI 컴포넌트 동작을 확인하고 코드 예제를 살펴보세요.'
    >
      <Section
        title='Button'
        description='다양한 variant와 size를 지원합니다. 링크로 사용하려면 asChild + Link를 조합합니다.'
      >
        <div className='space-y-3'>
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
            <Button size='icon' variant='outline'>
              <Bell className='h-4 w-4' />
            </Button>
          </div>
          <div className='flex flex-wrap gap-2'>
            <Button disabled>비활성화</Button>
            <Button className='gap-2'>
              <Star className='h-4 w-4' />
              아이콘 포함
            </Button>
            <Button variant='outline' className='gap-2'>
              <Zap className='h-4 w-4' />
              아이콘 포함
            </Button>
          </div>
        </div>
      </Section>

      <Section
        title='Badge'
        description='상태나 카테고리를 표시합니다. 작은 라벨이 필요할 때 사용합니다.'
      >
        <div className='flex flex-wrap gap-2'>
          <Badge>Default</Badge>
          <Badge variant='secondary'>Secondary</Badge>
          <Badge variant='outline'>Outline</Badge>
          <Badge variant='destructive'>Destructive</Badge>
          <Badge className='bg-green-500 hover:bg-green-600'>성공</Badge>
          <Badge className='bg-yellow-500 hover:bg-yellow-600'>경고</Badge>
          <Badge className='bg-blue-500 hover:bg-blue-600'>정보</Badge>
        </div>
      </Section>

      <Section
        title='Card'
        description='정보를 그룹화하는 컨테이너입니다. Header, Content, Footer로 구성됩니다.'
      >
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>기본 카드</CardTitle>
              <CardDescription>CardDescription으로 부제목을 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>CardContent 영역의 본문 내용입니다.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex-row items-center justify-between pb-2'>
              <CardTitle className='text-sm font-medium'>총 매출</CardTitle>
              <Zap className='h-4 w-4 text-muted-foreground' />
            </CardHeader>
            <CardContent>
              <p className='text-2xl font-bold'>₩4,521,000</p>
              <p className='mt-1 text-xs text-muted-foreground'>+12.3% 지난달 대비</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className='text-base'>액션 카드</CardTitle>
              <CardDescription>CardFooter에 액션을 배치합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className='text-sm text-muted-foreground'>내용 영역입니다.</p>
            </CardContent>
            <CardFooter className='gap-2'>
              <Button size='sm' className='flex-1'>확인</Button>
              <Button size='sm' variant='outline' className='flex-1'>취소</Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section
        title='Input & Label'
        description='폼 입력 요소입니다. Label과 함께 htmlFor/id를 연결해 접근성을 확보합니다.'
      >
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='text-input'>텍스트 입력</Label>
            <Input
              id='text-input'
              placeholder='텍스트를 입력하세요'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='email-input'>이메일</Label>
            <Input id='email-input' type='email' placeholder='you@example.com' />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='password-input'>비밀번호</Label>
            <Input id='password-input' type='password' placeholder='비밀번호' />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='disabled-input'>비활성화</Label>
            <Input id='disabled-input' disabled placeholder='비활성화된 입력' />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='error-input' className='text-destructive'>
              오류 상태
            </Label>
            <Input
              id='error-input'
              aria-invalid
              placeholder='오류가 있는 입력'
              className='border-destructive'
            />
            <p className='text-xs text-destructive'>이 필드는 필수입니다.</p>
          </div>
          <div className='space-y-2'>
            <Label htmlFor='search-input'>검색</Label>
            <Input id='search-input' type='search' placeholder='검색어를 입력하세요' />
          </div>
        </div>
      </Section>

      <Section
        title='Tabs'
        description='콘텐츠를 탭으로 구분합니다. defaultValue로 초기 탭을 지정합니다.'
      >
        <Tabs defaultValue='tab1'>
          <TabsList>
            <TabsTrigger value='tab1'>개요</TabsTrigger>
            <TabsTrigger value='tab2'>분석</TabsTrigger>
            <TabsTrigger value='tab3'>설정</TabsTrigger>
          </TabsList>
          <TabsContent value='tab1' className='mt-4'>
            <Card>
              <CardHeader>
                <CardTitle className='text-base'>개요 탭</CardTitle>
                <CardDescription>전체 현황을 한눈에 확인합니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-muted-foreground'>개요 탭의 콘텐츠 영역입니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value='tab2' className='mt-4'>
            <Card>
              <CardHeader>
                <CardTitle className='text-base'>분석 탭</CardTitle>
                <CardDescription>상세 데이터를 분석합니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-muted-foreground'>분석 탭의 콘텐츠 영역입니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value='tab3' className='mt-4'>
            <Card>
              <CardHeader>
                <CardTitle className='text-base'>설정 탭</CardTitle>
                <CardDescription>환경설정을 변경합니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-muted-foreground'>설정 탭의 콘텐츠 영역입니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Section>

      <Section
        title='Avatar'
        description='사용자 프로필 이미지를 표시합니다. 이미지가 없으면 AvatarFallback이 표시됩니다.'
      >
        <div className='flex flex-wrap items-end gap-4'>
          <div className='flex flex-col items-center gap-2'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src='' />
              <AvatarFallback className='text-xs'>SM</AvatarFallback>
            </Avatar>
            <span className='text-xs text-muted-foreground'>Small</span>
          </div>
          <div className='flex flex-col items-center gap-2'>
            <Avatar>
              <AvatarImage src='' />
              <AvatarFallback>MD</AvatarFallback>
            </Avatar>
            <span className='text-xs text-muted-foreground'>Default</span>
          </div>
          <div className='flex flex-col items-center gap-2'>
            <Avatar className='h-12 w-12'>
              <AvatarImage src='' />
              <AvatarFallback>LG</AvatarFallback>
            </Avatar>
            <span className='text-xs text-muted-foreground'>Large</span>
          </div>
          <div className='flex flex-col items-center gap-2'>
            <Avatar className='h-16 w-16'>
              <AvatarImage src='' />
              <AvatarFallback className='text-lg'>XL</AvatarFallback>
            </Avatar>
            <span className='text-xs text-muted-foreground'>XLarge</span>
          </div>
          <div className='flex flex-col items-center gap-2'>
            <div className='flex -space-x-2'>
              {['A', 'B', 'C'].map((char) => (
                <Avatar key={char} className='border-2 border-background'>
                  <AvatarFallback>{char}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className='text-xs text-muted-foreground'>Avatar Group</span>
          </div>
        </div>
      </Section>

      <Section
        title='Dropdown Menu'
        description='클릭 시 드롭다운 메뉴가 나타납니다. DropdownMenuTrigger로 트리거 요소를 지정합니다.'
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='outline' className='gap-2'>
              <Avatar className='h-5 w-5'>
                <AvatarFallback className='text-xs'>김</AvatarFallback>
              </Avatar>
              내 계정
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
            <DropdownMenuItem>
              <Heart className='mr-2 h-4 w-4' />
              즐겨찾기
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className='text-destructive'>
              <LogOut className='mr-2 h-4 w-4' />
              로그아웃
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section
        title='Toast (Sonner)'
        description='알림 메시지를 화면 하단에 표시합니다. 루트 레이아웃에 Toaster 컴포넌트가 필요합니다.'
      >
        <div className='flex flex-wrap gap-2'>
          <Button variant='outline' onClick={() => toast('기본 알림 메시지입니다.')}>
            기본
          </Button>
          <Button
            variant='outline'
            onClick={() => toast.success('작업이 성공적으로 완료되었습니다.')}
          >
            성공
          </Button>
          <Button
            variant='outline'
            onClick={() => toast.error('오류가 발생했습니다. 다시 시도해주세요.')}
          >
            오류
          </Button>
          <Button
            variant='outline'
            onClick={() => toast.warning('주의가 필요한 작업입니다.')}
          >
            경고
          </Button>
          <Button
            variant='outline'
            onClick={() => toast.info('참고할 정보를 안내합니다.')}
          >
            정보
          </Button>
          <Button
            variant='outline'
            onClick={() => {
              const id = toast.loading('처리 중...');
              setTimeout(() => toast.success('완료!', { id }), 2000);
            }}
          >
            로딩 → 완료
          </Button>
        </div>
      </Section>
    </ExamplePageLayout>
  );
}
