import { categories } from "@/data/categories";
import { CategoryCard } from "../cards/CategoryCard";
import { ScrollReveal } from "../motion/ScrollReveal";
import { OrbitRail } from "../motion/OrbitRail";

export function Categories() {
  const headerContent = (
    <ScrollReveal direction="up">
      <div className="mb-4">
        <span className="text-sm font-bold text-[#F47B20] tracking-widest uppercase mb-4 block">
          Shop By Category
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#0B1726] font-[family-name:var(--font-geist)] max-w-2xl">
          Everything you need <br /> for your build.
        </h2>
      </div>
    </ScrollReveal>
  );

  return (
    <section id="categories" className="bg-[#FFFFFF] categories-section relative z-10 pt-24 md:pt-0">
      <OrbitRail header={headerContent}>
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </OrbitRail>
      
    </section>
  );
}
