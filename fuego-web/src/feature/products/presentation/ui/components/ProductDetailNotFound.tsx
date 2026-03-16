import { useRouter } from "next/navigation";

export default function ProductDetailNotFound() {
  const router = useRouter();
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 text-center">
      <p className="text-xl font-bold text-gray-700">Product not found</p>
      <button
        onClick={() => router.back()}
        className="mt-4 text-2xl text-primary font-bold cursor-pointer hover:underline"
      >
        ← Go back
      </button>
    </div>
  );
}
