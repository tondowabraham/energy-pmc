interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : "text-left"}`}>
      {label && (
        <span className={`section-label ${light ? "text-brand-green" : ""}`}>
          {label}
        </span>
      )}
      <h2
        className={`text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-brand-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-balance text-lg leading-relaxed ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          } ${light ? "text-white/80" : "text-gray-600"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
