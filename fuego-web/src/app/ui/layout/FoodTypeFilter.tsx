"use client";

import { CategoryOptions } from "@/feature/products/domain/models";
import { useProductsFilterStore } from "@/feature/products/presentation/store/productsFilterStore";

const CATEGORIES = Object.values(CategoryOptions);

export default function FoodTypeFilter() {
  const { filter, setFilter } = useProductsFilterStore();

  return (
    <nav className="sticky top-16 z-40 flex items-center bg-white">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-hide">
        <ul className="flex gap-0 min-w-max">
          {CATEGORIES.map((category) => {
            const isActive = filter === category;
            return (
              <li key={category}>
                <button
                  onClick={() => setFilter(category)}
                  className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                  }`}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
