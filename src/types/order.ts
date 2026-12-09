export type OrderLog = {
  time: string;
  lane: string;
  message: string;
};

export type TrackedOrder = {
  id: string;
  customerName: string;
  productName: string;
  status: string;
  total: number;
  courier: string;
  resi: string | null;
  orderedAt: string;
  logs: OrderLog[];
};

export type CheckoutShipping = {
  name: string;
  phone: string;
  street: string;
  benchmark: string;
  province: string;
  provinceCode: string;
  city: string;
  cityCode: string;
  district: string;
  districtCode: string;
  subdistrict: string;
  subdistrictCode: string;
  postalCode: string;
  courierNote: string;
};

export type PendingOrder = {
  code: string;
  total: number;
  productName: string;
  paymentMethod: string;
  status: string;
  productId?: number;
  transactionStatus?: string;
  productImageUrl?: string;
  subtotal?: number;
  variantColor?: string;
};

export type OrderHistoryItem = {
  code: string;
  productName: string;
  total: number;
  createdAt: string;
  phone?: string;
};

export type HistoryOrder = {
  id: string;
  productName: string;
  status: string;
  total: number;
  courier: string;
  resi: string | null;
  orderedAt: string;
  photoUrl: string;
  paymentMethod: string;
  previewVideoUrl: string;
  logs: OrderLog[];
};
