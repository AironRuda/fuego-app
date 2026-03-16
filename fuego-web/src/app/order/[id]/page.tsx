import OrderContainer from "@/feature/cart/presentation/ui/OrderContainer";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderPage({ params }: Props) {
  const { id } = await params;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label="flame">
                🔥
              </span>
              <span className="text-xl text-primary font-extrabold tracking-tight">
                Fuego
              </span>
            </Link>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 mt-24 pb-16">
        <OrderContainer orderId={id} />
      </main>
    </>
  );
}
