import { Reveal } from '../motion/Reveal';

export interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <Reveal
      className={`mb-12 md:mb-16 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-accent-cyan ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl"
      >
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan ${
          isCentered ? 'mx-auto' : ''
        }`}
      />

      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
