"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface OrbitRailProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
}

export function OrbitRail({ 
  children, 
  header, 
  className = ""
}: OrbitRailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    let animationFrameId: number;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastTime = performance.now();
    let isIntersecting = false;
    let isActiveAnimationLoop = false;

    // Cache dimensions to avoid layout thrashing on scroll
    let cachedTop = 0;
    let cachedHeight = 0;
    let cachedWindowHeight = 0;
    let scrollableDistance = 0;
    let radiusX = 300;
    let radiusZ = 225;

    const updateGeometryCache = () => {
      const windowWidth = window.innerWidth;
      cachedWindowHeight = window.innerHeight;
      
      const rect = section.getBoundingClientRect();
      // Calculate absolute document offset top safely
      cachedTop = rect.top + window.scrollY;
      cachedHeight = rect.height;
      scrollableDistance = cachedHeight - cachedWindowHeight;

      // Responsive orbit dimensions
      // Mobile minimum: 140px, Desktop maximum: 320px
      radiusX = Math.min(Math.max(windowWidth * 0.25, 140), 320);
      radiusZ = radiusX * 0.75;
    };

    const renderFrame = (time: number) => {
      if (!section || !isIntersecting) {
        isActiveAnimationLoop = false;
        return;
      }

      const dt = time - lastTime;
      lastTime = time;
      
      // Normalize dt to 60fps (approx 16.66ms) and clamp to prevent huge jumps
      const timeScale = Math.min(Math.max(dt / 16.66, 0.1), 3);
      const smoothingFactor = 0.08 * timeScale;

      const items = trackRef.current?.querySelectorAll('.orbit-item') || [];
      const numItems = items.length;
      if (numItems === 0) return;

      const currentPosition = currentProgress * (numItems - 1);
      
      let closestIndex = 0;
      let minDistance = Infinity;
      
      const angleStep = 32; 
      const rotateMultiplier = -0.5; 
      const scaleDivisor = 1200; 

      items.forEach((item, index) => {
        const el = item as HTMLElement;
        const relativeIndex = index - currentPosition;
        
        if (Math.abs(relativeIndex) < minDistance) {
          minDistance = Math.abs(relativeIndex);
          closestIndex = index;
        }

        const angle = relativeIndex * angleStep;
        const angleRad = angle * (Math.PI / 180);
        
        const x = Math.sin(angleRad) * radiusX;
        const z = Math.cos(angleRad) * radiusZ - radiusZ;
        const rotateY = angle * rotateMultiplier;
        
        const scale = 1 + ((Math.cos(angleRad) * radiusZ - radiusZ) / scaleDivisor); 
        
        // Opacity drops more aggressively so adjacent cards are dimmer and active is prominent
        let opacity = 1 - (Math.abs(angle) / 50);
        if (opacity < 0) opacity = 0.02; 
        
        const blurAmount = Math.min(Math.max(Math.abs(angle) / 12, 0), 8);
        const zIndex = Math.round(z + 1000);

        el.style.transform = `translate3d(calc(-50% + ${x}px), -50%, ${z}px) rotateY(${rotateY}deg) scale(${Math.max(scale, 0.4)})`;
        el.style.opacity = Math.max(opacity, 0).toString();
        el.style.zIndex = zIndex.toString();
        el.style.filter = `blur(${blurAmount}px)`;
      });

      // Update active state without causing infinite re-renders or requiring activeIndex in deps
      setActiveIndex((prev) => {
        if (prev !== closestIndex) return closestIndex;
        return prev;
      });

      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) > 0.0001) {
        currentProgress += delta * smoothingFactor;
        animationFrameId = requestAnimationFrame(renderFrame);
      } else {
        currentProgress = targetProgress;
        isActiveAnimationLoop = false;
      }
    };

    const startAnimationLoop = () => {
      if (!isActiveAnimationLoop && isIntersecting) {
        isActiveAnimationLoop = true;
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    const onScroll = () => {
      if (scrollableDistance > 0) {
        // Calculate progress without forced reflows using cached dimensions
        const scrolled = window.scrollY - cachedTop;
        targetProgress = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);
      }
      startAnimationLoop();
    };

    const onResize = () => {
      updateGeometryCache();
      onScroll(); // immediately recalculate scroll progress for new geometry
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          updateGeometryCache(); // Ensure cache is fresh when coming into view
          startAnimationLoop();
        }
      },
      { rootMargin: "100px 0px" } // Trigger slightly before it enters the viewport
    );
    
    observer.observe(section);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    
    // Initial setup
    updateGeometryCache();
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduceMotion]);

  const childrenWithProps = React.Children.map(children, (child, index) => {
    if (React.isValidElement(child)) {
      const el = child as React.ReactElement;
      return (
        <div className="orbit-item absolute left-1/2 top-1/2 w-full flex justify-center items-center pointer-events-auto" style={{ transformOrigin: "center center", transition: 'none', willChange: 'transform, opacity, filter' }}>
          {React.cloneElement(el, { 
            ...(el.props as any),
            isActive: activeIndex === index 
          })}
        </div>
      );
    }
    return child;
  });

  const numChildren = React.Children.count(children);
  
  if (shouldReduceMotion) {
    return (
      <div className={`section-container flex flex-wrap justify-center gap-6 py-24 ${className}`}>
        {header && <div className="w-full mb-12">{header}</div>}
        <div className="flex flex-col gap-8 w-full items-center">
          {childrenWithProps}
        </div>
      </div>
    );
  }

  // Exact math to guarantee full scroll reach: height: calc(100vh + (N-1) * 60vh)
  // E.g., for 8 items, scroll distance is 7 * 60vh.
  const scrollHeight = `calc(100vh + ${(numChildren - 1) * 60}vh)`;

  return (
    <div ref={sectionRef} className={`relative bg-transparent ${className}`} style={{ height: scrollHeight }}>
      <div 
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center pt-20 pb-12 pointer-events-none"
        style={{ perspective: '1400px', clipPath: 'inset(0)' }}
      >
        {header && <div className="relative w-full z-50 section-container mb-4">{header}</div>}
        
        <div 
          ref={trackRef}
          className="relative w-full flex-grow"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {childrenWithProps}
        </div>
      </div>
    </div>
  );
}
