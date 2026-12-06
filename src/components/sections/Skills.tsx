import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  Box,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  portfolioData,
  type SkillCategoryGroup,
  type SkillCategoryId,
} from '../../data/portfolio';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function getCategoryIcon(id: SkillCategoryId) {
  switch (id) {
    case 'languages':
      return <Code2 className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'frontend':
      return <Layout className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'backend':
      return <Server className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'databases':
      return <Database className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'tools':
      return <Wrench className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'core-cs':
      return <Cpu className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'additional':
      return <Cloud className="h-4.5 w-4.5" aria-hidden="true" />;
  }
}

function getSkillIcon(skillId: string) {
  const cls = 'h-4 w-4 shrink-0 transition-transform duration-200 group-hover/chip:scale-110';
  switch (skillId) {
    case 'java':
      return <Braces className={`${cls} text-orange-400`} aria-hidden="true" />;
    case 'javascript':
      return <FileCode2 className={`${cls} text-yellow-400`} aria-hidden="true" />;
    case 'python':
      return <Terminal className={`${cls} text-sky-400`} aria-hidden="true" />;
    case 'php':
      return <Code2 className={`${cls} text-indigo-400`} aria-hidden="true" />;
    case 'html':
      return <Globe className={`${cls} text-orange-400`} aria-hidden="true" />;
    case 'css':
      return <Palette className={`${cls} text-sky-400`} aria-hidden="true" />;
    case 'bootstrap':
      return <Layout className={`${cls} text-purple-400`} aria-hidden="true" />;
    case 'react':
      return <Layers className={`${cls} text-cyan-400`} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={`${cls} text-emerald-400`} aria-hidden="true" />;
    case 'expressjs':
      return <Braces className={`${cls} text-zinc-300`} aria-hidden="true" />;
    case 'mongodb':
      return <Database className={`${cls} text-emerald-400`} aria-hidden="true" />;
    case 'mysql':
      return <Database className={`${cls} text-sky-400`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${cls} text-orange-400`} aria-hidden="true" />;
    case 'github':
      return <Github className={`${cls} text-zinc-200`} aria-hidden="true" />;
    case 'vscode':
      return <FileCode2 className={`${cls} text-blue-400`} aria-hidden="true" />;
    case 'linux':
      return <Terminal className={`${cls} text-amber-300`} aria-hidden="true" />;
    case 'aws':
      return <Cloud className={`${cls} text-amber-400`} aria-hidden="true" />;
    case 'docker':
      return <Box className={`${cls} text-sky-400`} aria-hidden="true" />;
    case 'dsa':
      return <Braces className={`${cls} text-accent-purple`} aria-hidden="true" />;
    case 'oop':
      return <Layers className={`${cls} text-accent-blue`} aria-hidden="true" />;
    case 'dbms':
      return <Database className={`${cls} text-accent-cyan`} aria-hidden="true" />;
    case 'os':
      return <HardDrive className={`${cls} text-accent-purple`} aria-hidden="true" />;
    case 'cn':
      return <Network className={`${cls} text-accent-blue`} aria-hidden="true" />;
    case 'devops-fundamentals':
      return <Wrench className={`${cls} text-accent-cyan`} aria-hidden="true" />;
    case 'cloud-fundamentals':
      return <Cloud className={`${cls} text-accent-blue`} aria-hidden="true" />;
    default:
      return <BookOpen className={`${cls} text-accent-cyan`} aria-hidden="true" />;
  }
}

function getAccentClasses(accent: SkillCategoryGroup['accent']) {
  switch (accent) {
    case 'purple':
      return {
        iconBox: 'border-accent-purple/30 bg-accent-purple/12 text-accent-purple',
        topLine: 'from-accent-purple/70 via-accent-purple/20 to-transparent',
      };
    case 'blue':
      return {
        iconBox: 'border-accent-blue/30 bg-accent-blue/12 text-accent-blue',
        topLine: 'from-accent-blue/70 via-accent-blue/20 to-transparent',
      };
    case 'cyan':
      return {
        iconBox: 'border-accent-cyan/30 bg-accent-cyan/12 text-accent-cyan',
        topLine: 'from-accent-cyan/70 via-accent-cyan/20 to-transparent',
      };
  }
}

export function Skills() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skills.categories
      : portfolioData.skills.categories.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-spacing relative border-y border-border-soft bg-bg-secondary/45"
    >
      <div className="container-portfolio">
        <SectionHeading
          id="skills-heading"
          eyebrow={portfolioData.skills.eyebrow}
          title="Technical"
          highlight="Skills"
          subtitle={portfolioData.skills.subtitle}
        />

        {/* Category Filter Tabs */}
        <Reveal delay={0.05} className="mb-10">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                selectedCategory === 'all'
                  ? 'border-accent-cyan/50 bg-gradient-to-r from-accent-purple/25 via-accent-blue/20 to-accent-cyan/25 text-text-primary shadow-[0_0_20px_-8px_rgba(34,211,238,0.45)]'
                  : 'border-white/10 bg-bg-card/65 text-text-secondary hover:border-white/20 hover:text-text-primary'
              }`}
            >
              All Categories
            </button>
            {portfolioData.skills.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'border-accent-cyan/50 bg-gradient-to-r from-accent-purple/25 via-accent-blue/20 to-accent-cyan/25 text-text-primary shadow-[0_0_20px_-8px_rgba(34,211,238,0.45)]'
                      : 'border-white/10 bg-bg-card/65 text-text-secondary hover:border-white/20 hover:text-text-primary'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Categorized Skills Grid */}
        <StaggerGroup
          key={selectedCategory}
          className={`grid gap-5 ${
            selectedCategory === 'all'
              ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
              : 'mx-auto max-w-3xl grid-cols-1'
          }`}
        >
          {visibleCategories.map((category) => {
            const accent = getAccentClasses(category.accent);
            const isCoreCsFullSpan =
              selectedCategory === 'all' && category.id === 'core-cs';

            return (
              <StaggerItem
                key={category.id}
                className={isCoreCsFullSpan ? 'md:col-span-2 xl:col-span-2' : ''}
              >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="surface-card-interactive relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
                >
                  {/* Subtle top category highlight line */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent.topLine}`}
                  />

                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                      >
                        {getCategoryIcon(category.id)}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-text-primary">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-auto flex flex-wrap gap-2.5">
                    {category.items.map((skill) => (
                      <li key={skill.id}>
                        <div className="group/chip flex items-center gap-2 rounded-xl border border-white/10 bg-bg-secondary/90 px-3.5 py-2 transition-colors duration-200 hover:border-white/22 hover:bg-bg-elevated">
                          {getSkillIcon(skill.id)}
                          <span className="text-sm font-medium text-text-primary">
                            {skill.name}
                          </span>
                          {skill.learningStatus && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-cyan">
                              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                              {skill.learningStatus}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
