export interface ProjectTechnologyBadgeProps {
  label: string;
  accent?: 'default' | 'featured';
}

export function ProjectTechnologyBadge({
  label,
  accent = 'default',
}: ProjectTechnologyBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
        accent === 'featured'
          ? 'border-white/14 bg-white/[0.05] text-text-primary hover:border-accent-cyan/45'
          : 'border-border-subtle bg-bg-secondary/90 text-text-primary/90 hover:border-accent-purple/40'
      }`}
    >
      {label}
    </span>
  );
}
