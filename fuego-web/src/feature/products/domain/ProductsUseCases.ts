import { IProductRepository } from "./repository";

export class ProductsUseCases {
  constructor(private repo: IProductRepository) {}

  async getAllProducts(category: string) {
    return await this.repo.getAllProducts(category);
  }

  async getProductById(id: string) {
    return await this.repo.getProductById(id);
  }
}
