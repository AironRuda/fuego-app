interface Props {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
}: Props) {
  return (
    <div className="flex items-center gap-3 border border-gray-300 rounded-full px-3 py-1.5">
      <button
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed font-bold text-lg leading-none"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="w-5 text-center text-sm font-semibold text-gray-900">
        {quantity}
      </span>
      <button
        onClick={() => onChange(quantity + 1)}
        className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-gray-900 font-bold text-lg leading-none"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
