import { ExamplePageLayout } from '@/components/examples/example-page-layout';
import { Section } from '@/components/examples/section';

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className='overflow-x-auto rounded-lg bg-muted p-4 text-sm'>
      <code>{code}</code>
    </pre>
  );
}

export default function OptimizationPage() {
  return (
    <ExamplePageLayout
      badgeText='Config'
      title='설정 및 최적화'
      description='메타데이터 SEO 설정, 이미지 최적화, 코드 분할, PWA 구현 등 프로덕션 환경을 위한 설정 예제입니다.'
    >
      <Section
        title='메타데이터 설정'
        description='generateMetadata를 사용하면 페이지별로 동적 메타데이터를 생성할 수 있습니다.'
      >
        <p className='mb-3 text-sm text-muted-foreground'>
          정적 메타데이터는 <code className='rounded bg-muted px-1 py-0.5 text-xs'>export const metadata</code>로,
          동적 메타데이터는 <code className='rounded bg-muted px-1 py-0.5 text-xs'>generateMetadata</code> 함수로 정의합니다.
        </p>
        <CodeBlock
          code={`// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';

// 정적 메타데이터
export const metadata: Metadata = {
  title: '블로그',
  description: '블로그 설명',
  openGraph: {
    title: '블로그',
    description: '블로그 설명',
    images: ['/og-image.png'],
  },
};

// 동적 메타데이터
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await fetchPost(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      images: [post.thumbnail],
    },
  };
}`}
        />
      </Section>

      <Section
        title='이미지 최적화'
        description='next/image를 사용하면 자동으로 WebP 변환, 지연 로딩, 크기 최적화가 적용됩니다.'
      >
        <p className='mb-3 text-sm text-muted-foreground'>
          width와 height를 명시하거나 fill 속성을 사용해야 레이아웃 시프트를 방지할 수 있습니다.
          중요한 이미지에는 <code className='rounded bg-muted px-1 py-0.5 text-xs'>priority</code> 속성을 추가하세요.
        </p>
        <CodeBlock
          code={`import Image from 'next/image';

// 기본 사용법
<Image
  src='/profile.jpg'
  alt='프로필 이미지'
  width={400}
  height={400}
  className='rounded-full'
/>

// LCP 이미지에 priority 적용
<Image
  src='/hero-banner.jpg'
  alt='히어로 배너'
  width={1200}
  height={600}
  priority  // 첫 화면 핵심 이미지에만 사용
/>

// 부모 컨테이너를 채우는 이미지
<div className='relative h-64 w-full'>
  <Image
    src='/background.jpg'
    alt='배경'
    fill
    className='object-cover'
    sizes='100vw'
  />
</div>`}
        />
      </Section>

      <Section
        title='코드 분할 (dynamic import)'
        description='무거운 컴포넌트는 동적으로 불러와 초기 번들 크기를 줄입니다.'
      >
        <p className='mb-3 text-sm text-muted-foreground'>
          차트 라이브러리, 에디터 등 용량이 큰 컴포넌트에 특히 효과적입니다.
          SSR을 비활성화하려면 <code className='rounded bg-muted px-1 py-0.5 text-xs'>{'ssr: false'}</code> 옵션을 사용합니다.
        </p>
        <CodeBlock
          code={`import dynamic from 'next/dynamic';

// 기본 동적 임포트
const HeavyChart = dynamic(() => import('@/components/HeavyChart'));

// 로딩 컴포넌트 지정
const RichEditor = dynamic(
  () => import('@/components/RichEditor'),
  {
    loading: () => (
      <div className='flex h-40 items-center justify-center'>
        <p className='text-muted-foreground'>에디터 불러오는 중...</p>
      </div>
    ),
  }
);

// 브라우저 전용 컴포넌트 (SSR 비활성화)
const MapComponent = dynamic(
  () => import('@/components/Map'),
  { ssr: false }
);`}
        />
      </Section>

      <Section
        title='PWA 설정'
        description='웹 앱 매니페스트를 설정하면 홈 화면 추가, 오프라인 지원 등 PWA 기능을 활성화할 수 있습니다.'
      >
        <p className='mb-3 text-sm text-muted-foreground'>
          Next.js 16에서는 <code className='rounded bg-muted px-1 py-0.5 text-xs'>app/manifest.ts</code> 파일로 매니페스트를 코드로 관리합니다.
        </p>
        <CodeBlock
          code={`// app/manifest.ts
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'My App',
    short_name: 'App',
    description: '앱 설명',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}`}
        />
        <p className='mt-3 text-sm text-muted-foreground'>
          서비스 워커는 <code className='rounded bg-muted px-1 py-0.5 text-xs'>next-pwa</code> 패키지를 사용하거나
          <code className='rounded bg-muted px-1 py-0.5 text-xs'>public/sw.js</code>를 직접 작성하여 구성합니다.
        </p>
      </Section>
    </ExamplePageLayout>
  );
}
