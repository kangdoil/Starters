'use client';

import { useState, useRef, useEffect } from 'react';
import { Loader2, RefreshCw, ChevronLeft, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

interface StatItem {
  label: string;
  value: string;
  change: string;
}

// 페이지네이션 데이터
const ALL_ITEMS = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  title: `항목 ${i + 1}`,
  description: `이것은 항목 ${i + 1}의 설명입니다.`,
  status: i % 3 === 0 ? '완료' : i % 3 === 1 ? '진행 중' : '대기',
}));

const ITEMS_PER_PAGE = 5;

export default function DataFetchingPage() {
  // 로딩 스피너 예제
  const [loadingStatus, setLoadingStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [statsData, setStatsData] = useState<StatItem[] | null>(null);

  // 에러 처리 예제
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>('idle');

  // 페이지네이션
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(ALL_ITEMS.length / ITEMS_PER_PAGE);
  const currentItems = ALL_ITEMS.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // 타이머 ref — 언마운트 시 클린업
  const fetchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (fetchTimerRef.current) clearTimeout(fetchTimerRef.current);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  function simulateFetch() {
    if (fetchTimerRef.current) clearTimeout(fetchTimerRef.current);
    setLoadingStatus('loading');
    setStatsData(null);
    fetchTimerRef.current = setTimeout(() => {
      setStatsData([
        { label: '총 사용자', value: '1,234', change: '+12%' },
        { label: '오늘 방문자', value: '567', change: '+5%' },
        { label: '총 매출', value: '₩4,521,000', change: '+8%' },
        { label: '전환율', value: '3.2%', change: '-0.4%' },
      ]);
      setLoadingStatus('done');
    }, 1500);
  }

  function simulateFetchWithError() {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setFetchStatus('loading');
    errorTimerRef.current = setTimeout(() => {
      setFetchStatus(Math.random() > 0.5 ? 'success' : 'error');
    }, 1000);
  }

  const statusBadgeVariant = (status: string) => {
    if (status === '완료') return 'default';
    if (status === '진행 중') return 'secondary';
    return 'outline';
  };

  return (
    <ExamplePageLayout
      badgeText='Data'
      title='데이터 페칭'
      description='setTimeout으로 API 호출을 시뮬레이션하여 로딩 상태, 에러 처리, 페이지네이션 패턴을 확인하세요.'
    >
      <Section
        title='로딩 스피너'
        description='버튼 클릭 → 로딩 상태 → 데이터 표시 흐름입니다. Loader2 아이콘과 animate-spin을 활용합니다.'
      >
        <div className='space-y-4'>
          <Button
            onClick={simulateFetch}
            disabled={loadingStatus === 'loading'}
            className='gap-2'
          >
            {loadingStatus === 'loading' ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                불러오는 중...
              </>
            ) : (
              <>
                <RefreshCw className='h-4 w-4' />
                데이터 불러오기
              </>
            )}
          </Button>

          {loadingStatus === 'idle' && (
            <p className='text-sm text-muted-foreground'>버튼을 클릭하면 데이터를 불러옵니다.</p>
          )}

          {loadingStatus === 'loading' && (
            <div className='flex h-24 items-center justify-center rounded-lg border border-border/60 bg-muted/30'>
              <div className='flex flex-col items-center gap-2'>
                <Loader2 className='h-6 w-6 animate-spin text-primary' />
                <p className='text-sm text-muted-foreground'>데이터를 불러오는 중입니다...</p>
              </div>
            </div>
          )}

          {loadingStatus === 'done' && statsData && (
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
              {statsData.map((item) => (
                <Card key={item.label}>
                  <CardHeader className='pb-1'>
                    <CardDescription className='text-xs'>{item.label}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className='font-bold'>{item.value}</p>
                    <p
                      className={`text-xs ${
                        item.change.startsWith('+')
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {item.change}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section
        title='에러 처리'
        description='50% 확률로 성공 또는 실패를 시뮬레이션합니다. idle/loading/success/error 4가지 상태를 처리합니다.'
      >
        <div className='space-y-4'>
          <Button
            variant='outline'
            onClick={simulateFetchWithError}
            disabled={fetchStatus === 'loading'}
            className='gap-2'
          >
            {fetchStatus === 'loading' ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                처리 중...
              </>
            ) : (
              '요청 보내기 (50% 실패 확률)'
            )}
          </Button>

          {fetchStatus === 'idle' && (
            <div className='rounded-lg border border-border/60 bg-muted/20 px-4 py-6 text-center'>
              <p className='text-sm text-muted-foreground'>버튼을 클릭하면 요청을 시작합니다.</p>
            </div>
          )}

          {fetchStatus === 'loading' && (
            <div className='rounded-lg border border-border/60 bg-muted/20 px-4 py-6 text-center'>
              <Loader2 className='mx-auto mb-2 h-5 w-5 animate-spin text-muted-foreground' />
              <p className='text-sm text-muted-foreground'>서버에 요청 중...</p>
            </div>
          )}

          {fetchStatus === 'success' && (
            <div className='rounded-lg border border-green-200 bg-green-50 px-4 py-6 text-center dark:border-green-900 dark:bg-green-950'>
              <CheckCircle2 className='mx-auto mb-2 h-6 w-6 text-green-600 dark:text-green-400' />
              <p className='font-medium text-green-800 dark:text-green-200'>요청 성공!</p>
              <p className='mt-1 text-sm text-green-600 dark:text-green-400'>
                데이터를 성공적으로 가져왔습니다.
              </p>
              <Button
                size='sm'
                variant='outline'
                className='mt-3'
                onClick={() => setFetchStatus('idle')}
              >
                초기화
              </Button>
            </div>
          )}

          {fetchStatus === 'error' && (
            <div className='rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center dark:border-red-900 dark:bg-red-950'>
              <XCircle className='mx-auto mb-2 h-6 w-6 text-red-600 dark:text-red-400' />
              <p className='font-medium text-red-800 dark:text-red-200'>요청 실패</p>
              <p className='mt-1 text-sm text-red-600 dark:text-red-400'>
                서버와 통신 중 오류가 발생했습니다.
              </p>
              <Button
                size='sm'
                variant='outline'
                className='mt-3'
                onClick={simulateFetchWithError}
              >
                재시도
              </Button>
            </div>
          )}
        </div>
      </Section>

      <Section
        title='페이지네이션'
        description={`전체 ${ALL_ITEMS.length}개 항목을 ${ITEMS_PER_PAGE}개씩 나누어 표시합니다.`}
      >
        <div className='space-y-3'>
          <div className='rounded-lg border border-border/60'>
            {currentItems.map((item, i) => (
              <div
                key={item.id}
                className={`flex items-center justify-between px-4 py-3 ${
                  i < currentItems.length - 1 ? 'border-b border-border/60' : ''
                }`}
              >
                <div>
                  <p className='text-sm font-medium'>{item.title}</p>
                  <p className='text-xs text-muted-foreground'>{item.description}</p>
                </div>
                <Badge variant={statusBadgeVariant(item.status)} className='text-xs'>
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>

          <div className='flex items-center justify-between'>
            <p className='text-xs text-muted-foreground'>
              전체 {ALL_ITEMS.length}개 중 {(page - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(page * ITEMS_PER_PAGE, ALL_ITEMS.length)}개 표시
            </p>
            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8'
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeft className='h-4 w-4' />
              </Button>
              <span className='text-sm'>
                {page} / {totalPages}
              </span>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8'
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                <ChevronRight className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </ExamplePageLayout>
  );
}
