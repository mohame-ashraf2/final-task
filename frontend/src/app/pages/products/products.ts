import {
  Component,
  inject,
  OnInit,
  signal
} from "@angular/core";

import { FormsModule } from "@angular/forms";

import { ProductService } from "../../core/services/product";

import type {
  Product,
  CreateProductInput
} from "../../models/product";

@Component({
  selector: "app-products",
  imports: [
    FormsModule
  ],
  templateUrl: "./products.html",
  styleUrl: "./products.css"
})
export class Products implements OnInit {

  private readonly productService =
    inject(ProductService);

  products =
    signal<Product[]>([]);

  loading =
    signal(false);

  message =
    signal("");

  editingProductId =
    signal<string | null>(null);

  form: CreateProductInput = {
    name: "",
    description: "",
    woodType: "",
    unit: "Meter",
    stock: 0,
    minStock: 5,
    price: 0,
    supplier: "",
    active: true
  };

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.loading.set(true);
    this.message.set("");

    this.productService
      .getProducts()
      .subscribe({

        next: (response) => {

          this.products.set(
            response.data
          );

          this.loading.set(false);
        },

        error: () => {

          this.message.set(
            "Could not load products"
          );

          this.loading.set(false);
        }
      });
  }

  resetForm(): void {

    this.form = {
      name: "",
      description: "",
      woodType: "",
      unit: "Meter",
      stock: 0,
      minStock: 5,
      price: 0,
      supplier: "",
      active: true
    };
  }

  saveProduct(): void {

    this.message.set("");

    const editingId =
      this.editingProductId();

    if (editingId) {

      this.productService
        .updateProduct(
          editingId,
          this.form
        )
        .subscribe({

          next: () => {

            this.message.set(
              "Product updated successfully"
            );

            this.cancelEdit();
            this.loadProducts();
          },

          error: () => {

            this.message.set(
              "Could not update product"
            );
          }
        });

      return;
    }

    this.productService
      .createProduct(
        this.form
      )
      .subscribe({

        next: () => {

          this.message.set(
            "Product created successfully"
          );

          this.resetForm();
          this.loadProducts();
        },

        error: () => {

          this.message.set(
            "Could not create product"
          );
        }
      });
  }

  deleteProduct(
    id: string
  ): void {

    const confirmed =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmed) {
      return;
    }

    this.productService
      .deleteProduct(id)
      .subscribe({

        next: () => {

          this.message.set(
            "Product deleted"
          );

          this.loadProducts();
        },

        error: () => {

          this.message.set(
            "Could not delete product"
          );
        }
      });
  }

  startEdit(
    product: Product
  ): void {

    this.editingProductId.set(
      product._id
    );

    this.form = {
      name: product.name,
      description: product.description,
      woodType: product.woodType,
      unit: product.unit,
      stock: product.stock,
      minStock: product.minStock,
      price: product.price,
      supplier: product.supplier,
      active: product.active
    };
  }

  cancelEdit(): void {

    this.editingProductId.set(
      null
    );

    this.resetForm();
  }
}
