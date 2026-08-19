interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, align = "center", light = false }: Props) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${
            light ? "text-white/70" : "text-[var(--color-green-700)]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-green)]" />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-semibold leading-tight max-w-2xl ${light ? "text-white" : "text-[var(--color-navy)]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg max-w-2xl leading-relaxed ${light ? "text-white/75" : "text-[var(--color-ink-soft)]"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
