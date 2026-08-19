import type {
  Request,
  Response
} from "express";

import {
  Product
} from "../models/product.model";

// Create a new product
export async function createProduct(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const product =
      await Product.create(
        request.body
      );

    response.status(201).json({
      success: true,
      data: product
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not create product"
    });

  }
}

// Get all products
export async function getProducts(
  _request: Request,
  response: Response
): Promise<void> {

  try {

    const products =
      await Product
        .find()
        .sort({
          createdAt: -1
        });

    response.json({
      success: true,
      count: products.length,
      data: products
    });

  } catch {

    response.status(500).json({
      success: false,
      message: "Could not load products"
    });

  }
}

// Get a single product by id
export async function getProductById(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const product =
      await Product.findById(
        request.params.id
      );

    if (!product) {

      response.status(404).json({
        success: false,
        message: "Product not found"
      });

      return;
    }

    response.json({
      success: true,
      data: product
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid product id"
    });

  }
}

// Update a product by id
export async function updateProduct(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const product =
      await Product.findByIdAndUpdate(
        request.params.id,
        request.body,
        {
          new: true,
          runValidators: true
        }
      );

    if (!product) {

      response.status(404).json({
        success: false,
        message: "Product not found"
      });

      return;
    }

    response.json({
      success: true,
      data: product
    });

  } catch (error) {

    response.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update product"
    });

  }
}

// Delete a product by id
export async function deleteProduct(
  request: Request,
  response: Response
): Promise<void> {

  try {

    const product =
      await Product.findByIdAndDelete(
        request.params.id
      );

    if (!product) {

      response.status(404).json({
        success: false,
        message: "Product not found"
      });

      return;
    }

    response.json({
      success: true,
      message: "Product deleted"
    });

  } catch {

    response.status(400).json({
      success: false,
      message: "Invalid product id"
    });

  }
}
