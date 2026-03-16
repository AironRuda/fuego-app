import Image from "next/image";
import { IOrderItemPreview } from "@/feature/cart/domain/models";

interface Props {
  item: IOrderItemPreview;
  itemIndex?: number;
  onRemove: (itemIndex: number) => void;
  onUpdate: (itemIndex: number) => void;
  compact?: boolean;
}

export default function CartItemRow({
  item,
  itemIndex = 0,
  onRemove,
  onUpdate,
  compact = false,
}: Props) {
  const { quantity, customization, productName, itemTotal } = item;

  if (compact) {
    return (
      <div className="flex items-center gap-3 py-3">
        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-100">
          <Image
            src="/images/food-image.png"
            alt={productName}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {productName}
          </p>
          <p className="text-xs text-gray-500 truncate">
            {quantity + " " + customization.selectedProtein.name}
          </p>
        </div>
        <div className="text-sm font-semibold text-gray-900 shrink-0">
          ${itemTotal / 100}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4 py-4 border-b border-gray-100">
      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
        <Image
          src="/images/food-image.png"
          alt={productName}
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-gray-900">
          {productName}
          <span className="font-bold text-xl ml-4">x {quantity}</span>
        </p>
        <div className="grid grid-cols-3 items-center gap-2">
          <p className="text-xs text-gray-500">
            {customization.selectedProtein.name}
          </p>
          <div className="flex flex-col">
            {customization.selectedToppings.map((t) => (
              <p className="text-xs text-gray-500" key={t.id}>
                {t.name}
              </p>
            ))}
          </div>
          <div className="flex flex-col">
            {customization.selectedSalsas.map((s) => (
              <p className="text-xs text-gray-500" key={s.id}>
                {s.name}
              </p>
            ))}
          </div>
        </div>
        <button
          onClick={() => onUpdate(itemIndex)}
          className="text-xs text-primary mt-1 font-medium flex items-center gap-1 cursor-pointer hover:underline"
        >
          Edit
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="text-sm font-bold text-gray-900">
          ${itemTotal / 100}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onRemove(itemIndex)}
            className="p-1 text-gray-400 cursor-pointer hover:text-red-500 transition-colors"
            aria-label="Remove item"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
