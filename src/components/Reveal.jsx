import { useInView } from "@/hooks/useInView";

export const Reveal = ({
  children,
  delay = 0,
  className = "",
  as: Component = "div",
}) => {
  const { ref, isVisible } = useInView();

  return (
    <Component
      ref={ref}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
      className={`${
        isVisible ? "animate-fade-in" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </Component>
  );
};
