const BASE_CLASSES =
  "relative inline-flex items-center justify-center bg-transparent border border-border-custom text-foreground hover:border-primary/50 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed group px-7 py-3 text-sm sm:text-base font-medium rounded-full overflow-visible cursor-pointer select-none active:scale-[0.98] animated-border";

export const AnimatedBorderButton = ({
  children,
  className = "",
  href,
  type = "button",
  ...props
}) => {
  const content = (
    <>
      {/* Animated SVG Border */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 30, 1 A 29, 29 0 0 0 1, 30 A 29, 29 0 0 0 30, 59 L 170, 59 A 29, 29 0 0 0 199, 30 A 29, 29 0 0 0 170, 1 Z"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${BASE_CLASSES} ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={`${BASE_CLASSES} ${className}`} {...props}>
      {content}
    </button>
  );
};
