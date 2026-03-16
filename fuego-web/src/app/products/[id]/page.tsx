import Header from "@/app/ui/layout/Header";
import ProductDetailContainer from "@/feature/products/presentation/ui/ProductDetailContainer";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-16 mt-16">
        <ProductDetailContainer productId={id} />
      </main>
    </>
  );
}
