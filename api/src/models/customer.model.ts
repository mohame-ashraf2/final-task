import {
  model,
  Schema
} from "mongoose";

export interface CustomerDocument {
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  address: string;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const customerSchema =
  new Schema<CustomerDocument>(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },

      email: {
        type: String,
        default: "",
        trim: true,
        lowercase: true
      },

      phone: {
        type: String,
        required: true,
        trim: true
      },

      company: {
        type: String,
        default: "",
        trim: true
      },

      city: {
        type: String,
        default: "",
        trim: true
      },

      address: {
        type: String,
        default: "",
        trim: true
      },

      notes: {
        type: String,
        default: "",
        trim: true
      }
    },

    {
      timestamps: true
    }
  );

export const Customer =
  model<CustomerDocument>(
    "Customer",
    customerSchema
  );
