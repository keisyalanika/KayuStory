export type ProductColor = {
  id: string;
  name: string;
  label: string;
  hex: string;
  borderHex: string | null;
  tone: string;
  description: string;
  imageUrl: string | null;
};

export type Product = {
  id: number;
  name: string;
  titleFormatted: string;
  badge: string;
  tag: string;
  description: string;
  price: number;
  normalPrice: number;
  imageUrl: string;
  lineupUrl: string | null;
  material: string;
  capacity: string;
  charger: string;
  leadTime: string;
  features: string[];
  colors: ProductColor[];
};

export type AdminProduct = Product & {
  createdAt: string;
  updatedAt: string;
};
