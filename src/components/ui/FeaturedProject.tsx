import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Github, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { EASE_OUT_EXPO, Reveal } from '../motion/Reveal';
import { ProjectTechnologyBadge } from './ProjectTechnologyBadge';

export interface FeaturedProjectProps {
  project: ProjectItem;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const hostname = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <Reveal className="mb-10">
      <motion.article
        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
        className="group relative rounded-[2rem] bg-gradient-to-br from-accent-purple/55 via-white/15 to-accent-cyan/55 p-[1.5px] shadow-[0_30px_80px_-28px_rgba(139,92,246,0.35)]"
      >
        <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-bg-card p-6 sm:p-8 lg:p-10">
          {/* Subtle ambient internal top-right corner lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-35 transition-opacity duration-500 group-hover:opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.35) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Screenshot Frame */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-bg-primary shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-bg-secondary/95 px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent-cyan/60" />
                  </div>
                  <span className="truncate font-mono text-[11px] text-text-secondary">
                    {hostname}
                  </span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                </div>

                {/* Live Project Screenshot */}
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/40 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Project Narrative & Verified Highlights */}
            <div className="flex min-w-0 flex-col lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-purple/40 bg-accent-purple/15 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-accent-purple">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Featured Project
                </span>
                <span className="text-xs font-semibold tracking-wider uppercase text-accent-cyan">
                  {project.category}
                </span>
              </div>

              <h3 className="font-display mb-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {project.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.description}
              </p>

              {project.implementationNote && (
                <p className="mb-5 rounded-xl border border-white/8 bg-bg-secondary/70 px-4 py-3 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {project.implementationNote}
                </p>
              )}

              {/* Verified Key Features */}
              <div className="mb-6">
                <p className="mb-2.5 text-xs font-semibold tracking-wider uppercase text-text-muted">
                  Implemented Workflows &amp; Architecture
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-snug text-text-secondary sm:text-[0.8125rem]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-cyan"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Badges */}
              <div className="mb-7 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <ProjectTechnologyBadge key={tech} label={tech} accent="featured" />
                ))}
              </div>

              {/* Verified Action Links */}
              <div className="mt-auto flex flex-wrap items-center gap-3.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group/btn px-6 py-2.5 text-sm"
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
                    className="btn-secondary group/btn px-5 py-2.5 text-sm"
                  >
                    <Github className="h-4 w-4 text-text-primary" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-text-secondary transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
