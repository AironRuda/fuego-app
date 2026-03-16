import Header from "./ui/layout/Header";
import FoodTypeFilter from "./ui/layout/FoodTypeFilter";
import ProductListContainer from "@/feature/products/presentation/ui/ProductListContainer";

export default function HomePage() {
  return (
    <>
      <Header />
      <FoodTypeFilter />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 mt-16">
        <ProductListContainer />
      </main>
    </>
  );
}
