import type { EngravingDesign } from "@/types/engraving";

export type AdminOrderLog = {
  time: string;
  lane: string;
  message: string;
};

export type AdminOrder = {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  street: string;
  benchmark: string;
  province: string;
  city: string;
  district: string;
  subdistrict: string;
  postalCode: string;
  courierNote: string;
  productName: string;
  variantColor: string;
  moment: string;
  customText: string;
  engraving: EngravingDesign | null;
  productionSpeed: string;
  productionSpeedCost: number;
  grafirOption: string;
  grafirCost: number;
  hasCard: boolean;
  cardMessage: string;
  price: number;
  ongkir: number;
  courier: string;
  total: number;
  status: string;
  orderedAt: string;
  photoUrl: string;
  draftUrl: string;
  previewVideoUrl: string;
  isNeedPreview: boolean;
  photos: string[];
  paymentMethod: string;
  driveFolder: string;
  sheetRow: number | null;
  revisionNotes: string[];
  hasReviewed: boolean;
  resi: string;
  midtransOrderId: string;
  midtransTransactionId: string;
  midtransTransactionStatus: string;
  midtransPaymentType: string;
  midtransPaidAt: string;
  logs: AdminOrderLog[];
};

export type AdminMetrics = {
  totalOrders: number;
  pendingPayment: number;
  paidOrders: number;
  totalRevenue: number;
  totalHpp: number;
  totalShipping: number;
  netProfit: number;
  incomingQueue: number;
  reviewQueue: number;
  workingQueue: number;
  statusCounts: Record<string, number>;
};

export type AdminOverview = {
  orders: AdminOrder[];
  metrics: AdminMetrics;
};
