"use client";

import { products } from "@/data/products";
import { ProductCard } from "../cards/ProductCard";
import { ScrollReveal } from "../motion/ScrollReveal";
import { OrbitRail } from "../motion/OrbitRail";
export function FeaturedProducts() {
  const header = (
    <ScrollReveal direction="left">
      <span className="text-sm font-bold text-[#F97316] tracking-widest uppercase mb-4 block">
        Catalogue
      </span>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#111827] font-[family-name:var(--font-geist)]">
          Featured Products
        </h2>
        <button className="text-[#111827] font-bold hover:text-[#F97316] transition-colors self-start md:self-auto">
          View All Catalogue →
        </button>
      </div>
    </ScrollReveal>
  );

  return (
    <section id="products" className="bg-[#F3F1EC] border-y border-[#0f172a]/10">
      <OrbitRail header={header} className="pb-32">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} isFeatured inRail />
        ))}
      </OrbitRail>
    </section>
  );
}
