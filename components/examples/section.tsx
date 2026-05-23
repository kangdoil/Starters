import { Separator } from '@/components/ui/separator';

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Section({ title, description, children }: SectionProps) {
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
