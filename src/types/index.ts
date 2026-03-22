export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  currency: string;
  endpoint: string;
  category: string;
  isActive: boolean;
}

export interface Transaction {
  transactionId: string;
  serviceId: string;
  amount: string;
  currency: string;
  payerAddress: string;
  recipientAddress: string;
  mppReceipt?: string;
  status: "pending" | "completed" | "failed";
  treasuryAction?: "pending_conversion" | "converted_to_usx" | "deposited_to_vault" | "failed";
  createdAt: number;
}

export interface TreasuryState {
  walletAddress: string;
  usdcBalance: string;
  usxBalance: string;
  eusxBalance: string;
  eusxPriceInUsx: string;
  totalYieldEarned: string;
  lastUpdated?: number;
}
