import { useQuery } from "@tanstack/react-query";
import { ProductsUseCases } from "../../domain/ProductsUseCases";
import { PrismaProductRepository } from "../../infrastructure/PrismaProductRepository";

const getProductsUseCase = new ProductsUseCases(new PrismaProductRepository());

export const useGetProducts = (category: string) => {
  const query = useQuery({
    queryKey: ["products", category],
    queryFn: () => getProductsUseCase.getAllProducts(category),
  });
  return {
    products: query.data || [],
    loading: query.isLoading,
    error: query.isError,
  };
};

export const useGetProductById = (id: string) => {
  const query = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductsUseCase.getProductById(id),
  });
  return {
    product: query.data,
    loading: query.isLoading,
    error: query.isError,
  };
};
