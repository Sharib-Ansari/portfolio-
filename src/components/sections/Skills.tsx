import { type KeyboardEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
import { useTheme } from '../../context/ThemeContext';
import {
  portfolioData,
  type SkillCategoryGroup,
  type SkillCategoryId,
} from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION, SPRING_NAV_PILL } from '../motion/tokens';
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

function getSkillIcon(skillId: string, isLight: boolean) {
  const cls =
    'h-4 w-4 shrink-0 transition-transform duration-200 group-hover/chip:scale-115 group-hover/chip:-rotate-6 motion-reduce:group-hover/chip:scale-100 motion-reduce:group-hover/chip:rotate-0';
  switch (skillId) {
    case 'java':
      return <Braces className={`${cls} ${isLight ? 'text-orange-600' : 'text-orange-400'}`} aria-hidden="true" />;
    case 'javascript':
      return <FileCode2 className={`${cls} ${isLight ? 'text-amber-600' : 'text-yellow-400'}`} aria-hidden="true" />;
    case 'python':
      return <Terminal className={`${cls} ${isLight ? 'text-sky-600' : 'text-sky-400'}`} aria-hidden="true" />;
    case 'php':
      return <Code2 className={`${cls} ${isLight ? 'text-indigo-600' : 'text-indigo-400'}`} aria-hidden="true" />;
    case 'html':
      return <Globe className={`${cls} ${isLight ? 'text-orange-600' : 'text-orange-400'}`} aria-hidden="true" />;
    case 'css':
      return <Palette className={`${cls} ${isLight ? 'text-sky-600' : 'text-sky-400'}`} aria-hidden="true" />;
    case 'bootstrap':
      return <Layout className={`${cls} ${isLight ? 'text-purple-600' : 'text-purple-400'}`} aria-hidden="true" />;
    case 'react':
      return <Layers className={`${cls} ${isLight ? 'text-cyan-600' : 'text-cyan-400'}`} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={`${cls} ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} aria-hidden="true" />;
    case 'expressjs':
      return <Braces className={`${cls} text-text-secondary`} aria-hidden="true" />;
    case 'mongodb':
      return <Database className={`${cls} ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} aria-hidden="true" />;
    case 'mysql':
      return <Database className={`${cls} ${isLight ? 'text-sky-600' : 'text-sky-400'}`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${cls} ${isLight ? 'text-orange-600' : 'text-orange-400'}`} aria-hidden="true" />;
    case 'github':
      return <Github className={`${cls} text-text-primary`} aria-hidden="true" />;
    case 'vscode':
      return <FileCode2 className={`${cls} ${isLight ? 'text-blue-600' : 'text-blue-400'}`} aria-hidden="true" />;
    case 'linux':
      return <Terminal className={`${cls} ${isLight ? 'text-amber-600' : 'text-amber-300'}`} aria-hidden="true" />;
    case 'aws':
      return <Cloud className={`${cls} ${isLight ? 'text-amber-600' : 'text-amber-400'}`} aria-hidden="true" />;
    case 'docker':
      return <Box className={`${cls} ${isLight ? 'text-sky-600' : 'text-sky-400'}`} aria-hidden="true" />;
    case 'dsa':
      return <Braces className={`${cls} text-accent-purple-text`} aria-hidden="true" />;
    case 'oop':
      return <Layers className={`${cls} text-accent-blue-text`} aria-hidden="true" />;
    case 'dbms':
      return <Database className={`${cls} text-accent-cyan-text`} aria-hidden="true" />;
    case 'os':
      return <HardDrive className={`${cls} text-accent-purple-text`} aria-hidden="true" />;
    case 'cn':
      return <Network className={`${cls} text-accent-blue-text`} aria-hidden="true" />;
    case 'devops-fundamentals':
      return <Wrench className={`${cls} text-accent-cyan-text`} aria-hidden="true" />;
    case 'cloud-fundamentals':
      return <Cloud className={`${cls} text-accent-blue-text`} aria-hidden="true" />;
    default:
      return <BookOpen className={`${cls} text-accent-cyan-text`} aria-hidden="true" />;
  }
}

function getAccentClasses(accent: SkillCategoryGroup['accent']) {
  switch (accent) {
    case 'purple':
      return {
        iconBox:
          'border-accent-purple/30 bg-accent-purple/12 text-accent-purple-text group-hover:border-accent-purple/60 group-hover:shadow-[0_0_18px_-6px_var(--glow)]',
        topLine: 'from-accent-purple/85 via-accent-purple/30 to-transparent',
      };
    case 'blue':
      return {
        iconBox:
          'border-accent-blue/30 bg-accent-blue/12 text-accent-blue-text group-hover:border-accent-blue/60 group-hover:shadow-[0_0_18px_-6px_rgba(56,189,248,0.45)]',
        topLine: 'from-accent-blue/85 via-accent-blue/30 to-transparent',
      };
    case 'cyan':
      return {
        iconBox:
          'border-accent-cyan/30 bg-accent-cyan/12 text-accent-cyan-text group-hover:border-accent-cyan/60 group-hover:shadow-[0_0_18px_-6px_var(--glow-cyan)]',
        topLine: 'from-accent-cyan/85 via-accent-cyan/30 to-transparent',
      };
  }
}

function SkillCategoryCard({
  category,
  hoverEnabled,
  shouldReduceMotion,
  isLight,
}: {
  category: SkillCategoryGroup;
  hoverEnabled: boolean;
  shouldReduceMotion: boolean;
  isLight: boolean;
}) {
  const spotlight = useSpotlight<HTMLElement>();
  const accent = getAccentClasses(category.accent);

  return (
    <motion.article
      ref={spotlight.ref}
      onPointerMove={spotlight.onPointerMove}
      data-cursor="card"
      whileHover={hoverEnabled ? { y: -4 } : undefined}
      transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
      className="surface-card-interactive group group/spotlight relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <SpotlightOverlay variant={category.accent} size={340} alpha={0.14} />

      {/* Animated top category highlight line */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0.75 } : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.8 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: shouldReduceMotion ? 0.16 : 0.65, ease: EASE_OUT_EXPO }}
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r transition-opacity duration-300 group-hover:opacity-100 ${accent.topLine}`}
      />

      <div className="relative z-10 mb-5 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-250 group-hover:scale-108 group-hover:rotate-3 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 ${accent.iconBox}`}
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

      <ul className="relative z-10 mt-auto flex flex-wrap gap-2.5">
        {category.items.map((skill, idx) => (
          <motion.li
            key={skill.id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: shouldReduceMotion ? 0.14 : 0.36,
              delay: shouldReduceMotion ? 0 : idx * 0.04,
              ease: EASE_OUT_EXPO,
            }}
          >
            <div className="group/chip flex items-center gap-2 rounded-xl border border-border-subtle bg-[var(--chip-bg)] px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/45 hover:bg-[var(--chip-hover-bg)] hover:shadow-[0_8px_20px_-12px_var(--glow-cyan)] motion-reduce:hover:translate-y-0">
              {getSkillIcon(skill.id, isLight)}
              <span className="text-sm font-medium text-text-primary">
                {skill.name}
              </span>
              {skill.learningStatus && (
                <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/35 bg-accent-cyan/12 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-cyan-text">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  {skill.learningStatus}
                </span>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}

type TabOption = 'all' | SkillCategoryId;

export function Skills() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;
  const isLight = theme === 'light';

  const [selectedCategory, setSelectedCategory] = useState<TabOption>('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabOptions: Array<{ id: TabOption; label: string }> = [
    { id: 'all', label: 'All Categories' },
    ...portfolioData.skills.categories.map((cat) => ({
      id: cat.id as TabOption,
      label: cat.title,
    })),
  ];

  const handleSelectCategory = (nextCategory: TabOption) => {
    if (nextCategory === selectedCategory) {
      return;
    }
    setHasFiltered(true);
    setSelectedCategory(nextCategory);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = tabOptions.length;
    let nextIndex = -1;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (index + 1) % count;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (index - 1 + count) % count;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const targetTab = tabOptions[nextIndex];
    if (targetTab) {
      handleSelectCategory(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skills.categories
      : portfolioData.skills.categories.filter((c) => c.id === selectedCategory);

  const gridClassName = `grid gap-5 ${
    selectedCategory === 'all'
      ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
      : 'mx-auto max-w-3xl grid-cols-1'
  }`;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-spacing relative border-y border-border-soft bg-bg-secondary/50"
    >
      <div className="container-portfolio">
        <SectionHeading
          id="skills-heading"
          eyebrow={portfolioData.skills.eyebrow}
          title="Technical"
          highlight="Skills"
          subtitle={portfolioData.skills.subtitle}
        />

        {/* Category Filter Tabs with Roving Tabindex & Arrow Key Support */}
        <Reveal variant="scale" delay={0.05} className="mb-10">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {tabOptions.map((tab, index) => {
              const active = selectedCategory === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`skills-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="skills-tabpanel"
                  whileHover={hoverEnabled && !active ? { y: -1 } : undefined}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  onClick={() => handleSelectCategory(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`relative min-h-10 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 sm:min-h-9 sm:py-1.5 sm:text-sm ${
                    active
                      ? 'border-accent-cyan/55 text-text-primary'
                      : 'border-border-subtle bg-bg-card/80 text-text-secondary hover:border-accent-purple/35 hover:text-text-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={shouldReduceMotion ? { duration: 0 } : SPRING_NAV_PILL}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent-purple/24 via-accent-blue/18 to-accent-cyan/24 shadow-[0_0_20px_-8px_var(--glow-cyan)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* Categorized Skills Grid Tabpanel */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${selectedCategory}`}
        >
          {!hasFiltered ? (
            <StaggerGroup staggerDelay={0.08} className={gridClassName}>
              {visibleCategories.map((category) => {
                const isCoreCsFullSpan =
                  selectedCategory === 'all' && category.id === 'core-cs';

                return (
                  <StaggerItem
                    key={category.id}
                    variant="blur"
                    className={isCoreCsFullSpan ? 'md:col-span-2 xl:col-span-2' : ''}
                  >
                    <SkillCategoryCard
                      category={category}
                      hoverEnabled={hoverEnabled}
                      shouldReduceMotion={shouldReduceMotion}
                      isLight={isLight}
                    />
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98, y: -8 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.12 : MOTION_DURATION.button,
                  ease: EASE_OUT_EXPO,
                }}
                className={gridClassName}
              >
                {visibleCategories.map((category) => {
                  const isCoreCsFullSpan =
                    selectedCategory === 'all' && category.id === 'core-cs';

                  return (
                    <div
                      key={category.id}
                      className={isCoreCsFullSpan ? 'md:col-span-2 xl:col-span-2' : ''}
                    >
                      <SkillCategoryCard
                        category={category}
                        hoverEnabled={hoverEnabled}
                        shouldReduceMotion={shouldReduceMotion}
                        isLight={isLight}
                      />
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
