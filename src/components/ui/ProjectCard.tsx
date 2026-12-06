import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { EASE_OUT_EXPO } from '../motion/Reveal';
import { ProjectTechnologyBadge } from './ProjectTechnologyBadge';

export interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const hostname = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      className="group relative flex h-full flex-col rounded-[1.75rem] bg-gradient-to-br from-white/12 via-white/[0.06] to-white/10 p-[1px] transition-all duration-300 hover:from-accent-purple/45 hover:via-accent-blue/30 hover:to-accent-cyan/45 hover:shadow-[0_24px_60px_-24px_rgba(56,189,248,0.28)]"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] bg-bg-card">
        {/* Browser Frame + Authentic Screenshot */}
        <div className="border-b border-white/10 bg-bg-primary">
          <div className="flex items-center justify-between gap-2 border-b border-white/8 bg-bg-secondary/90 px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-accent-blue/60" />
            </div>
            <span className="truncate font-mono text-[11px] text-text-secondary">
              {hostname}
            </span>
            <span className="font-mono text-[10px] text-text-muted">
              0{index + 2}
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-card/50 via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-accent-blue">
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
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-purple"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Technology Stack */}
          <div className="mb-7 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <ProjectTechnologyBadge key={tech} label={tech} />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group/btn px-5 py-2.5 text-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group/btn px-4 py-2.5 text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
