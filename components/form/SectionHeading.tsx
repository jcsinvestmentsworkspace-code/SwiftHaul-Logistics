interface SectionHeadingProps {
  n: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ n, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-yellow-500">
        {n}
      </span>
      <div>
        <h3 className="font-display text-lg font-semibold text-navy-900">{title}</h3>
        {subtitle && <p className="text-xs text-ink-soft">{subtitle}</p>}
      </div>
    </div>
  );
}
