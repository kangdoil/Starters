'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { X } from 'lucide-react';
import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SEARCH_ITEMS = [
  'Next.js App Router',
  'React Server Components',
  'TypeScript 타입 추론',
  'Tailwind CSS v4',
  'shadcn/ui 컴포넌트',
  'usehooks-ts 라이브러리',
  'Zod 스키마 검증',
  'React Hook Form',
  'Prisma ORM',
  'tRPC API',
];

export default function FormsPage() {
  // 로그인 폼 상태
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});

  // 회원가입 폼 상태
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [signupErrors, setSignupErrors] = useState<Record<string, string>>({});

  // 검색 폼 상태
  const [query, setQuery] = useState('');

  // 태그 폼 상태
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['Next.js', 'TypeScript']);

  // 로그인 유효성 검사
  function validateLogin() {
    const errors: { email?: string; password?: string } = {};
    if (!loginForm.email) {
      errors.email = '이메일을 입력해주세요.';
    } else if (!EMAIL_REGEX.test(loginForm.email)) {
      errors.email = '올바른 이메일 형식이 아닙니다.';
    }
    if (!loginForm.password) {
      errors.password = '비밀번호를 입력해주세요.';
    } else if (loginForm.password.length < 8) {
      errors.password = '비밀번호는 8자 이상이어야 합니다.';
    }
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (validateLogin()) {
      toast.success('로그인 성공!', { description: `${loginForm.email}로 로그인했습니다.` });
    }
  }

  // 회원가입 유효성 검사
  function validateSignup() {
    const errors: Record<string, string> = {};
    if (!signupForm.name) errors.name = '이름을 입력해주세요.';
    if (!signupForm.email) {
      errors.email = '이메일을 입력해주세요.';
    } else if (!EMAIL_REGEX.test(signupForm.email)) {
      errors.email = '올바른 이메일 형식이 아닙니다.';
    }
    if (!signupForm.password) {
      errors.password = '비밀번호를 입력해주세요.';
    } else if (signupForm.password.length < 8) {
      errors.password = '비밀번호는 8자 이상이어야 합니다.';
    }
    if (signupForm.password !== signupForm.confirmPassword) {
      errors.confirmPassword = '비밀번호가 일치하지 않습니다.';
    }
    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (validateSignup()) {
      toast.success('회원가입 완료!', { description: '환영합니다!' });
      setSignupForm({ name: '', email: '', password: '', confirmPassword: '' });
    }
  }

  // 태그 추가/제거
  function addTag() {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput('');
  }

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  }

  const searchResults = query
    ? SEARCH_ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <ExamplePageLayout
      badgeText='Form'
      title='폼 예제'
      description='useState와 HTML 유효성 검사를 활용한 다양한 폼 구현 패턴입니다. 외부 라이브러리 없이 직접 구현합니다.'
    >
      <Section
        title='로그인 폼'
        description='이메일 형식 확인, 최소 길이 검사 등 기본 유효성 검사를 포함합니다.'
      >
        <Card>
          <CardContent className='pt-6'>
            <form onSubmit={handleLogin} className='space-y-4' noValidate>
              <div className='space-y-2'>
                <Label htmlFor='login-email'>이메일</Label>
                <Input
                  id='login-email'
                  type='email'
                  placeholder='you@example.com'
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  aria-invalid={!!loginErrors.email}
                  className={loginErrors.email ? 'border-destructive' : ''}
                />
                {loginErrors.email && (
                  <p className='text-xs text-destructive'>{loginErrors.email}</p>
                )}
              </div>
              <div className='space-y-2'>
                <Label htmlFor='login-password'>비밀번호</Label>
                <Input
                  id='login-password'
                  type='password'
                  placeholder='8자 이상'
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  aria-invalid={!!loginErrors.password}
                  className={loginErrors.password ? 'border-destructive' : ''}
                />
                {loginErrors.password && (
                  <p className='text-xs text-destructive'>{loginErrors.password}</p>
                )}
              </div>
              <Button type='submit' className='w-full'>
                로그인
              </Button>
            </form>
          </CardContent>
        </Card>
      </Section>

      <Section
        title='회원가입 폼'
        description='비밀번호 일치 여부를 포함한 다중 필드 유효성 검사 예제입니다.'
      >
        <Card>
          <CardContent className='pt-6'>
            <form onSubmit={handleSignup} className='space-y-4' noValidate>
              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <div className='space-y-2'>
                  <Label htmlFor='signup-name'>이름</Label>
                  <Input
                    id='signup-name'
                    placeholder='홍길동'
                    value={signupForm.name}
                    onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                    className={signupErrors.name ? 'border-destructive' : ''}
                  />
                  {signupErrors.name && (
                    <p className='text-xs text-destructive'>{signupErrors.name}</p>
                  )}
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signup-email'>이메일</Label>
                  <Input
                    id='signup-email'
                    type='email'
                    placeholder='you@example.com'
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className={signupErrors.email ? 'border-destructive' : ''}
                  />
                  {signupErrors.email && (
                    <p className='text-xs text-destructive'>{signupErrors.email}</p>
                  )}
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signup-password'>비밀번호</Label>
                  <Input
                    id='signup-password'
                    type='password'
                    placeholder='8자 이상'
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    className={signupErrors.password ? 'border-destructive' : ''}
                  />
                  {signupErrors.password && (
                    <p className='text-xs text-destructive'>{signupErrors.password}</p>
                  )}
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='signup-confirm'>비밀번호 확인</Label>
                  <Input
                    id='signup-confirm'
                    type='password'
                    placeholder='비밀번호 재입력'
                    value={signupForm.confirmPassword}
                    onChange={(e) =>
                      setSignupForm({ ...signupForm, confirmPassword: e.target.value })
                    }
                    className={signupErrors.confirmPassword ? 'border-destructive' : ''}
                  />
                  {signupErrors.confirmPassword && (
                    <p className='text-xs text-destructive'>{signupErrors.confirmPassword}</p>
                  )}
                </div>
              </div>
              <Button type='submit' className='w-full'>
                회원가입
              </Button>
            </form>
          </CardContent>
        </Card>
      </Section>

      <Section
        title='검색 폼'
        description='입력값으로 정적 배열을 필터링하는 실시간 검색 예제입니다.'
      >
        <div className='space-y-3'>
          <div className='space-y-2'>
            <Label htmlFor='search-query'>검색어</Label>
            <Input
              id='search-query'
              type='search'
              placeholder='예: Next.js, TypeScript...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query && (
            <div className='rounded-lg border border-border/60'>
              {searchResults.length > 0 ? (
                <ul>
                  {searchResults.map((item, i) => (
                    <li
                      key={item}
                      className={`px-4 py-2.5 text-sm hover:bg-accent ${
                        i < searchResults.length - 1 ? 'border-b border-border/60' : ''
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className='px-4 py-3 text-sm text-muted-foreground'>
                  &apos;{query}&apos;에 대한 검색 결과가 없습니다.
                </p>
              )}
            </div>
          )}
          {!query && (
            <p className='text-xs text-muted-foreground'>
              검색어를 입력하면 결과가 실시간으로 표시됩니다.
            </p>
          )}
        </div>
      </Section>

      <Section
        title='태그 입력 폼'
        description='Enter 키로 태그를 추가하고 × 버튼으로 제거하는 동적 입력 예제입니다.'
      >
        <div className='space-y-3'>
          <div className='space-y-2'>
            <Label htmlFor='tag-input'>태그 추가</Label>
            <div className='flex gap-2'>
              <Input
                id='tag-input'
                placeholder='태그 입력 후 Enter'
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
              />
              <Button type='button' variant='outline' onClick={addTag}>
                추가
              </Button>
            </div>
          </div>
          {tags.length > 0 ? (
            <div className='flex flex-wrap gap-2'>
              {tags.map((tag) => (
                <Badge key={tag} variant='secondary' className='gap-1 pr-1'>
                  {tag}
                  <button
                    type='button'
                    onClick={() => setTags(tags.filter((t) => t !== tag))}
                    className='ml-0.5 rounded-full hover:bg-muted-foreground/20'
                    aria-label={`${tag} 제거`}
                  >
                    <X className='h-3 w-3' />
                  </button>
                </Badge>
              ))}
            </div>
          ) : (
            <p className='text-xs text-muted-foreground'>태그가 없습니다. 위에서 추가하세요.</p>
          )}
        </div>
      </Section>
    </ExamplePageLayout>
  );
}
