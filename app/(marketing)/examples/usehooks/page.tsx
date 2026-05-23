'use client';

import { useState, useEffect } from 'react';
import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

// ── 커스텀 훅 정의 ──────────────────────────────────────────────

function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  function setValue(value: T) {
    setStoredValue(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }

  return [storedValue, setValue] as const;
}

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function update() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return size;
}

// ── 브레이크포인트 레이블 ────────────────────────────────────────

function getBreakpoint(width: number) {
  if (width < 640) return { label: 'xs', color: 'default' as const };
  if (width < 768) return { label: 'sm', color: 'secondary' as const };
  if (width < 1024) return { label: 'md', color: 'secondary' as const };
  if (width < 1280) return { label: 'lg', color: 'secondary' as const };
  return { label: 'xl', color: 'secondary' as const };
}

// ── 페이지 컴포넌트 ─────────────────────────────────────────────

export default function UseHooksPage() {
  // useLocalStorage 예제
  const [savedText, setSavedText] = useLocalStorage('example-text', '');
  const [inputText, setInputText] = useState(savedText);

  // useDebounce 예제
  const [rawValue, setRawValue] = useState('');
  const debouncedValue = useDebounce(rawValue, 300);

  // useWindowSize 예제
  const { width, height } = useWindowSize();
  const breakpoint = getBreakpoint(width);

  return (
    <ExamplePageLayout
      badgeText='Hooks'
      title='usehooks-ts 예제'
      description='자주 사용하는 커스텀 훅을 직접 구현하여 동작 원리를 이해하고 바로 활용할 수 있는 예제입니다.'
    >
      <Section
        title='useLocalStorage'
        description='로컬스토리지에 값을 저장·불러옵니다. 브라우저 새로고침 후에도 값이 유지됩니다.'
      >
        <Card>
          <CardContent className='pt-6'>
            <div className='space-y-4'>
              <div className='rounded-md bg-muted/40 p-3 text-xs font-mono text-muted-foreground'>
                {`function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });
  const setValue = (value: T) => {
    setStoredValue(value);
    localStorage.setItem(key, JSON.stringify(value));
  };
  return [storedValue, setValue] as const;
}`}
              </div>
              <div className='space-y-2'>
                <Label htmlFor='ls-input'>저장할 텍스트</Label>
                <div className='flex gap-2'>
                  <Input
                    id='ls-input'
                    placeholder='텍스트를 입력하고 저장 버튼을 누르세요'
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                  <Button
                    variant='outline'
                    onClick={() => setSavedText(inputText)}
                  >
                    저장
                  </Button>
                </div>
              </div>
              <div className='rounded-md border border-border/60 bg-muted/20 p-3'>
                <p className='text-xs text-muted-foreground'>로컬스토리지에 저장된 값:</p>
                <p className='mt-1 font-medium'>
                  {savedText || (
                    <span className='text-sm text-muted-foreground'>(없음)</span>
                  )}
                </p>
              </div>
              <p className='text-xs text-muted-foreground'>
                저장 후 새로고침해도 값이 유지됩니다. 키: <code className='rounded bg-muted px-1'>example-text</code>
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section
        title='useDebounce'
        description='값 변경을 지정한 시간(ms) 동안 지연시킵니다. 검색창, API 호출 최적화에 유용합니다.'
      >
        <Card>
          <CardContent className='pt-6'>
            <div className='space-y-4'>
              <div className='rounded-md bg-muted/40 p-3 text-xs font-mono text-muted-foreground'>
                {`function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);  // 클린업
  }, [value, delay]);
  return debouncedValue;
}`}
              </div>
              <div className='space-y-2'>
                <Label htmlFor='debounce-input'>검색어 입력 (300ms 딜레이)</Label>
                <Input
                  id='debounce-input'
                  placeholder='빠르게 입력해보세요'
                  value={rawValue}
                  onChange={(e) => setRawValue(e.target.value)}
                />
              </div>
              <div className='grid grid-cols-2 gap-3'>
                <div className='rounded-md border border-border/60 bg-muted/20 p-3'>
                  <p className='text-xs text-muted-foreground'>입력 중 (즉시)</p>
                  <p className='mt-1 min-h-[1.5rem] font-medium break-all'>
                    {rawValue || <span className='text-muted-foreground text-sm'>(없음)</span>}
                  </p>
                </div>
                <div className='rounded-md border border-primary/30 bg-primary/5 p-3'>
                  <p className='text-xs text-muted-foreground'>디바운스 적용값 (300ms 후)</p>
                  <p className='mt-1 min-h-[1.5rem] font-medium text-primary break-all'>
                    {debouncedValue || <span className='text-muted-foreground text-sm'>(없음)</span>}
                  </p>
                </div>
              </div>
              <p className='text-xs text-muted-foreground'>
                입력을 멈춘 후 300ms가 지나면 오른쪽 값이 업데이트됩니다.
                API 호출은 디바운스 적용값 기준으로 실행합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section
        title='useWindowSize'
        description='브라우저 창의 너비와 높이를 실시간으로 추적합니다. resize 이벤트를 구독하고 컴포넌트 언마운트 시 정리합니다.'
      >
        <Card>
          <CardContent className='pt-6'>
            <div className='space-y-4'>
              <div className='rounded-md bg-muted/40 p-3 text-xs font-mono text-muted-foreground'>
                {`function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);  // 클린업
  }, []);
  return size;
}`}
              </div>
              <div className='grid grid-cols-3 gap-3'>
                <div className='rounded-md border border-border/60 bg-muted/20 p-3 text-center'>
                  <p className='text-xs text-muted-foreground'>너비</p>
                  <p className='mt-1 text-xl font-bold tabular-nums'>{width}px</p>
                </div>
                <div className='rounded-md border border-border/60 bg-muted/20 p-3 text-center'>
                  <p className='text-xs text-muted-foreground'>높이</p>
                  <p className='mt-1 text-xl font-bold tabular-nums'>{height}px</p>
                </div>
                <div className='rounded-md border border-primary/30 bg-primary/5 p-3 text-center'>
                  <p className='text-xs text-muted-foreground'>브레이크포인트</p>
                  <div className='mt-1 flex justify-center'>
                    <Badge variant={breakpoint.color} className='text-base font-bold px-3'>
                      {breakpoint.label}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className='rounded-md bg-muted/30 p-3'>
                <p className='mb-2 text-xs font-medium'>Tailwind 브레이크포인트 기준</p>
                <div className='flex flex-wrap gap-2 text-xs'>
                  {[
                    { label: 'xs', range: '< 640px' },
                    { label: 'sm', range: '≥ 640px' },
                    { label: 'md', range: '≥ 768px' },
                    { label: 'lg', range: '≥ 1024px' },
                    { label: 'xl', range: '≥ 1280px' },
                  ].map(({ label, range }) => (
                    <span
                      key={label}
                      className={`rounded px-2 py-0.5 ${
                        label === breakpoint.label
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {label}: {range}
                    </span>
                  ))}
                </div>
              </div>
              <p className='text-xs text-muted-foreground'>
                브라우저 창 크기를 조절하면 위의 값이 실시간으로 변경됩니다.
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>
    </ExamplePageLayout>
  );
}
