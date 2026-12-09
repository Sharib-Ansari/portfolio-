import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { MagneticButton } from '../motion/MagneticButton';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';
import { SectionHeading } from '../ui/SectionHeading';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const emailCardSpotlight = useSpotlight<HTMLDivElement>();
  const phoneCardSpotlight = useSpotlight<HTMLAnchorElement>();
  const locationCardSpotlight = useSpotlight<HTMLDivElement>();
  const githubCardSpotlight = useSpotlight<HTMLAnchorElement>();
  const linkedinCardSpotlight = useSpotlight<HTMLAnchorElement>();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const triggerCopiedFeedback = () => {
    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      copyTimerRef.current = null;
    }, 2200);
  };

  const handleCopyEmail = async () => {
    const emailAddress = portfolioData.contact.email;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
        triggerCopiedFeedback();
        return;
      }
    } catch {
      // Fall through to legacy textarea copy attempt.
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = emailAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        triggerCopiedFeedback();
      }
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto anchor remains clickable.
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing relative overflow-x-clip border-t border-border-soft bg-bg-secondary/65"
    >
      <div className="container-portfolio">
        <SectionHeading
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Let's"
          highlight="Connect"
          subtitle={portfolioData.contact.description}
        />

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN — SEQUENTIALLY SLIDING CONTACT CARDS & SOCIALS */}
          <StaggerGroup staggerDelay={0.08} className="min-w-0 space-y-4 lg:col-span-5">
            {/* Email Card with Copy Action */}
            <StaggerItem variant="left">
              <motion.div
                ref={emailCardSpotlight.ref}
                onPointerMove={emailCardSpotlight.onPointerMove}
                data-cursor="card"
                whileHover={hoverEnabled ? { y: -3 } : undefined}
                transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
                className="surface-card-interactive group group/spotlight relative overflow-hidden p-5"
              >
                <SpotlightOverlay variant="purple" size={300} alpha={0.13} />

                <div className="relative z-10 flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/12 text-accent-purple-text transition-all duration-200 group-hover:scale-108 group-hover:border-accent-purple/55 group-hover:shadow-[0_0_18px_-6px_var(--glow)] motion-reduce:group-hover:scale-100">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                        Email
                      </p>
                      <motion.button
                        type="button"
                        onClick={handleCopyEmail}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                        aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                        className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:min-h-8 sm:py-1 ${
                          copiedEmail
                            ? 'border-accent-cyan/55 bg-accent-cyan/15 text-accent-cyan-text shadow-[0_0_14px_-4px_var(--glow-cyan)]'
                            : 'border-border-subtle bg-[var(--chip-bg)] text-text-secondary hover:border-accent-cyan/45 hover:text-text-primary'
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copiedEmail ? (
                            <motion.span
                              key="copied"
                              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                              transition={{ duration: MOTION_DURATION.fast }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check className="h-3.5 w-3.5 text-accent-cyan-text" aria-hidden="true" />
                              <span>Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                              transition={{ duration: MOTION_DURATION.fast }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                    <a
                      href={`mailto:${portfolioData.contact.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-text-primary transition-colors duration-200 hover:text-accent-purple-text sm:text-[0.9375rem]"
                    >
                      {portfolioData.contact.email}
                    </a>
                  </div>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copiedEmail ? 'Email address copied to clipboard.' : ''}
                </span>
              </motion.div>
            </StaggerItem>

            {/* Phone Card */}
            <StaggerItem variant="left">
              <motion.a
                ref={phoneCardSpotlight.ref}
                onPointerMove={phoneCardSpotlight.onPointerMove}
                href={portfolioData.contact.phoneHref}
                whileHover={hoverEnabled ? { y: -3 } : undefined}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
                className="surface-card-interactive group group/spotlight relative flex items-center gap-3.5 overflow-hidden p-5"
              >
                <SpotlightOverlay variant="blue" size={280} alpha={0.13} />
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/12 text-accent-blue-text transition-all duration-200 group-hover:scale-108 group-hover:rotate-6 group-hover:border-accent-blue/55 group-hover:shadow-[0_0_18px_-6px_rgba(56,189,248,0.45)] motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                    Phone
                  </p>
                  <p className="truncate text-sm font-semibold text-text-primary transition-colors duration-200 group-hover:text-accent-blue-text sm:text-base">
                    {portfolioData.contact.phoneDisplay}
                  </p>
                </div>
              </motion.a>
            </StaggerItem>

            {/* Location Card */}
            <StaggerItem variant="left">
              <motion.div
                ref={locationCardSpotlight.ref}
                onPointerMove={locationCardSpotlight.onPointerMove}
                data-cursor="card"
                whileHover={hoverEnabled ? { y: -3 } : undefined}
                transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
                className="surface-card-interactive group group/spotlight relative flex items-center gap-3.5 overflow-hidden p-5"
              >
                <SpotlightOverlay variant="cyan" size={280} alpha={0.12} />
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/12 text-accent-cyan-text transition-all duration-200 group-hover:scale-108 group-hover:border-accent-cyan/55 group-hover:shadow-[0_0_18px_-6px_var(--glow-cyan)] motion-reduce:group-hover:scale-100">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-text-primary sm:text-base">
                    {portfolioData.contact.location}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>

            {/* Verified Social Profile Cards */}
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-1">
              {portfolioData.socials.map((social) => {
                const isGitHub = social.id === 'github';
                const spotlight = isGitHub ? githubCardSpotlight : linkedinCardSpotlight;

                return (
                  <StaggerItem key={social.id} variant="left">
                    <motion.a
                      ref={spotlight.ref}
                      onPointerMove={spotlight.onPointerMove}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label}: ${social.handle} (opens in a new tab)`}
                      whileHover={hoverEnabled ? { x: 4 } : undefined}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                      transition={{ duration: MOTION_DURATION.hover, ease: EASE_OUT_EXPO }}
                      className="surface-card-interactive group group/spotlight relative flex items-center justify-between gap-3 overflow-hidden p-4"
                    >
                      <SpotlightOverlay
                        variant={isGitHub ? 'purple' : 'blue'}
                        size={260}
                        alpha={0.12}
                      />
                      <div className="relative z-10 flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-[var(--chip-bg)] text-text-primary transition-all duration-200 group-hover:scale-108 group-hover:border-accent-cyan/45 motion-reduce:group-hover:scale-100">
                          {isGitHub ? (
                            <Github className="h-4.5 w-4.5" aria-hidden="true" />
                          ) : (
                            <Linkedin className="h-4.5 w-4.5 text-accent-blue-text" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-text-primary">
                            {social.label}
                          </p>
                          <p className="truncate text-xs text-text-secondary">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="relative z-10 h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan-text"
                        aria-hidden="true"
                      />
                    </motion.a>
                  </StaggerItem>
                );
              })}
            </div>
          </StaggerGroup>

          {/* RIGHT COLUMN — HONEST MAILTO DRAFT COMPOSER (Slide from Right) */}
          <Reveal variant="right" delay={0.12} className="min-w-0 lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="surface-card flex h-full flex-col justify-between gap-5 p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    Draft an inquiry directly to {portfolioData.brand.name}.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="group">
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary transition-colors duration-200 group-focus-within:text-accent-cyan-text"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-required="true"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Recruiter or colleague name"
                      className={`w-full rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:ring-2 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-border-subtle hover:border-border-strong focus:border-accent-cyan focus:ring-accent-cyan/20'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          id="contact-name-error"
                          role="alert"
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: MOTION_DURATION.fast }}
                          className="mt-1.5 text-xs font-medium text-rose-500"
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="group">
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary transition-colors duration-200 group-focus-within:text-accent-cyan-text"
                    >
                      Your Email
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-required="true"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={`w-full rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:ring-2 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-border-subtle hover:border-border-strong focus:border-accent-cyan focus:ring-accent-cyan/20'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          id="contact-email-error"
                          role="alert"
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: MOTION_DURATION.fast }}
                          className="mt-1.5 text-xs font-medium text-rose-500"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="group">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary transition-colors duration-200 group-focus-within:text-accent-cyan-text"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    rows={5}
                    required
                    aria-required="true"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about an entry-level Software Developer opportunity, project, or question..."
                    className={`w-full resize-none rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:ring-2 focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-border-subtle hover:border-border-strong focus:border-accent-cyan focus:ring-accent-cyan/20'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        id="contact-message-error"
                        role="alert"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: MOTION_DURATION.fast }}
                        className="mt-1.5 text-xs font-medium text-rose-500"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <MagneticButton
                  strength={0.08}
                  maxOffset={4}
                  hoverScale={1.01}
                  className="block w-full"
                >
                  <button
                    type="submit"
                    className="btn-primary group w-full justify-center py-3.5 text-sm sm:text-base"
                  >
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Open Email Draft</span>
                  </button>
                </MagneticButton>
                <p className="text-center text-xs text-text-muted">
                  Opens your default email client with a pre-filled draft to{' '}
                  <span className="text-text-secondary">{portfolioData.contact.email}</span>.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
