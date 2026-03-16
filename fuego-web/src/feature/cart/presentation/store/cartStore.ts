import { create } from "zustand";
import { ICartUpdateItem } from "../../domain/models";

interface CartState {
  isDropdownOpen: boolean;
  totalItems: number;
  setTotalItems: (totalItems: number) => void;

  cartUpdateItem: ICartUpdateItem | null;
  setCartUpdateItem: (cartUpdateItem: ICartUpdateItem | null) => void;

  itemIndex: number | null;
  setItemIndex: (itemIndex: number | null) => void;
  openDropdown: () => void;
  closeDropdown: () => void;
}

export const useCartStore = create<CartState>()((set) => ({
  isDropdownOpen: false,
  totalItems: 0,
  setTotalItems: (totalItems: number) => set({ totalItems }),

  cartUpdateItem: null,
  setCartUpdateItem: (cartUpdateItem: ICartUpdateItem | null) =>
    set({ cartUpdateItem }),

  itemIndex: null,
  setItemIndex: (itemIndex: number | null) => set({ itemIndex }),
  openDropdown: () => set({ isDropdownOpen: true }),
  closeDropdown: () => set({ isDropdownOpen: false }),
}));
