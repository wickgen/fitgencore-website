export default function SectionHeading({ badge, title, subtitle, align = 'center', className = '' }) {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <div className={`flex flex-col gap-3 max-w-3xl ${alignment[align]} ${className}`}>
      {badge && (
        <span className="font-display font-medium tracking-[0.25em] text-[10px] text-zinc-550 uppercase flex items-center gap-2">
          <span className="h-px w-6 bg-zinc-300"></span>
          {badge}
        </span>
      )}
      <h2 className="font-display font-black text-2xl md:text-4xl lg:text-5xl text-black uppercase tracking-tight leading-none text-glow">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-sm md:text-base text-zinc-600 max-w-xl leading-relaxed mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}
