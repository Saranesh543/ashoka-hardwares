import { brands } from "@/data/brands";
import { BrandCard } from "../cards/BrandCard";
import { OrbitRail } from "../motion/OrbitRail";
import { ScrollReveal } from "../motion/ScrollReveal";

export function Brands() {
  return (
    <section id="brands" className="bg-[#F3F1EC] border-t border-[#0f172a]/10">
      <OrbitRail
        header={
          <ScrollReveal direction="up" className="text-center">
            <span className="text-sm font-bold text-[#F97316] tracking-widest uppercase mb-4 block">
              Trusted Partners
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#111827] font-[family-name:var(--font-geist)]">
              Quality brands you know.
            </h2>
          </ScrollReveal>
        }
      >
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </OrbitRail>
    </section>
  );
}
