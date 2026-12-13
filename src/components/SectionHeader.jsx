import { Reveal } from "@/components/Reveal";

export const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  titleSuffix = "",
  description,
  align = "center",
  className = "",
}) => {
  const alignClass =
    align === "left" ? "text-left max-w-3xl" : "text-center mx-auto max-w-3xl";

  return (
    <div className={`${alignClass} mb-14 sm:mb-16 ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold tracking-wider uppercase">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={100}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5 tracking-tight">
          {title}{" "}
          {highlight && (
            <span className="font-serif italic font-normal text-primary">
              {highlight}
            </span>
          )}
          {titleSuffix}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={200}>
          <p className="text-muted-fg text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
};
