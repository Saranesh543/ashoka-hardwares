"use client";

import { Product } from "@/data/types";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  isFeatured?: boolean;
  isActive?: boolean;
  inRail?: boolean;
}

export function ProductCard({ product, isFeatured = false, isActive = false, inRail = false }: ProductCardProps) {
  const cardWidth = isFeatured ? 360 : 320;
  const cardHeight = isFeatured ? 460 : 420;

  return (
    <motion.div 
      whileHover="hover"
      className={`group flex-shrink-0 rounded-[28px] overflow-hidden relative flex flex-col ${inRail ? 'w-[min(82vw,360px)] md:w-[clamp(280px,30vw,420px)] h-[420px] md:h-[520px]' : 'w-full h-full'}`}
      variants={{
        inactive: {
          backgroundColor: "#FFFFFF",
          borderColor: "rgba(15,23,42,0.1)",
          backdropFilter: "blur(0px)",
          boxShadow: "0 10px 20px rgba(15,23,42,0.05)"
        },
        active: {
          backgroundColor: "rgba(255,255,255,0.88)",
          borderColor: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 50px rgba(15,23,42,0.08)"
        }
      }}
      initial="inactive"
      animate={isActive ? "active" : "inactive"}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={`relative ${isFeatured ? 'aspect-[4/3]' : 'aspect-square'} bg-[#F3F1EC] p-6 overflow-hidden ${isFeatured ? 'rounded-2xl' : 'rounded-t-[28px]'}`}>
        {/* Placeholder for real product image */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center opacity-20"
          variants={{ 
            hover: { scale: 1.05 },
            active: { scale: 1.05, opacity: 0.3 }
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
           <svg viewBox="0 0 100 100" className="w-2/3 h-2/3 fill-current text-[#111827]">
              <rect x="20" y="20" width="60" height="60" rx="4" />
              <path d="M20 50 L50 20 L80 50 Z" />
           </svg>
        </motion.div>
        
        {product.badge && (
          <div className="absolute top-4 left-4 z-20 px-3 py-1.5 bg-[#F97316] text-white text-[10px] font-bold uppercase tracking-wider rounded shadow-md">
            {product.badge}
          </div>
        )}
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10"
          variants={{ hover: { opacity: 0.6 } }}
          initial={{ opacity: 0 }}
        />

        {/* Glass Overlay Metadata */}
        <motion.div 
          className="absolute bottom-4 left-4 right-4 z-20 bg-white/60 backdrop-blur-md px-4 py-2 rounded-lg flex justify-between items-center"
          variants={{ hover: { y: 0, opacity: 1 } }}
          initial={{ y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span className="text-[10px] font-bold text-[#111827] uppercase tracking-widest">{product.brandId}</span>
          <span className="text-[10px] font-medium text-[#64748B]">In Stock</span>
        </motion.div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow bg-white">
        <h3 className={`font-bold text-[#111827] mb-2 line-clamp-1 font-[family-name:var(--font-geist)] ${isFeatured ? 'text-2xl' : 'text-lg'}`}>
          {product.name}
        </h3>
        <p className="text-sm text-[#64748B] mb-6 line-clamp-2 h-10">
          {product.description}
        </p>
        
        <div className={`flex items-center justify-between mt-auto pt-4 ${!isFeatured && 'border-t border-[#0f172a]/10'}`}>
          <Link
            href={`/product/${product.id}`}
            className="flex items-center text-sm font-semibold text-[#111827] hover:text-[#F97316] transition-colors"
          >
            Enquire 
            <motion.div variants={{ hover: { x: 4, y: -4 } }}>
              <ArrowUpRight className="ml-1 w-4 h-4" />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
