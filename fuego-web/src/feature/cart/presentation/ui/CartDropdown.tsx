"use client";

import Link from "next/link";

import Image from "next/image";
import CartItemRow from "./CartItemRow";
import { useCartStore } from "../store/cartStore";
import { useGetOrderById } from "../hooks/useCart";
import { useOrderStore } from "../store/orderStore";

export default function CartDropdown() {
  const { closeDropdown } = useCartStore();
  const { orderId } = useOrderStore();
  const { order } = useGetOrderById(orderId);

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
      {!order ? (
        <div className="px-4 py-3 flex flex-col border-b border-gray-100">
          <button
            onClick={closeDropdown}
            className="p-1 cursor-pointer self-end hover:bg-gray-100 rounded-full transition-colors text-gray-500"
            aria-label="Close cart"
          >
            <Image
              src="/icons/close-icon.svg"
              alt="Close"
              width={20}
              height={20}
            />
          </button>
          <p className="text-sm text-gray-500">No items in cart</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Products</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={closeDropdown}
                className="p-1 cursor-pointer hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                aria-label="Close cart"
              >
                <Image
                  src="/icons/close-icon.svg"
                  alt="Close"
                  width={20}
                  height={20}
                />
              </button>
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto px-4 divide-y divide-gray-100">
            {order.items.length === 0 ? (
              <p className="text-sm text-gray-500 py-6 text-center">
                Your cart is empty
              </p>
            ) : (
              order.items.map((item, index) => (
                <CartItemRow
                  key={index}
                  item={item}
                  onRemove={() => {}}
                  onUpdate={() => {}}
                  compact
                />
              ))
            )}
          </div>
          {order.items.length > 0 && (
            <div className="px-4 py-3 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-gray-900">Subtotal</span>
                <span className="font-bold text-gray-900">
                  ${order.total / 100}
                </span>
              </div>
              <Link
                href="/cart"
                onClick={closeDropdown}
                className="block w-full bg-accent text-center py-3 rounded-full text-sm font-semibold text-white transition-colors"
              >
                View Cart
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}
