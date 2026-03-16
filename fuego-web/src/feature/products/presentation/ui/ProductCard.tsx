import Image from "next/image";
import Link from "next/link";
import { IProduct } from "../../domain/models";

interface Props {
  product: IProduct;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div
        className={`bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer`}
      >
        <div className="relative bg-gray-50 flex items-center justify-center h-44">
          <Image
            src={product.imageUrl || "/images/food-image.png"}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover group-hover:scale-105 transition-transform duration-300 w-full h-full"
          />
        </div>

        <div className="p-3">
          <h3 className=" text-sm text-primary font-semibold leading-snug mb-1 group-hover:underline">
            {product.name}
          </h3>
          <p className="text-sm font-bold text-gray-900">
            ${product.basePrice / 100}
          </p>
        </div>
      </div>
    </Link>
  );
}
