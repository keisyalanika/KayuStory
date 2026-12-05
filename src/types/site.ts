export type Courier = {
  id: string;
  name: string;
  est: string;
  price: number;
};

export type ProductionSpeed = {
  id: string;
  label: string;
  cost: number;
};

export type GrafirOption = {
  id: string;
  label: string;
  cost: number;
};

export type Studio = {
  city: string;
  workshop: string;
  whatsapp: string;
  hours: string;
};

export type InstagramPreview = {
  handle: string;
  profileUrl: string;
  reelUrl: string;
  image: string;
  video: string;
  caption: string;
  likedBy: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
};

export type NavItem = {
  label: string;
  href: string;
};
