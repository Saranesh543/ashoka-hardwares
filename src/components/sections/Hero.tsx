import Link from "next/link";
import { businessData } from "@/data/business";
import { ScrollReveal } from "../motion/ScrollReveal";
import { MagneticButton } from "../motion/MagneticButton";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-[#F3F1EC]">
      {/* BASE & LAYER 1: Aurora Lighting & Grid */}
      <div className="absolute inset-0 grid-architectural opacity-30 mix-blend-multiply" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] aurora-orange -translate-y-1/2 translate-x-1/4 rounded-full" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] aurora-navy translate-y-1/3 -translate-x-1/4 rounded-full" />
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] aurora-steel -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50" />
      
      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="max-w-xl">
            <ScrollReveal direction="up" delay={100}>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-8 bg-[#F47B20]" />
                <span className="text-xs font-bold text-[#F47B20] tracking-[0.2em] uppercase">
                  {businessData.name} · SURAPET · EST. {businessData.established}
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <h1 className="text-[clamp(3rem,8vw,4.5rem)] font-bold leading-[1.1] text-[#0B1726] mb-8 font-[family-name:var(--font-geist)] tracking-tight">
                Built for the <br />
                <span className="text-[#26384A]">way you build.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <p className="text-lg text-[#68727C] mb-10 leading-relaxed max-w-md">
                Supplying Surapet with premium hardware, paints, plumbing, electrical materials, tools, and building essentials.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-6 mt-8">
                <MagneticButton>
                  <Link
                    href="#products"
                    className="flex items-center justify-center px-8 py-4 bg-[#F47B20] text-white font-bold rounded hover:bg-[#FF8A1F] transition-all transform shadow-[0_8px_20px_rgba(244,123,32,0.3)] text-center w-full sm:w-auto"
                  >
                    Explore Products →
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    href="#contact"
                    className="flex items-center justify-center px-8 py-4 glass-light text-[#0B1726] font-bold rounded hover:bg-white/40 transition-all text-center w-full sm:w-auto"
                  >
                    Visit Our Store
                  </Link>
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Visual */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[700px] w-full mt-8 lg:mt-0">
            <ScrollReveal direction="left" delay={500} className="h-full w-full">
              {/* LAYER 2: Main visual object */}
              <div className="relative h-full w-full bg-white/40 backdrop-blur-xl border border-white/40 p-4 lg:p-8 rounded-[32px] shadow-[0_20px_50px_rgba(11,23,38,0.05)] overflow-hidden group">
                
                {/* LAYER 3: Technical grid inside container */}
                <div className="absolute inset-0 grid-architectural opacity-20 z-0" />
                
                {/* Image Placeholder */}
                <div className="relative h-full w-full bg-[#0B1726]/5 rounded-2xl border border-white/50 flex items-center justify-center overflow-hidden z-10 shadow-inner">
                   <div className="text-center p-6 text-[#68727C]">
                     <svg className="w-16 h-16 mx-auto mb-4 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18"/>
                        <path d="M5 21V7l8-4v18"/>
                        <path d="M19 21V11l-6-3"/>
                        <path d="M9 9v.01"/>
                        <path d="M9 12v.01"/>
                        <path d="M9 15v.01"/>
                        <path d="M9 18v.01"/>
                     </svg>
                     <p className="font-[family-name:var(--font-geist)] font-medium text-sm tracking-widest uppercase">Hardware & Material Image Slot</p>
                   </div>
                </div>

                {/* LAYER 4: Glassmorphism Metadata Floaters */}
                <div className="absolute top-12 -left-6 z-20 glass-light px-5 py-3 rounded-xl text-xs font-bold text-[#0B1726] shadow-xl flex items-center gap-3 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F47B20] animate-pulse" />
                  Precision Tools
                </div>
                
                <div className="absolute bottom-24 -right-8 z-20 glass-dark px-5 py-4 rounded-xl text-xs font-bold text-[#F3F1EC] shadow-2xl flex items-center gap-4 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <div className="flex flex-col">
                    <span className="text-[#68727C] text-[10px] uppercase tracking-wider mb-1">Material</span>
                    <span className="font-medium text-sm text-white">Premium Finishes</span>
                  </div>
                  <div className="h-8 w-[1px] bg-white/20" />
                  <span className="text-[#F47B20] text-xl leading-none font-light">+</span>
                </div>
                
                {/* Measurement Accents */}
                <div className="absolute right-0 top-1/4 h-32 w-[1px] bg-[#26384A]/20 z-20 hidden md:block">
                  <div className="absolute top-0 right-0 w-2 h-[1px] bg-[#26384A]/40" />
                  <div className="absolute bottom-0 right-0 w-2 h-[1px] bg-[#26384A]/40" />
                  <div className="absolute top-1/2 right-2 text-[10px] text-[#26384A] transform -translate-y-1/2 rotate-90 origin-right">
                    1200mm
                  </div>
                </div>
                
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
