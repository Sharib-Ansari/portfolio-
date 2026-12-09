import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { MagneticButton } from '../motion/MagneticButton';
import { ImageReveal } from '../motion/Reveal';
import { TiltCard } from '../motion/TiltCard';
import { ProjectTechnologyBadge } from './ProjectTechnologyBadge';

export interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hostname = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <TiltCard
      maxTiltX={3.8}
      maxTiltY={4.5}
      imageParallax={5}
      hoverLift={-5}
      spotlightVariant={index % 2 === 0 ? 'purple' : 'cyan'}
      spotlightSize={380}
      spotlightAlpha={0.14}
      wrapperClassName="flex h-full w-full"
      className="flex h-full w-full flex-col rounded-[1.75rem] bg-gradient-to-br from-border-strong via-border-soft to-border-subtle p-[1px] shadow-[var(--shadow)] transition-shadow duration-300 hover:from-accent-purple/50 hover:via-accent-blue/35 hover:to-accent-cyan/50 hover:shadow-[0_24px_60px_-24px_var(--glow-cyan)]"
      innerClassName="flex h-full flex-col rounded-[calc(1.75rem-1px)] bg-bg-card"
      contentClassName="relative z-10 flex h-full flex-col"
    >
      {/* Browser Frame + Authentic Screenshot with Curtain Reveal */}
      <div className="border-b border-border-subtle bg-bg-secondary/60">
        <div className="flex items-center justify-between gap-2 border-b border-border-soft bg-bg-secondary/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-text-muted/35" />
            <span className="h-2 w-2 rounded-full bg-text-muted/25" />
            <span className="h-2 w-2 rounded-full bg-accent-blue/70 transition-transform duration-300 group-hover:scale-115" />
          </div>
          <span className="truncate font-mono text-[11px] text-text-secondary">
            {hostname}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            0{index + 2}
          </span>
        </div>

        <ImageReveal delay={0.08 + index * 0.08}>
          <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
            <div
              className="h-full w-full transition-transform duration-150 ease-out"
              style={{
                transform:
                  'translate3d(var(--tilt-img-x, 0px), var(--tilt-img-y, 0px), 0)',
              }}
            >
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-card/35 via-transparent to-transparent"
            />
          </div>
        </ImageReveal>
      </div>

      {/* Content Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-accent-blue-text">
          {project.category}
        </span>

        <h3 className="font-display mb-3 text-2xl font-bold tracking-tight text-text-primary">
          {project.title}
        </h3>

        <p className="mb-5 text-sm leading-relaxed text-text-secondary sm:text-[0.9375rem]">
          {project.description}
        </p>

        {/* Verified Highlights */}
        <ul className="mb-6 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-xs leading-snug text-text-secondary sm:text-[0.8125rem]"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-purple-text"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Technology Stack */}
        <div className="mb-7 flex flex-wrap gap-2">
          {project.techStack.map((tech, idx) => (
            <ProjectTechnologyBadge key={tech} label={tech} index={idx} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border-soft pt-5">
          <MagneticButton strength={0.18} maxOffset={6}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Demo — ${project.title} (opens in a new tab)`}
              className="btn-primary group/btn px-5 py-2.5 text-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticButton>

          {project.githubUrl && (
            <MagneticButton strength={0.18} maxOffset={6}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub — ${project.title} repository (opens in a new tab)`}
                className="btn-secondary group/btn px-4 py-2.5 text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-text-secondary transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticButton>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
