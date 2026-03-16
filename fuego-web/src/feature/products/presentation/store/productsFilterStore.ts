import { create } from "zustand";
import { CategoryOptions } from "../../domain/models";

interface IProductsFilterStore {
  filter: CategoryOptions;
  setFilter: (value: CategoryOptions) => void;
}

export const useProductsFilterStore = create<IProductsFilterStore>((set) => ({
  filter: CategoryOptions.All,
  setFilter: (value: CategoryOptions) => set({ filter: value }),
}));
