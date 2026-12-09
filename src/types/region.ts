export type RegionItem = {
  code: string;
  name: string;
};

export type VillageItem = RegionItem & {
  postalCode: string | null;
};
