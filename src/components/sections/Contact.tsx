import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
import { EASE_OUT_EXPO, Reveal } from '../motion/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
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
      className="section-spacing relative border-t border-border-soft bg-bg-secondary/65"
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
          {/* LEFT COLUMN — DIRECT CONTACT CARDS & SOCIALS */}
          <Reveal delay={0.06} className="min-w-0 space-y-4 lg:col-span-5">
            {/* Email Card with Copy Action */}
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="surface-card-interactive p-5"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/12 text-accent-purple">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                      Email
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-bg-secondary px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-accent-cyan/45 hover:text-text-primary"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                          <span className="text-accent-cyan">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-text-primary transition-colors hover:text-accent-purple sm:text-[0.9375rem]"
                  >
                    {portfolioData.contact.email}
                  </a>
                </div>
              </div>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? 'Email address copied to clipboard.' : ''}
              </span>
            </motion.div>

            {/* Phone Card */}
            <motion.a
              href={portfolioData.contact.phoneHref}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="surface-card-interactive flex items-center gap-3.5 p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/12 text-accent-blue">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                  Phone
                </p>
                <p className="truncate text-sm font-semibold text-text-primary sm:text-base">
                  {portfolioData.contact.phoneDisplay}
                </p>
              </div>
            </motion.a>

            {/* Location Card */}
            <div className="surface-card flex items-center gap-3.5 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/12 text-accent-cyan">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wider uppercase text-text-muted">
                  Location
                </p>
                <p className="text-sm font-semibold text-text-primary sm:text-base">
                  {portfolioData.contact.location}
                </p>
              </div>
            </div>

            {/* Verified Social Profile Cards */}
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-1">
              {portfolioData.socials.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="surface-card-interactive group flex items-center justify-between gap-3 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-bg-secondary text-text-primary transition-colors group-hover:border-accent-cyan/45">
                      {social.id === 'github' ? (
                        <Github className="h-4.5 w-4.5" aria-hidden="true" />
                      ) : (
                        <Linkedin className="h-4.5 w-4.5 text-accent-blue" aria-hidden="true" />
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
                    className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </div>
          </Reveal>

          {/* RIGHT COLUMN — HONEST MAILTO DRAFT COMPOSER */}
          <Reveal delay={0.12} className="min-w-0 lg:col-span-7">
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
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Recruiter or colleague name"
                      className="w-full rounded-xl border border-border-subtle bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-border-subtle bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-wider uppercase text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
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
                    className="w-full resize-none rounded-xl border border-border-subtle bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-all duration-200 focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <motion.button
                  type="submit"
                  whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  className="btn-primary w-full justify-center py-3.5 text-sm sm:text-base"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </motion.button>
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
