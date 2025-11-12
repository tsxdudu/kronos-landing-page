export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  oldPrice: string;
  diamonds: number;
  image: string;
  badge: string | null;
  badgeColor: string | null;
  paymentLink: string;
}
