import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IOrderStore {
  orderId: string | null;
  setOrderId: (orderId: string | null) => void;
}

export const useOrderStore = create(
  persist<IOrderStore>(
    (set) => ({
      orderId: null,
      setOrderId: (value: string | null) => set({ orderId: value }),
    }),
    {
      name: "order-store",
    },
  ),
);
