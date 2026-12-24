import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fades content in as it scrolls into view. The server renders it visible, so it
 * can be read and indexed without JavaScript; only content that starts below the
 * screen is hidden, after hydration.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.classList.add("reveal-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.replace("reveal-pending", "animate-rise");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      node.classList.remove("reveal-pending");
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ "--rise-delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
