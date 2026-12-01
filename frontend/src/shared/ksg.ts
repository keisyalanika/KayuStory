export interface KSGCourier {
  id: string;
  name: string;
  est: string;
  price: number;
}

export interface KSGProductionSpeed {
  id: string;
  label: string;
  cost: number;
}

export interface KSGGrafirOption {
  id: string;
  label: string;
  cost: number;
}

export interface KSGStudio {
  city: string;
  workshop: string;
  whatsapp: string;
  hours: string;
}

export interface KSGShippingDetails {
  name: string;
  phone: string;
  street: string;
  benchmark: string;
  province: string;
  city: string;
  district: string;
  subdistrict: string;
  postalCode: string;
  courierNote: string;
}

export interface KSGConfig {
  moments: string[];
  couriers: KSGCourier[];
  statuses: Status[];
  defaultPhotos: string[];
  promoExpiry: string;
  studio: KSGStudio;
  defaultOrderId: string;
  defaultShipping: KSGShippingDetails;
  cardPrice: number;
  paymentMethods: string[];
  productionSpeeds: KSGProductionSpeed[];
  grafirOptions: KSGGrafirOption[];
}

export interface KSGProductColor {
  id: string;
  name: string;
  label: string;
  hex: string;
  borderHex: string;
  tone: string;
  desc: string;
  img: string;
}

export interface KSGProduct {
  id: number;
  name: string;
  titleFormatted: string;
  badge: string;
  tag: string;
  desc: string;
  price: number;
  normalPrice: number;
  imageUrl: string;
  lineupUrl: string;
  material: string;
  capacity: string;
  charger: string;
  leadTime: string;
  features: string[];
  colors?: KSGProductColor[];
}

export const rupiah = (n: number) => "Rp" + (n || 0).toLocaleString("id-ID");

export type Status =
  | "Menunggu Bayar"
  | "Kedaluwarsa"
  | "Lunas"
  | "Desain"
  | "Review Draft"
  | "Revisi Diminta"
  | "Desain Disetujui"
  | "Produksi"
  | "Packing"
  | "Dikirim"
  | "Diterima";

export interface OrderLog {
  time: string;
  lane: "Pelanggan" | "Sistem Website" | "Admin & Keuangan" | "Tim Grafis" | "Produksi & Packing";
  message: string;
}

export interface KSGOrder {
  id: string;
  name: string;
  phone: string;
  address: string;
  street?: string | undefined;
  benchmark?: string | undefined;
  province?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  subdistrict?: string | undefined;
  postalCode?: string | undefined;
  courierNote?: string | undefined;
  product: string;
  variantColor?: string | undefined;
  moment: string;
  customText: string;
  productionSpeed?: string | undefined;
  productionSpeedCost?: number | undefined;
  grafirOption?: string | undefined;
  grafirCost?: number | undefined;
  card: boolean;
  cardMsg?: string | undefined;
  total: number;
  price: number;
  ongkir: number;
  courier: string;
  status: Status;
  date: string;
  photoUrl: string;
  photos?: string[] | undefined;
  draftUrl?: string | undefined;
  revisionNotes?: string[] | undefined;
  resi?: string | undefined;
  paymentMethod?: string | undefined;
  driveFolder?: string | undefined;
  sheetRow?: number | undefined;
  hasReviewed?: boolean | undefined;
  logs: OrderLog[];
}

export interface KSGReview {
  id: string;
  orderId?: string | undefined;
  userName: string;
  productName: string;
  rating: number;
  date: string;
  comment: string;
  photoUrl?: string | undefined;
  verifiedBuyer: boolean;
}

export interface UserSession {
  role: "customer" | "admin";
  name: string;
  email: string;
  orderId?: string;
}

export type CreateOrderInput = {
  name: string;
  phone: string;
  address: string;
  street?: string | undefined;
  benchmark?: string | undefined;
  province?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  subdistrict?: string | undefined;
  postalCode?: string | undefined;
  courierNote?: string | undefined;
  product: string;
  variantColor?: string | undefined;
  moment: string;
  customText: string;
  productionSpeed?: string | undefined;
  productionSpeedCost?: number | undefined;
  grafirOption?: string | undefined;
  grafirCost?: number | undefined;
  card: boolean;
  cardMsg?: string | undefined;
  price: number;
  ongkir: number;
  courier: string;
  photoUrl: string;
  photos?: string[] | undefined;
  paymentMethod: string;
};

export type AddReviewInput = {
  orderId?: string | undefined;
  userName: string;
  productName: string;
  rating: number;
  comment: string;
  photoUrl?: string | undefined;
};
