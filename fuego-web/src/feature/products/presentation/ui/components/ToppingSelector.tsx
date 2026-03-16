import { IToppingOption } from "@/feature/products/domain/models";

interface Props {
  toppings: IToppingOption[];
  selected: IToppingOption[];
  onChange: (toppings: IToppingOption[]) => void;
}

export default function ToppingSelector({
  toppings,
  selected,
  onChange,
}: Props) {
  const isSelected = (topping: IToppingOption) =>
    selected.some((t) => t.id === topping.id);

  const toggle = (topping: IToppingOption) => {
    if (isSelected(topping)) {
      onChange(selected.filter((t) => t.id !== topping.id));
    } else {
      onChange([...selected, topping]);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold text-gray-900">Toppings</h3>
        <span className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-2 py-0.5">
          Optional
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3">Choose as many as you like</p>
      <div className="flex flex-wrap gap-2">
        {toppings.map((topping) => {
          const active = isSelected(topping);
          return (
            <button
              key={topping.id}
              type="button"
              onClick={() => toggle(topping)}
              className={`flex items-center gap-1.5 px-3 py-1.5 cursor-pointer rounded-full border text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
              }`}
            >
              {topping.name}
              {topping.extraPrice > 0 && (
                <span
                  className={`text-xs ${active ? "text-orange-200" : "text-gray-400"}`}
                >
                  +${topping.extraPrice / 100}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
