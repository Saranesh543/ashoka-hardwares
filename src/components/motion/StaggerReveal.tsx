"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  childClassName?: string; // class for the children container if mapping
}

export function StaggerReveal({
  children,
  className = "",
  staggerDelay = 80,
  childClassName = "stagger-item",
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = container.querySelectorAll(`.${childClassName}`);
    if (items.length === 0) return;

    // Initial state
    items.forEach((item) => {
      (item as HTMLElement).style.opacity = "0";
      (item as HTMLElement).style.transform = "translateY(60px) scale(0.94)";
      (item as HTMLElement).style.filter = "blur(8px)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(Array.from(items), {
              opacity: [0, 1],
              y: [60, 0],
              scale: [0.94, 1],
              filter: ["blur(8px)", "blur(0px)"],
              delay: stagger(staggerDelay),
              duration: 800,
              ease: "outQuart",
            });
            observer.unobserve(container);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      if (container) observer.unobserve(container);
    };
  }, [staggerDelay, childClassName]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
