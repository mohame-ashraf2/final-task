import {
  inject,
  Injectable
} from "@angular/core";

import {
  HttpClient
} from "@angular/common/http";

import {
  Observable
} from "rxjs";

import {
  API_BASE_URL
} from "../api.config";

import type {
  ApiResponse
} from "../../models/api-response";

import type {
  Customer,
  CreateCustomerInput,
  UpdateCustomerInput
} from "../../models/customer";

@Injectable({
  providedIn: "root"
})
export class CustomerService {

  private readonly http =
    inject(HttpClient);

  private readonly url =
    `${API_BASE_URL}/customers`;

  getCustomers(): Observable<ApiResponse<Customer[]>> {
    return this.http.get<ApiResponse<Customer[]>>(
      this.url
    );
  }

  getCustomerById(
    id: string
  ): Observable<ApiResponse<Customer>> {
    return this.http.get<ApiResponse<Customer>>(
      `${this.url}/${id}`
    );
  }

  createCustomer(
    customer: CreateCustomerInput
  ): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(
      this.url,
      customer
    );
  }

  deleteCustomer(
    id: string
  ): Observable<{
    success: boolean;
    message: string;
  }> {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(
      `${this.url}/${id}`
    );
  }

  updateCustomer(
    id: string,
    updates: UpdateCustomerInput
  ): Observable<ApiResponse<Customer>> {
    return this.http.patch<ApiResponse<Customer>>(
      `${this.url}/${id}`,
      updates
    );
  }
}
