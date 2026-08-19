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
  Product,
  CreateProductInput,
  UpdateProductInput
} from "../../models/product";

@Injectable({
  providedIn: "root"
})
export class ProductService {

  private readonly http =
    inject(HttpClient);

  private readonly url =
    `${API_BASE_URL}/products`;

  getProducts(): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(
      this.url
    );
  }

  getProductById(
    id: string
  ): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(
      `${this.url}/${id}`
    );
  }

  createProduct(
    product: CreateProductInput
  ): Observable<ApiResponse<Product>> {
    return this.http.post<ApiResponse<Product>>(
      this.url,
      product
    );
  }

  deleteProduct(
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

  updateProduct(
    id: string,
    updates: UpdateProductInput
  ): Observable<ApiResponse<Product>> {
    return this.http.patch<ApiResponse<Product>>(
      `${this.url}/${id}`,
      updates
    );
  }
}
