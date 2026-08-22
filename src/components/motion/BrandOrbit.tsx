"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface BrandOrbitProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export function BrandOrbit({ children, header }: BrandOrbitProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(1440);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const checkDesktop = () => {
      setWindowWidth(window.innerWidth);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;
    let targetRotation = 0;
    let currentRotation = 0;

    const items = trackRef.current?.querySelectorAll('.orbit-item') || [];
    const numItems = items.length;
    if (numItems === 0) return;
    
    const angleStep = 360 / numItems;
    const isMobile = windowWidth < 768;
    const isTablet = windowWidth >= 768 && windowWidth < 1024;
    const radius = isMobile ? 180 : (isTablet ? 300 : 450);

    const updateOrbit = () => {
      // Ease rotation for smoothness
      currentRotation += (targetRotation - currentRotation) * 0.1;

      items.forEach((item, index) => {
        const el = item as HTMLElement;
        const baseAngle = index * angleStep;
        const worldAngle = baseAngle + currentRotation;
        
        // Convert to radians
        const angleRad = (worldAngle * Math.PI) / 180;
        
        const x = Math.sin(angleRad) * radius;
        const z = Math.cos(angleRad) * radius; 
        
        // Cards face forward when at z = radius (worldAngle = 0).
        // Since we want them to orbit around the center but face OUTWARD, 
        // the rotation Y of the card itself is worldAngle.
        
        const opacity = Math.max(0.1, (z + radius) / (radius * 2));
        
        // Translate -50%, -50% to center the card on its origin before orbiting
        el.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${worldAngle}deg)`;
        el.style.opacity = opacity.toString();
        el.style.zIndex = Math.round(z + 1000).toString();
        
        // DEBUG LOGGING
        if (index === 0 || index === numItems - 1) {
          console.log(`[BrandOrbit] index: ${index}, progress: ${-(section.getBoundingClientRect().top) / (section.getBoundingClientRect().height - window.innerHeight)}, currentRotation: ${currentRotation.toFixed(2)}, opacity: ${opacity.toFixed(2)}, transform: translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${worldAngle.toFixed(2)}deg)`);
        }
      });

      // Calculate active index
      const normalizedRot = ((currentRotation % 360) + 360) % 360; 
      
      let closestIdx = 0;
      let minDiff = Infinity;
      for (let i = 0; i < numItems; i++) {
        const wa = (i * angleStep + normalizedRot) % 360;
        const diff = Math.min(wa, 360 - wa);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = i;
        }
      }
      
      if (closestIdx !== activeIndexRef.current) {
        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }

      if (Math.abs(targetRotation - currentRotation) > 0.1) {
        requestAnimationFrame(updateOrbit);
      } else {
        ticking = false;
      }
    };

    // Initial setup
    updateOrbit();

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      
      // 1.5 full circles over the scroll height ensures all brands get seen
      targetRotation = progress * -540;

      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOrbit);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', onScroll);
      ticking = false;
    };
  }, [shouldReduceMotion, windowWidth]);

  const childrenWithProps = React.Children.map(children, (child, index) => {
    if (React.isValidElement(child)) {
      const el = child as React.ReactElement;
      return (
        <div className="orbit-item absolute left-1/2 top-1/2" style={{ transformOrigin: "center center" }}>
          {React.cloneElement(el, { 
            ...(el.props as any),
            isActive: activeIndex === index 
          })}
        </div>
      );
    }
    return child;
  });

  if (shouldReduceMotion) {
    return (
      <div className="section-container flex flex-wrap justify-center gap-6 py-24">
        {header && <div className="w-full mb-12">{header}</div>}
        {childrenWithProps}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative h-[300vh] bg-[#F5F4EF]">
      <div 
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center items-center"
        style={{ perspective: windowWidth >= 768 ? '1200px' : '800px' }}
      >
        {header && <div className="absolute top-24 left-0 w-full z-50 section-container pointer-events-none">{header}</div>}
        
        <div 
          ref={trackRef}
          className="relative w-full h-[400px] flex items-center justify-center pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {childrenWithProps}
        </div>
      </div>
    </div>
  );
}
