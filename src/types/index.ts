// src/types/index.ts
export interface User {
  id: string;
  email: string;
  displayName?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  priceId: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  priceId: string;
  features: string[];
}
