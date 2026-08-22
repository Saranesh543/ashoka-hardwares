"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { businessData } from "@/data/business";
import { useEffect } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Categories", href: "#categories" },
  { name: "Products", href: "#products" },
  { name: "Brands", href: "#brands" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="fixed inset-0 z-50 bg-[#0B1726]/95 backdrop-blur-xl text-[#F3F1EC] flex flex-col px-6 py-6 overflow-hidden"
          style={{ height: '100dvh' }}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-bold font-[family-name:var(--font-geist)]">
              {businessData.name}
            </span>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 text-2xl font-semibold font-[family-name:var(--font-geist)]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className="hover:text-[#F47B20] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pb-8">
            <Link
              href="#contact"
              onClick={onClose}
              className="block w-full py-4 text-center bg-[#F47B20] text-white font-semibold rounded-lg"
            >
              Enquire Now
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
