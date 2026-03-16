import CartContainer from "@/feature/cart/presentation/ui/CartContainer";
import Header from "../ui/layout/Header";

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 mt-24 pb-16">
        <CartContainer />
      </main>
    </>
  );
}
