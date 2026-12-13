const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  default: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

const BASE_CLASSES =
  "relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed";

const Button = ({
  className = "",
  size = "default",
  href,
  children,
  type = "button",
  ...props
}) => {
  const classes = `${BASE_CLASSES} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.default} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        <span className="relative flex items-center justify-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;
