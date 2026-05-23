import {
  Users,
  DollarSign,
  Activity,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const stats = [
  {
    title: '총 사용자',
    value: '12,847',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    description: '지난 달 대비',
  },
  {
    title: '월 수익',
    value: '₩4,230,000',
    change: '+8.2%',
    trend: 'up',
    icon: DollarSign,
    description: '지난 달 대비',
  },
  {
    title: '활성 세션',
    value: '1,293',
    change: '-3.1%',
    trend: 'down',
    icon: Activity,
    description: '지난 시간 대비',
  },
  {
    title: '오류율',
    value: '0.42%',
    change: '-0.08%',
    trend: 'up',
    icon: AlertTriangle,
    description: '지난 주 대비',
  },
];

const recentUsers = [
  {
    name: '김민준',
    email: 'minjun@example.com',
    role: '관리자',
    status: '활성',
    avatar: '',
    initials: '김민',
  },
  {
    name: '이서연',
    email: 'seoyeon@example.com',
    role: '에디터',
    status: '활성',
    avatar: '',
    initials: '이서',
  },
  {
    name: '박지호',
    email: 'jiho@example.com',
    role: '뷰어',
    status: '비활성',
    avatar: '',
    initials: '박지',
  },
  {
    name: '최수아',
    email: 'sua@example.com',
    role: '에디터',
    status: '활성',
    avatar: '',
    initials: '최수',
  },
  {
    name: '정우진',
    email: 'woojin@example.com',
    role: '뷰어',
    status: '활성',
    avatar: '',
    initials: '정우',
  },
];

export default function DashboardPage() {
  return (
    <div className='mx-auto max-w-6xl px-4 py-8 md:px-6'>
      <div className='mb-8'>
        <h1 className='font-heading text-2xl font-bold tracking-tight md:text-3xl'>
          대시보드
        </h1>
        <p className='mt-1 text-muted-foreground'>
          서비스 현황을 한눈에 확인하세요.
        </p>
      </div>

      {/* 통계 카드 */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {stats.map(({ title, value, change, trend, icon: Icon, description }) => (
          <Card key={title} className='border-border/60'>
            <CardHeader className='flex flex-row items-center justify-between pb-2'>
              <CardTitle className='text-sm font-medium text-muted-foreground'>
                {title}
              </CardTitle>
              <div className='flex h-8 w-8 items-center justify-center rounded-md bg-muted'>
                <Icon className='h-4 w-4 text-muted-foreground' />
              </div>
            </CardHeader>
            <CardContent>
              <p className='text-2xl font-bold'>{value}</p>
              <div className='mt-1 flex items-center gap-1 text-xs'>
                {trend === 'up' ? (
                  <TrendingUp className='h-3 w-3 text-emerald-500' />
                ) : (
                  <TrendingDown className='h-3 w-3 text-destructive' />
                )}
                <span
                  className={
                    trend === 'up' ? 'text-emerald-500' : 'text-destructive'
                  }
                >
                  {change}
                </span>
                <span className='text-muted-foreground'>{description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 탭 섹션 */}
      <div className='mt-8'>
        <Tabs defaultValue='overview'>
          <TabsList>
            <TabsTrigger value='overview'>개요</TabsTrigger>
            <TabsTrigger value='analytics'>분석</TabsTrigger>
            <TabsTrigger value='reports'>리포트</TabsTrigger>
          </TabsList>

          <TabsContent value='overview' className='mt-4'>
            <Card className='border-border/60'>
              <CardHeader>
                <CardTitle>최근 사용자</CardTitle>
                <CardDescription>
                  최근 가입하거나 활동한 사용자 목록입니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-1'>
                  {recentUsers.map((user, i) => (
                    <div key={user.email}>
                      <div className='flex items-center justify-between py-3'>
                        <div className='flex items-center gap-3'>
                          <Avatar className='h-9 w-9'>
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback className='text-xs'>
                              {user.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className='text-sm font-medium'>{user.name}</p>
                            <p className='text-xs text-muted-foreground'>
                              {user.email}
                            </p>
                          </div>
                        </div>
                        <div className='flex items-center gap-2'>
                          <span className='hidden text-xs text-muted-foreground sm:block'>
                            {user.role}
                          </span>
                          <Badge
                            variant={
                              user.status === '활성' ? 'default' : 'secondary'
                            }
                            className='text-xs'
                          >
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                      {i < recentUsers.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='analytics' className='mt-4'>
            <Card className='border-border/60'>
              <CardHeader>
                <CardTitle>분석</CardTitle>
                <CardDescription>
                  차트 및 상세 분석 데이터가 여기에 표시됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex h-48 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground'>
                  차트 컴포넌트를 여기에 추가하세요 (e.g. Recharts, Chart.js)
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='reports' className='mt-4'>
            <Card className='border-border/60'>
              <CardHeader>
                <CardTitle>리포트</CardTitle>
                <CardDescription>
                  생성된 리포트를 다운로드하거나 공유할 수 있습니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex h-48 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground'>
                  리포트 목록이 여기에 표시됩니다
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
