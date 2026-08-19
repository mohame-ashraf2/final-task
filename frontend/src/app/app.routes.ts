import {
  Routes
} from "@angular/router";

import {
  Products
} from "./pages/products/products";

import {
  Customers
} from "./pages/customers/customers";

export const routes: Routes = [

  {
    path: "",
    redirectTo: "products",
    pathMatch: "full"
  },

  {
    path: "products",
    component: Products
  },

  {
    path: "customers",
    component: Customers
  },

  {
    path: "**",
    redirectTo: "products"
  }
];
