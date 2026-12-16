export type SessionUser = {
  id: number;
  name: string;
  email: string;
  walletBalance: number;
  role: string;
  avatarUrl?: string | null;
  adminPerms?: string[];
};

export type PlanDTO = {
  delivery?: string;
  hasSrv1?: boolean;
  hasSrv2?: boolean;
  hasSrv3?: boolean;
  id: number;
  label: string;
  price: number;
  available: boolean;
};

export type ProductDTO = {
  id: number;
  name: string;
  category: string;
  image: string;
  badge: string | null;
  setupVideoUrl?: string | null;
  apkFileUrl?: string | null;
  stockCount?: number;
  plans: PlanDTO[];
};

export type TopBuyerDTO = {
  id: number;
  name: string;
  orders: number;
  spent: number;
};
