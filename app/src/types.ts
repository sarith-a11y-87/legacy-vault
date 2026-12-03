export type Category = "property" | "investments" | "business" | "collectibles";
export type Currency = "USD" | "LKR";

export type Asset = {
  id: number;
  name: string;
  category: Category;
  value: number;
  currency: Currency;
  heir: string;
};