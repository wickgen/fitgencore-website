export default function SectionHeading({ badge, title, subtitle, align = 'center', as: HeadingTag = 'h2', className = '' }) {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col gap-3 max-w-3xl ${alignment[align]} ${className}`}>
      {badge && (
        <span className="font-display font-medium tracking-[0.25em] text-[10px] text-zinc-400 uppercase flex items-center gap-2">
          <span className="h-px w-6 bg-zinc-700"></span>
          {badge}
        </span>
      )}
      <HeadingTag className="font-display font-black text-[clamp(1.625rem,1.1rem+2.2vw,3.125rem)] text-white uppercase tracking-tight leading-[1.05] text-glow">
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mt-1 sm:mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
