export type Review = {
  id: string;
  orderId: string | null;
  userName: string;
  productName: string;
  rating: number;
  date: string;
  comment: string;
  photoUrl: string | null;
  verifiedBuyer: boolean;
};
