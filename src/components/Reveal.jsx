import { useReveal } from "../hooks/useReveal";

export function Reveal({ children, className = "", delayMs = 0 }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
