import { businessData } from "@/data/business";
import { ScrollReveal } from "../motion/ScrollReveal";
import { StatsBar } from "../motion/StatsBar";

export function About() {
  return (
    <section id="about" className="py-32 bg-[#FFFFFF]">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Large Statement */}
          <div>
            <ScrollReveal direction="right">
              <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-[#0B1726] leading-[1.1] font-[family-name:var(--font-geist)] tracking-tight">
                Your local <br />
                <span className="text-[#F47B20]">hardware</span> <br />
                partner.
              </h2>
            </ScrollReveal>
          </div>

          {/* Right Supporting Text */}
          <div className="flex flex-col gap-12">
            <ScrollReveal direction="up" delay={200}>
              <div className="flex items-center gap-4 mb-2">
                <span className="text-[#0B1726] font-bold tracking-wider uppercase">Established {businessData.established}</span>
                <div className="h-[1px] flex-grow bg-[#D9E0E7]" />
              </div>
              
              <p className="text-xl text-[#26384A] leading-relaxed">
                Ashoka Hardware has been serving Surapet and the surrounding Chennai area with top-quality hardware, paints, plumbing, electrical materials, tools, and building essentials.
              </p>
              
              <p className="text-lg text-[#68727C] leading-relaxed mt-6">
                Whether you are a professional contractor or taking on a DIY project, our extensive catalogue and expert staff are here to ensure you have exactly what you need to build with confidence.
              </p>
            </ScrollReveal>
          </div>

        </div>
      </div>
      
      {/* Stats Bar */}
      <StatsBar 
        stats={[
          { value: 5000, suffix: "+", label: "Products" },
          { value: 2018, suffix: "", label: "Established" },
          { value: 7, suffix: " Days", label: "Open Weekly" }
        ]} 
      />
    </section>
  );
}
