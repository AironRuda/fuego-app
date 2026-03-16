"use client";

import { useGetProducts } from "@/feature/products/presentation/hooks/useProduct";
import ProductsGridLoader from "./ProductsGridLoader";
import { useProductsFilterStore } from "../store/productsFilterStore";
import ProductCard from "./ProductCard";

export default function ProductListContainer() {
  const { filter } = useProductsFilterStore();
  const { products, loading } = useGetProducts(filter);

  if (loading) {
    return <ProductsGridLoader />;
  }

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
