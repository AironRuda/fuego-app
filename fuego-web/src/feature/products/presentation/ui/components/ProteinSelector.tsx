import { IProteinOption } from "@/feature/products/domain/models";

interface Props {
  proteins: IProteinOption[];
  selected: IProteinOption | null;
  onChange: (protein: IProteinOption) => void;
}

export default function ProteinSelector({
  proteins,
  selected,
  onChange,
}: Props) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-base font-bold text-gray-900">Protein</h3>
        <span className="text-xs font-medium text-white bg-red-500 rounded-full px-2 py-0.5">
          Required
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3">Choose 1</p>
      <div className="space-y-2">
        {proteins.map((protein) => (
          <label
            key={protein.id}
            className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-colors ${
              selected?.id === protein.id
                ? "border-primary bg-orange-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="protein"
                value={protein.id}
                checked={selected?.id === protein.id}
                onChange={() => onChange(protein)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm font-medium text-gray-800">
                {protein.name}
              </span>
            </div>
            {protein.extraPrice > 0 && (
              <span className="text-sm text-gray-500">
                +${protein.extraPrice / 100}
              </span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
}
