import { ScrollReveal } from "../motion/ScrollReveal";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { businessData } from "@/data/business";

export function FinalCTA() {
  return (
    <section className="py-32 bg-[#0B1726] relative overflow-hidden">
      
      {/* Background Architectural Grid (Dark variant) */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#26384A] rounded-full blur-3xl opacity-20 transform translate-x-1/3 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F47B20] rounded-full blur-3xl opacity-10 transform -translate-x-1/3 translate-y-1/3" />

      <div className="section-container relative z-10 text-center max-w-4xl mx-auto">
        <ScrollReveal direction="up">
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-white mb-8 font-[family-name:var(--font-geist)] leading-tight tracking-tight">
            Need something <br />
            <span className="text-[#F47B20]">specific?</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <p className="text-xl text-[#D9E0E7] mb-12 max-w-2xl mx-auto">
            Tell us what you&apos;re building. Our experts are ready to help you find the exact materials and tools for your project.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={400}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              href="mailto:info@ashokahardware.com"
              className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-[#F47B20] text-white font-bold rounded-lg hover:bg-[#FF8A1F] transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-[#F47B20]/25"
            >
              Enquire Now <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(businessData.location.fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#26384A] text-white font-bold rounded-lg hover:bg-[#26384A] hover:border-transparent transition-all"
            >
              Get Directions <MapPin className="ml-2 w-5 h-5" />
            </a>
          </div>
        </ScrollReveal>

      </div>

      {/* FineWorks Branding */}
      <div className="absolute bottom-6 w-full text-center z-10 opacity-60 hover:opacity-100 transition-opacity">
        <p className="text-[#D9E0E7] text-[10px] sm:text-xs font-medium tracking-widest uppercase font-[family-name:var(--font-geist)]">
          Made by <span className="font-bold text-white">FineWorks</span>
        </p>
      </div>
    </section>
  );
}
