"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { animate, stagger } from "animejs";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsBarProps {
  stats: StatItem[];
}

export function StatsBar({ stats }: StatsBarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const container = containerRef.current;
      if (container) {
        container.querySelectorAll('.stat-card').forEach(el => {
          (el as HTMLElement).style.opacity = '1';
        });
      }
      return;
    }
    
    const container = containerRef.current;
    if (!container) return;

    let animated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            
            // Staggered reveal of the cards
            animate('.stat-card', {
              opacity: [0, 1],
              translateY: [20, 0],
              delay: stagger(150),
              duration: 800,
              ease: 'outExpo'
            });

            // Number count up
            stats.forEach((stat, i) => {
              const el = container.querySelector(`.stat-val-${i}`);
              if (el) {
                animate(el, {
                  innerHTML: [0, stat.value],
                  round: 1,
                  ease: 'outExpo',
                  duration: 2000,
                  delay: i * 150
                });
              }
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [shouldReduceMotion, stats]);

  return (
    <div className="w-full relative z-20 -mt-16 lg:-mt-24 mb-16 lg:mb-24 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          ref={containerRef}
          className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_20px_40px_rgba(15,23,42,0.06)] rounded-3xl p-8 md:p-12 relative overflow-hidden"
          whileHover={!shouldReduceMotion ? { y: -4, boxShadow: "0 25px 50px rgba(15,23,42,0.08)" } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Subtle gradient overlay to enhance glassmorphism */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-[#0f172a]/10">
            {stats.map((stat, i) => (
              <div key={i} className={`stat-card flex flex-col items-center justify-center opacity-0 ${i !== 0 ? 'pt-8 sm:pt-0' : ''}`}>
                <div className="flex items-baseline gap-1">
                  <span className={`stat-val-${i} text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] font-[family-name:var(--font-geist)] tracking-tight`}>
                    {shouldReduceMotion ? stat.value : '0'}
                  </span>
                  <span className="text-3xl font-bold text-[#F97316]">{stat.suffix}</span>
                </div>
                <span className="text-sm md:text-base font-bold text-[#64748B] uppercase tracking-widest mt-3">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
