import { brandName } from "./brandContent";

export const invoiceConfig = {
  sellerName: import.meta.env.VITE_SELLER_LEGAL_NAME || brandName,
  sellerAddress: import.meta.env.VITE_SELLER_ADDRESS || "",
  sellerState: import.meta.env.VITE_SELLER_STATE || "",
  sellerGstin: import.meta.env.VITE_SELLER_GSTIN || "",
  sellerEmail: import.meta.env.VITE_SELLER_EMAIL || "",
  defaultGstRate: Number(import.meta.env.VITE_DEFAULT_GST_RATE) || 12,
};
