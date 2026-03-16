"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/feature/cart/presentation/store/cartStore";
import CartDropdown from "@/feature/cart/presentation/ui/CartDropdown";
import { useOrderStore } from "@/feature/cart/presentation/store/orderStore";
import { useGetOrderById } from "@/feature/cart/presentation/hooks/useCart";
import { useEffect } from "react";

export default function Header() {
  const {
    totalItems,
    isDropdownOpen,
    openDropdown,
    closeDropdown,
    setTotalItems,
  } = useCartStore();

  const { orderId } = useOrderStore();
  const { order } = useGetOrderById(orderId);

  useEffect(() => {
    if (!orderId || !order) {
      setTotalItems(0);
      return;
    }
    const totalItems = order.items.reduce(
      (acc, item) => acc + item.quantity,
      0,
    );
    setTotalItems(totalItems);
  }, [order]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="flame">
              🔥
            </span>
            <span className="text-xl text-primary font-extrabold tracking-tight">
              Fuego
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={isDropdownOpen ? closeDropdown : openDropdown}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              aria-label="Open cart"
            >
              <Image
                src="/icons/cart-icon.svg"
                alt="Cart"
                width={28}
                height={28}
              />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>
            {isDropdownOpen && <CartDropdown />}
          </div>
        </div>
      </div>
    </header>
  );
}
