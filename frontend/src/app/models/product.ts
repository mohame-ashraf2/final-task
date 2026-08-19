export type WoodUnit =
  | "Meter"
  | "Square Meter"
  | "Cubic Meter"
  | "Piece";

export interface Product {
  _id: string;
  name: string;
  description: string;
  woodType: string;
  unit: WoodUnit;
  stock: number;
  minStock: number;
  price: number;
  supplier: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductInput {
  name: string;
  description: string;
  woodType: string;
  unit: WoodUnit;
  stock: number;
  minStock: number;
  price: number;
  supplier: string;
  active: boolean;
}

export type UpdateProductInput =
  Partial<CreateProductInput>;
