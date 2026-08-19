export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  address: string;
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCustomerInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  address: string;
  notes: string;
}

export type UpdateCustomerInput =
  Partial<CreateCustomerInput>;
