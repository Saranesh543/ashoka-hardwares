"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Menu } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { MagneticButton } from "../motion/MagneticButton";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Categories", href: "#categories" },
  { name: "Products", href: "#products" },
  { name: "Brands", href: "#brands" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-2 md:py-3 glass-nav"
            : "py-4 md:py-6 bg-transparent"
        }`}
      >
        <div className="section-container flex items-center justify-between">
          <Link href="/" className="shrink-0 flex items-center py-1">
            <Image 
              src="/images/ashoka-hardware-logo.png" 
              alt="Ashoka Hardware" 
              width={340} 
              height={80} 
              className="w-[135px] md:w-[160px] h-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative text-sm font-medium text-[#111820] hover:text-[#F47B20] transition-colors py-2"
              >
                {link.name}
                <motion.span 
                  className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#F47B20] origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: "circOut" }}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <MagneticButton>
              <button className="p-2 hover:bg-[#26384A]/10 rounded-full transition-colors neumorphic-pressed">
                <Search className="w-5 h-5 text-[#0B1726]" />
              </button>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="#contact"
                className="px-6 py-2.5 bg-[#0B1726] text-[#F3F1EC] text-sm font-semibold rounded hover:bg-[#26384A] transition-colors shadow-[0_4px_10px_rgba(11,23,38,0.2)]"
              >
                Enquire
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <MagneticButton className="md:hidden">
            <button
              className="p-2 text-[#0B1726]"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </MagneticButton>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
