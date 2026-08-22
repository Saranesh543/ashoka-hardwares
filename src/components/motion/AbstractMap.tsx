"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";

interface LocationData {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pin: string;
  fullAddress: string;
}

interface AbstractMapProps {
  locationData: LocationData;
}

export function AbstractMap({ locationData }: AbstractMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    
    // Setup Anime.js pulsing marker
    if (markerRef.current) {
      animate(markerRef.current, {
        scale: [1, 2.5],
        opacity: [0.8, 0],
        ease: "outCubic",
        duration: 2000,
        loop: true,
      });
    }
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
      className="relative w-full h-full bg-[#F5F4EF] rounded-[32px] overflow-hidden border border-[#0f172a]/5"
    >
      {/* Parallax Background Grid */}
      <motion.div 
        className="absolute inset-[-10%] w-[120%] h-[120%] opacity-20 pointer-events-none"
        animate={{
          x: mousePosition.x * -40,
          y: mousePosition.y * -40
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.5 }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#111827" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Abstract Roads / Architecture */}
          <path d="M 0 300 Q 400 300 800 100" fill="none" stroke="#F97316" strokeWidth="2" opacity="0.5" />
          <path d="M 200 0 L 200 800" fill="none" stroke="#111827" strokeWidth="4" opacity="0.1" />
          <path d="M 600 0 L 600 800" fill="none" stroke="#111827" strokeWidth="2" opacity="0.1" />
        </svg>
      </motion.div>

      {/* Map Marker & Pulse */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
        animate={{
          x: mousePosition.x * -10,
          y: mousePosition.y * -10
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.5 }}
      >
        <div ref={markerRef} className="absolute w-12 h-12 bg-[#F97316] rounded-full" />
        <div className="relative z-10 w-4 h-4 bg-[#F97316] rounded-full border-2 border-white shadow-md" />
        <MapPin className="absolute -top-8 w-8 h-8 text-[#111827] drop-shadow-md" fill="white" />
      </motion.div>

      {/* Floating Glassmorphic Location Card */}
      <motion.div 
        className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-auto md:w-[320px] bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_20px_40px_rgba(15,23,42,0.08)] rounded-2xl p-6"
        animate={{
          x: mousePosition.x * 15,
          y: mousePosition.y * 15
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.5 }}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-bold text-[#111827] font-[family-name:var(--font-geist)]">Ashoka Hardware</h4>
            <p className="text-sm font-medium text-[#64748B] mt-1">{locationData.city}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#F5F4EF] flex items-center justify-center text-[#F97316]">
            <MapPin className="w-4 h-4" />
          </div>
        </div>
        
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(locationData.fullAddress)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 bg-[#111827] text-white text-sm font-bold rounded-xl hover:bg-[#F97316] transition-colors shadow-md group"
        >
          Get Directions 
          <motion.div variants={{ hover: { x: 4, y: -4 } }} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
            <Navigation className="w-4 h-4" />
          </motion.div>
        </a>
      </motion.div>
    </div>
  );
}
