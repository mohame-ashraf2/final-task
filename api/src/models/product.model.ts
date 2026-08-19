import {
  model,
  Schema
} from "mongoose";

export type WoodUnit =
  | "Meter"
  | "Square Meter"
  | "Cubic Meter"
  | "Piece";

export interface ProductDocument {
  name: string;
  description: string;
  woodType: string;
  unit: WoodUnit;
  stock: number;
  minStock: number;
  price: number;
  supplier: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema =
  new Schema<ProductDocument>(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },

      description: {
        type: String,
        default: "",
        trim: true
      },

      woodType: {
        type: String,
        required: true,
        trim: true
      },

      unit: {
        type: String,
        enum: [
          "Meter",
          "Square Meter",
          "Cubic Meter",
          "Piece"
        ],
        required: true
      },

      stock: {
        type: Number,
        required: true,
        min: 0
      },

      minStock: {
        type: Number,
        required: true,
        min: 0,
        default: 5
      },

      price: {
        type: Number,
        required: true,
        min: 0
      },

      supplier: {
        type: String,
        default: "",
        trim: true
      },

      active: {
        type: Boolean,
        default: true
      }
    },

    {
      timestamps: true
    }
  );

export const Product =
  model<ProductDocument>(
    "Product",
    productSchema
  );
