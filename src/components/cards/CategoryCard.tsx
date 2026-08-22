"use client";

import { ArrowRight, Paintbrush, Wrench, Pipette, Zap, Hammer, Rows4, Settings, Construction } from "lucide-react";
import { Category } from "@/data/types";
import Link from "next/link";
import { motion } from "framer-motion";

interface CategoryCardProps {
  category: Category;
  index: number;
  isActive?: boolean;
}

const icons: Record<string, React.ElementType> = {
  paints: Paintbrush,
  hardware: Wrench,
  plumbing: Pipette,
  electrical: Zap,
  tools: Hammer,
  pipes: Rows4,
  fittings: Settings,
  "building-supplies": Construction,
};

// Subtle background colors based on category
const bgMap: Record<string, string> = {
  paints: "from-[#F97316]/10 to-[#F97316]/5",
  hardware: "from-[#111827]/10 to-[#111827]/5",
  plumbing: "from-[#0EA5E9]/10 to-[#0EA5E9]/5",
  electrical: "from-[#F59E0B]/10 to-[#F59E0B]/5",
  tools: "from-[#EF4444]/10 to-[#EF4444]/5",
  pipes: "from-[#64748B]/10 to-[#64748B]/5",
  fittings: "from-[#8B5CF6]/10 to-[#8B5CF6]/5",
  "building-supplies": "from-[#10B981]/10 to-[#10B981]/5",
};

export function CategoryCard({ category, index, isActive = false }: CategoryCardProps) {
  const Icon = icons[category.slug] || Wrench;
  const bgGradient = bgMap[category.slug] || "from-[#111827]/10 to-transparent";

  return (
    <Link href={`/category/${category.slug}`} className="block h-[400px] md:h-[480px] w-[min(90vw,560px)]">
      <motion.div
        whileHover="hover"
        className="group relative flex flex-col w-full h-full bg-white/75 backdrop-blur-[16px] rounded-3xl border border-[#0f172a]/10 shadow-[0_25px_70px_rgba(15,23,42,0.12)] overflow-hidden"
        variants={{
          hover: { y: -6, borderColor: "rgba(15,23,42,0.2)", boxShadow: "0 30px 80px rgba(15,23,42,0.18)" }
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        
        {/* Top Visual Area */}
        <div className={`relative h-1/2 bg-gradient-to-b ${bgGradient} p-6 flex flex-col justify-between overflow-hidden border-b border-[#0f172a]/5`}>
          <div className="flex justify-between items-start relative z-10">
            <span className="text-sm font-bold text-[#111827]/60 tracking-widest">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          
          <motion.div 
            className="absolute inset-0 flex items-center justify-center opacity-30"
            variants={{
              inactive: { scale: 1 },
              active: { scale: 1.08 },
              hover: { scale: 1.08, opacity: 0.5 }
            }}
            initial="inactive"
            animate={isActive ? "active" : "inactive"}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Icon className="w-32 h-32 text-[#111827]" strokeWidth={1} />
          </motion.div>
          
          {/* Subtle architectural grid */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat opacity-[0.03] mix-blend-multiply" />
        </div>

        {/* Bottom Content Area */}
        <div className="p-8 flex flex-col flex-grow bg-transparent relative z-10">
          <motion.h3 
            className="text-2xl font-bold text-[#111827] mb-3 font-[family-name:var(--font-geist)] uppercase tracking-wide"
            variants={{ 
              inactive: { opacity: 0.8 },
              active: { opacity: 1 },
              hover: { color: "#F97316", opacity: 1 }
            }}
            initial="inactive"
            animate={isActive ? "active" : "inactive"}
          >
            {category.name}
          </motion.h3>
          <motion.p 
            className="text-sm text-[#64748B] line-clamp-3 leading-relaxed mb-auto font-medium"
            variants={{
              inactive: { opacity: 0.8 },
              active: { opacity: 1 }
            }}
            initial="inactive"
            animate={isActive ? "active" : "inactive"}
          >
            Explore our premium selection of {category.name.toLowerCase()} and essential materials designed for professional builds and reliable construction.
          </motion.p>

          <motion.div 
            className="pt-6 flex items-center text-[#111827] font-bold text-sm uppercase tracking-wider"
            variants={{ hover: { x: 4, color: "#F97316" } }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            Explore 
            <motion.div 
              variants={{
                inactive: { x: 0 },
                active: { x: 5 },
                hover: { x: 5 }
              }}
              initial="inactive"
              animate={isActive ? "active" : "inactive"}
            >
              <ArrowRight className="ml-2 w-4 h-4" />
            </motion.div>
          </motion.div>
        </div>
        
      </motion.div>
    </Link>
  );
}
