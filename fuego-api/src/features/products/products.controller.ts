import { Request, Response } from "express";
import { ProductsService } from "./products.service";

export const ProductsController = {
  async getById(req: Request, res: Response) {
    const id = req.params.id as string;
    const product = await ProductsService.getById(id);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json(product);
  },

  async getProducts(req: Request, res: Response) {
    const category = req.query.category as string;
    const products = await ProductsService.getProducts(category);
    if (category && products.length === 0) {
      res.status(404).json({ message: "No products found for this category" });
      return;
    }
    res.json(products);
  },
};
