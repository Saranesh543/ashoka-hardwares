import { businessData } from "@/data/business";
import { ScrollReveal } from "../motion/ScrollReveal";
import { MapPin, Clock, Phone } from "lucide-react";
import { AbstractMap } from "../motion/AbstractMap";

export function StoreLocation() {
  return (
    <section id="contact" className="py-32 bg-[#FFFFFF]">
      <div className="section-container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Content side */}
          <div className="lg:col-span-5 lg:pr-8">
            <ScrollReveal direction="right">
              <span className="text-sm font-bold text-[#F97316] tracking-widest uppercase mb-4 block">
                Store Location
              </span>
              <h2 className="text-[clamp(2.5rem,6vw,3.75rem)] font-bold text-[#111827] font-[family-name:var(--font-geist)] mb-12 leading-tight tracking-tight">
                Visit Ashoka <br /> Hardware.
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <div className="space-y-10">
                
                {/* Address */}
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#F5F4EF] rounded-full flex items-center justify-center text-[#F97316]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] mb-2 font-[family-name:var(--font-geist)]">Address</h3>
                    <p className="text-[#64748B] leading-relaxed font-medium">
                      {businessData.location.addressLine1}<br />
                      {businessData.location.addressLine2}<br />
                      {businessData.location.city}, {businessData.location.state} {businessData.location.pin}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#F5F4EF] rounded-full flex items-center justify-center text-[#F97316]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] mb-2 font-[family-name:var(--font-geist)]">Opening Hours</h3>
                    <p className="text-[#64748B] leading-relaxed font-medium">
                      {businessData.hours.weekdays}<br />
                      {businessData.hours.weekend}
                    </p>
                  </div>
                </div>

                {/* Contact */}
                <div className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#F5F4EF] rounded-full flex items-center justify-center text-[#F97316]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] mb-2 font-[family-name:var(--font-geist)]">Contact</h3>
                    <p className="text-[#64748B] leading-relaxed font-medium">
                      {businessData.contact.phone}<br />
                      {businessData.contact.email}
                    </p>
                  </div>
                </div>
                
              </div>
            </ScrollReveal>
          </div>

          {/* Map / Image side */}
          <div className="lg:col-span-7 h-[400px] md:h-[500px] lg:h-[700px] w-full mt-8 lg:mt-0">
            <ScrollReveal direction="left" delay={400} className="w-full h-full">
              <AbstractMap locationData={businessData.location} />
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
