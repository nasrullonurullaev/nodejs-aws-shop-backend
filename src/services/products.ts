import products from "../data/products.json";
import { Product } from "../models/product";

const productList = products as Product[];

export function getProducts(): Product[] {
  return productList;
}

export function getProductById(productId: string): Product | undefined {
  return productList.find((product) => product.id === productId);
}
