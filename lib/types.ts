export type Category = "Gaming" | "Streaming" | "Software" | "Gift Cards";

export type Delivery = "instant" | "email";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  summary: string;
  description: string;
  /** Price in cents. Always authoritative on the server. */
  price: number;
  compareAtPrice: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  delivery: Delivery;
  accent: string;
  icon: IconKey;
  tags: string[];
  featured: boolean;
};

export type IconKey = "gamepad" | "play" | "monitor" | "music" | "gift" | "sparkles";

export type CatalogueSource = "supabase" | "seed";

export type Catalogue = {
  products: Product[];
  source: CatalogueSource;
  categories: string[];
};

export type OrderItem = {
  slug: string;
  name: string;
  brand: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type PaymentMethod = "card" | "crypto" | "balance";

export type Customer = {
  name: string;
  email: string;
  note?: string;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "pending" | "paid" | "delivered";
  customer: Customer;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  source: "supabase" | "memory";
};
