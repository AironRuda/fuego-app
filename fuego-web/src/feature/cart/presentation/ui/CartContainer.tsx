"use client";

import { useGetOrderById, useRemoveItem } from "../hooks/useCart";
import { useOrderStore } from "../store/orderStore";
import CartItemRow from "./CartItemRow";
import OrderSummary from "./OrderSummary";
import { useCartStore } from "../store/cartStore";
import { useRouter } from "next/navigation";

export default function CartContainer() {
  const { orderId } = useOrderStore();
  const { setCartUpdateItem } = useCartStore();

  const router = useRouter();

  const { order } = useGetOrderById(orderId);
  const { removeItem } = useRemoveItem();

  const handleRemoveItem = (itemIndex: number) => {
    removeItem({ orderId: orderId!, itemIndex });
  };

  const handleUpdateItem = (itemIndex: number) => {
    setCartUpdateItem({
      itemIndex,
      quantity: order?.items[itemIndex].quantity || 0,
      customization: order?.items[itemIndex].customization || {
        selectedProtein: null,
        selectedToppings: [],
        selectedSalsas: [],
      },
    });
    router.push(`/products/${order?.items[itemIndex].productId}`);
  };

  if (!order) {
    return (
      <div>
        <p>Carrito vacio</p>
      </div>
    );
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Order</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-base font-bold text-gray-900">Products</h2>

          <div>
            {order.items.map((item, itemIndex) => (
              <CartItemRow
                key={itemIndex}
                item={item}
                itemIndex={itemIndex}
                onRemove={() => handleRemoveItem(itemIndex)}
                onUpdate={() => handleUpdateItem(itemIndex)}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <OrderSummary order={order} />
        </div>
      </div>
    </div>
  );
}
