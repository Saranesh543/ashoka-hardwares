import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { About } from "@/components/sections/About";
import { Brands } from "@/components/sections/Brands";
import { StoreLocation } from "@/components/sections/StoreLocation";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="bg-[#F3F1EC]">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <About />
      <Brands />
      <StoreLocation />
      <FinalCTA />
    </main>
  );
}
