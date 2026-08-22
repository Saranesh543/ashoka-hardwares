"use client";

import { Brand } from "@/data/types";
import { motion } from "framer-motion";

interface BrandCardProps {
  brand: Brand;
  isActive?: boolean;
}

export function BrandCard({ brand, isActive = false }: BrandCardProps) {
  return (
    <motion.div 
      className="group flex flex-col items-center justify-center rounded-[28px] border w-[260px] h-[200px] sm:w-[320px] sm:h-[240px] pointer-events-auto"
      variants={{
        inactive: {
          backgroundColor: "rgba(255,255,255,0.4)",
          borderColor: "rgba(15,23,42,0.05)",
          backdropFilter: "blur(4px)",
          boxShadow: "0 4px 6px rgba(15,23,42,0.02)",
          scale: 0.95
        },
        active: {
          backgroundColor: "rgba(255,255,255,0.95)",
          borderColor: "rgba(255,255,255,1)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 40px rgba(15,23,42,0.08)",
          scale: 1.05
        }
      }}
      initial="inactive"
      animate={isActive ? "active" : "inactive"}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="w-full h-full rounded-[28px] flex flex-col items-center justify-center p-8 overflow-hidden">
        <motion.span 
          className={`text-3xl font-bold font-[family-name:var(--font-geist)] transition-colors duration-500 ${isActive ? 'text-[#111827]' : 'text-[#64748B]'}`}
        >
          {brand.name}
        </motion.span>
        
        {isActive && (
          <motion.span 
            className="text-xs text-[#F97316] mt-3 font-bold uppercase tracking-widest"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            Authorized Partner
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}
