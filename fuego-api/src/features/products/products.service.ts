import { prisma } from "../../lib/prisma";

export const ProductsService = {
  getById(id: string) {
    return prisma.product.findUnique({ where: { id } });
  },

  getProducts(category: string) {
    return prisma.product.findMany({
      where: !category || category === "All" ? {} : { category },
      orderBy: { createdAt: "asc" },
    });
  },
};
