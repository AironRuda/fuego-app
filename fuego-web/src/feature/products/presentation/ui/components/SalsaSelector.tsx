import { ISalsaOption } from "@/feature/products/domain/models";

const SPICE_ICONS: Record<ISalsaOption["spiceLevel"], string> = {
  mild: "🌶",
  medium: "🌶🌶",
  hot: "🌶🌶🌶",
  "extra-hot": "🌶🌶🌶🌶",
};

const SPICE_LABELS: Record<ISalsaOption["spiceLevel"], string> = {
  mild: "Mild",
  medium: "Medium",
  hot: "Hot",
  "extra-hot": "Extra Hot",
};

interface Props {
  salsas: ISalsaOption[];
  selected: ISalsaOption[];
  onChange: (salsas: ISalsaOption[]) => void;
}

export default function SalsaSelector({ salsas, selected, onChange }: Props) {
  const isSelected = (salsa: ISalsaOption) =>
    selected.some((s) => s.id === salsa.id);

  const toggle = (salsa: ISalsaOption) => {
    if (isSelected(salsa)) {
      onChange(selected.filter((s) => s.id !== salsa.id));
    } else {
      onChange([...selected, salsa]);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold text-gray-900">Salsas</h3>
        <span className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-2 py-0.5">
          Optional
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3">Choose as many as you like</p>
      <div className="space-y-2">
        {salsas.map((salsa) => {
          const active = isSelected(salsa);
          return (
            <label
              key={salsa.id}
              className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-colors ${
                active
                  ? "border-primary bg-orange-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggle(salsa)}
                  className="w-4 h-4 accent-accent"
                />
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {salsa.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {SPICE_ICONS[salsa.spiceLevel]}{" "}
                    <span>{SPICE_LABELS[salsa.spiceLevel]}</span>
                  </p>
                </div>
              </div>
              {salsa.extraPrice > 0 && (
                <span className="text-sm text-gray-500">
                  +${salsa.extraPrice / 100}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}
