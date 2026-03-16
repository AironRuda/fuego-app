import { IProduct } from "./models";

export interface IProductRepository {
  getAllProducts(category: string): Promise<IProduct[]>;
  getProductById(id: string): Promise<IProduct>;
}
