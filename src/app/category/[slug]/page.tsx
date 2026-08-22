import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/cards/ProductCard";
import { Navbar } from "@/components/navigation/Navbar";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const category = categories.find((c) => c.slug === resolvedParams.slug);
  
  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.categoryId === category.id);

  return (
    <div className="min-h-screen bg-[#F5F4EF] flex flex-col">
      <Navbar />
      <div className="flex-grow pt-32 pb-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-sm font-bold text-[#64748B] hover:text-[#F97316] transition-colors uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
        </div>
        
        <h1 className="text-[clamp(2.5rem,5vw,3.75rem)] font-bold text-[#111827] font-[family-name:var(--font-geist)] uppercase tracking-wide mb-6">
          {category.name}
        </h1>
        <p className="text-lg text-[#64748B] max-w-2xl mb-16 font-medium">
          Explore our premium selection of {category.name.toLowerCase()} and essential materials designed for professional builds and reliable construction.
        </p>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 auto-rows-fr">
            {categoryProducts.map(product => (
              <div key={product.id} className="w-full flex">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-[#0f172a]/10 p-12 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-[#111827] mb-3">No products available</h3>
            <p className="text-[#64748B] font-medium">We are currently updating our premium catalogue for this category. Please check back soon.</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
