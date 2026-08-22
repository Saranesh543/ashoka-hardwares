export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  image: string;
  price: number; 
  unit: string;
  brandId?: string;
  featured: boolean;
  badge?: string;
};

export type ProjectUseCase = {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  categoryIds: string[]; // references to Categories
};

export type Brand = {
  id: string;
  name: string;
  logo: string;
};
