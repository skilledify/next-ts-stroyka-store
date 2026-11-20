export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: "hit" | "sale" | "new";
  unit: string;
  inStock: boolean;
  description: string;
  specs: { label: string; value: string }[];
};

export type Category = {
  slug: string;
  name: string;
  image: string;
  count: number;
};

export type Brand = {
  slug: string;
  name: string;
  logo: string;
  country: string;
  count: number;
};

export type Review = {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  avatar: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  status: "delivered" | "processing" | "cancelled";
  total: number;
  items: { name: string; image: string; quantity: number; price: number }[];
};
