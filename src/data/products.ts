import { Product } from "./types";

export const products: Product[] = [
  {
    id: "p1",
    name: "Godrej Premium Door Lock",
    categoryId: "c2", // Hardware
    description: "Premium door lock for enhanced security.",
    image: "/images/products/placeholder-lock.png",
    price: 1250, // placeholder
    unit: "piece",
    brandId: "b2",
    featured: true,
    badge: "Best Seller"
  },
  {
    id: "p2",
    name: "Asian Paints Royale Emulsion 20L",
    categoryId: "c1", // Paints
    description: "Luxury emulsion for interior walls.",
    image: "/images/products/placeholder-paint.png",
    price: 1950, // placeholder
    unit: "bucket",
    brandId: "b1",
    featured: true
  },
  {
    id: "p3",
    name: "Bosch Impact Drill 650W",
    categoryId: "c5", // Tools
    description: "Powerful impact drill for masonry and wood.",
    image: "/images/products/placeholder-drill.png",
    price: 4850, // placeholder
    unit: "piece",
    brandId: "b3",
    featured: true
  },
  {
    id: "p4",
    name: "Astral CPVC Pipe (1 inch)",
    categoryId: "c6", // Pipes
    description: "Durable CPVC pipe for plumbing.",
    image: "/images/products/placeholder-pipe.png",
    price: 85, // placeholder
    unit: "meter",
    brandId: "b4",
    featured: true
  }
];
