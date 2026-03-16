import { IProductRepository } from "../domain/repository";
import { IProduct } from "../domain/models";
import { PrismaRepository } from "@/feature/lib/prisma/repository";

export const apiRepository = new PrismaRepository();

const ProductsEndpoints = {
  getProducts: "/api/products",
  getProductById: "/api/products",
};

export class PrismaProductRepository implements IProductRepository {
  async getAllProducts(category: string): Promise<IProduct[]> {
    const response = await apiRepository.Get<IProduct[]>(
      `${ProductsEndpoints.getProducts}?category=${category}`,
    );
    return response;
  }

  async getProductById(id: string): Promise<IProduct> {
    const response = await apiRepository.Get<IProduct>(
      `${ProductsEndpoints.getProductById}/${id}`,
    );
    return response;
  }
}
