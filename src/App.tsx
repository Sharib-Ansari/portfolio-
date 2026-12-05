import { type FormEvent, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Code2,
  Cpu,
  ExternalLink,
  FileCode2,
  Github,
  GraduationCap,
  Layers,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  PenTool,
  Phone,
  Send,
  Server,
  Terminal,
  Users,
} from 'lucide-react';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Reveal } from './components/motion/Reveal';
import { Hero } from './components/sections/Hero';
import { SectionHeading } from './components/ui/SectionHeading';
import {
  portfolioData,
  type FocusHighlight,
  type SkillItem,
} from './data/portfolio';

function renderFocusIcon(icon: FocusHighlight['icon']) {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-5 w-5 text-accent-purple" aria-hidden="true" />;
    case 'server':
      return <Server className="h-5 w-5 text-accent-blue" aria-hidden="true" />;
    case 'users':
      return <Users className="h-5 w-5 text-accent-cyan" aria-hidden="true" />;
  }
}

function renderSkillIcon(iconKey: SkillItem['iconKey'], color: string) {
  const props = {
    className: 'h-8 w-8 transition-transform duration-300 group-hover:scale-110',
    style: { color },
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'python':
      return <Terminal {...props} />;
    case 'javascript':
      return <FileCode2 {...props} />;
    case 'java':
      return <Cpu {...props} />;
    case 'cpp':
      return <Code2 {...props} />;
    case 'django':
      return <Layers {...props} />;
    case 'html':
      return <Layout {...props} />;
    case 'css':
      return <Palette {...props} />;
    case 'design':
      return <PenTool {...props} />;
  }
}

function PortfolioShell() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const verifiedSocials = portfolioData.socials.filter((item) => Boolean(item.url));

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${senderMessage.trim()}`,
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative min-h-screen text-text-primary">
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main id="main-content">
        <Hero />

        <div aria-hidden="true" className="divider-gradient mx-auto max-w-6xl" />

        {/* Baseline About Section (Reserved for Phase 3 redesign) */}
        <section id="about" aria-labelledby="about-heading" className="section-spacing">
          <div className="container-portfolio">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <SectionHeading
                  id="about-heading"
                  title="About"
                  highlight="Me"
                  align="left"
                  className="mb-8 md:mb-8"
                />
                <Reveal delay={0.08} className="space-y-5">
                  {portfolioData.about.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-relaxed text-text-secondary md:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                </Reveal>
                <Reveal delay={0.14} className="mt-8">
                  <div className="surface-card inline-block border-l-4 border-l-accent-purple px-6 py-5">
                    <p className="font-display text-4xl font-bold text-text-primary">
                      {portfolioData.about.stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium tracking-wider uppercase text-text-secondary">
                      {portfolioData.about.stat.label}
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.12}>
                <div className="surface-card p-8 md:p-10">
                  <h3 className="font-display mb-6 text-2xl font-semibold text-text-primary">
                    {portfolioData.about.focusCardTitle}
                  </h3>
                  <ul className="space-y-6">
                    {portfolioData.about.focusHighlights.map((item) => (
                      <li key={item.id} className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-bg-secondary">
                          {renderFocusIcon(item.icon)}
                        </div>
                        <div>
                          <h4 className="text-lg font-medium text-text-primary">
                            {item.title}
                          </h4>
                          <p className="text-sm text-text-secondary md:text-base">
                            {item.subtitle}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Baseline Skills Section (Reserved for Phase 3 redesign) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="section-spacing bg-bg-secondary/50 border-y border-border-soft"
        >
          <div className="container-portfolio">
            <SectionHeading id="skills-heading" title="Technical" highlight="Skills" />

            <Reveal>
              <div className="grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-4">
                {portfolioData.skills.items.map((skill) => (
                  <div
                    key={skill.id}
                    className="surface-card-interactive group flex flex-col items-center justify-center p-6 text-center hover:-translate-y-1.5"
                  >
                    <div className="mb-4">
                      {renderSkillIcon(skill.iconKey, skill.accentColor)}
                    </div>
                    <h3 className="font-display text-lg font-medium text-text-primary">
                      {skill.name}
                    </h3>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Baseline Projects Section with Updated Projects (Reserved for Phase 3 showcase redesign) */}
        <section id="projects" aria-labelledby="projects-heading" className="section-spacing">
          <div className="container-portfolio">
            <SectionHeading id="projects-heading" title="Featured" highlight="Projects" />

            <div className="space-y-8">
              {portfolioData.projects.items.map((project) => (
                <Reveal key={project.id}>
                  <article className="surface-card-interactive group overflow-hidden lg:grid lg:grid-cols-2">
                    <div className="relative min-h-[260px] overflow-hidden bg-bg-secondary">
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col justify-center p-8 md:p-10">
                      <span className="mb-2 text-xs font-semibold tracking-widest uppercase text-accent-blue">
                        {project.category}
                      </span>
                      <h3 className="font-display mb-4 text-2xl font-bold text-text-primary md:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mb-6 leading-relaxed text-text-secondary">
                        {project.description}
                      </p>

                      <div className="mb-7 flex flex-wrap gap-2.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border-subtle bg-bg-secondary/90 px-3.5 py-1 text-xs font-medium text-text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-accent-purple"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            <span>View Source</span>
                          </a>
                        )}
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-accent-blue"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Baseline Contact Section (Reserved for Phase 3 redesign) */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="section-spacing border-t border-border-soft bg-bg-secondary/65"
        >
          <div className="container-portfolio">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  id="contact-heading"
                  title="Get In"
                  highlight="Touch"
                  align="left"
                  className="mb-6 md:mb-6"
                />
                <Reveal delay={0.08}>
                  <p className="mb-10 text-base leading-relaxed text-text-secondary md:text-lg">
                    {portfolioData.contact.description}
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="surface-glass flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-accent-purple">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs tracking-wider uppercase text-text-secondary">
                          Email
                        </p>
                        <a
                          href={`mailto:${portfolioData.contact.email}`}
                          className="text-base font-medium text-text-primary transition-colors hover:text-accent-purple md:text-lg"
                        >
                          {portfolioData.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="surface-glass flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-accent-blue">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs tracking-wider uppercase text-text-secondary">
                          Phone
                        </p>
                        <a
                          href={portfolioData.contact.phoneHref}
                          className="text-base font-medium text-text-primary transition-colors hover:text-accent-blue md:text-lg"
                        >
                          {portfolioData.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="surface-glass flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-accent-cyan">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs tracking-wider uppercase text-text-secondary">
                          Location
                        </p>
                        <p className="text-base font-medium text-text-primary md:text-lg">
                          {portfolioData.contact.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.12}>
                <form
                  onSubmit={handleContactSubmit}
                  className="surface-card flex flex-col gap-5 p-8"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-text-primary transition-colors focus:border-accent-purple focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-text-primary transition-colors focus:border-accent-purple focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-text-secondary"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      className="w-full resize-none rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-text-primary transition-colors focus:border-accent-purple focus:outline-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary mt-1 w-full justify-center">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Baseline Footer (Reserved for Phase 3 redesign) */}
      <footer className="border-t border-border-soft py-8 text-center">
        <div className="container-portfolio">
          {verifiedSocials.length > 0 && (
            <div className="mb-4 flex justify-center gap-4">
              {verifiedSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="surface-glass flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:text-text-primary"
                >
                  {social.id === 'github' ? (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          )}
          <p className="text-sm text-text-secondary">
            &copy; {new Date().getFullYear()} {portfolioData.brand.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}
