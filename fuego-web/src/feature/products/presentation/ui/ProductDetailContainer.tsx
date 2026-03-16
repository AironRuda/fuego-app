"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ProductDetailNotFound from "./components/ProductDetailNotFound";
import ProductDetailLoader from "./components/ProductDetailLoader";
import { useGetProductById } from "../hooks/useProduct";
import QuantitySelector from "./components/QuantitySelector";
import ProteinSelector from "./components/ProteinSelector";
import ToppingSelector from "./components/ToppingSelector";
import SalsaSelector from "./components/SalsaSelector";
import { ICartItemCustomization } from "@/feature/cart/domain/models";
import { calculateItemTotal } from "../utils/calculateItemTotal";
import {
  useAddToCart,
  useCreateOrder,
  useEditItem,
} from "@/feature/cart/presentation/hooks/useCart";
import { useOrderStore } from "@/feature/cart/presentation/store/orderStore";
import { useCartStore } from "@/feature/cart/presentation/store/cartStore";

interface Props {
  productId: string;
}

export default function ProductDetailContainer({ productId }: Props) {
  const { createOrder } = useCreateOrder();

  const { openDropdown, cartUpdateItem, setCartUpdateItem } = useCartStore();

  const { product, loading, error } = useGetProductById(productId);

  const { orderId, setOrderId } = useOrderStore();

  const { addToCart } = useAddToCart();
  const { editItem } = useEditItem();

  const router = useRouter();

  const [isEditMode] = useState(!!cartUpdateItem);

  const [quantity, setQuantity] = useState(cartUpdateItem?.quantity ?? 1);
  const [cartItem, setCartItem] = useState<ICartItemCustomization>(
    cartUpdateItem?.customization ?? {
      selectedProtein: null,
      selectedToppings: [],
      selectedSalsas: [],
    },
  );

  const [itemIndex] = useState<number | null>(
    cartUpdateItem?.itemIndex ?? null,
  );

  useEffect(() => {
    return () => {
      setCartUpdateItem(null);
    };
  }, []);

  if (loading) {
    return <ProductDetailLoader />;
  }

  if (error || !product) {
    return <ProductDetailNotFound />;
  }

  const dynamicTotal = cartItem.selectedProtein
    ? calculateItemTotal(cartItem, quantity, product)
    : product.basePrice * quantity;

  const handleAddToCart = async () => {
    if (!cartItem.selectedProtein) return;
    try {
      const resolvedOrderId = orderId ?? (await createOrder()).id;
      await addToCart({
        orderId: resolvedOrderId,
        productId: product.id,
        quantity,
        customization: cartItem,
      });
      setOrderId(resolvedOrderId);
      openDropdown();
      router.push("/");
    } catch (error) {}
  };

  const handleEditItem = async () => {
    if (!cartItem.selectedProtein) return;

    try {
      await editItem({
        orderId: orderId!,
        itemIndex: itemIndex!,
        input: {
          productId: product.id,
          quantity,
          customization: cartItem,
        },
      });
      router.push("/cart");
    } catch (error) {}
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden bg-gray-100">
            <Image
              src={product.imageUrl || "/images/food-image.png"}
              alt={product.name}
              fill
            />
          </div>
          <div className="hidden md:flex items-center justify-between mt-6 gap-4">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <span className="text-xl font-extrabold text-gray-900">
              ${dynamicTotal / 100}
            </span>
          </div>

          <button
            onClick={isEditMode ? handleEditItem : handleAddToCart}
            disabled={!cartItem.selectedProtein}
            className="hidden md:block w-full mt-4 py-4 rounded-full text-sm font-semibold bg-primary text-white transition-colors  disabled:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEditMode
              ? "Edit Item"
              : cartItem.selectedProtein
                ? "Add to Cart"
                : "Select a Protein to Continue"}
          </button>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            {product.name}
          </h1>
          <p className="text-xl font-bold text-gray-700 mt-1">
            ${product.basePrice / 100}
          </p>
          <p className="text-sm text-gray-500 mt-3 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-8 space-y-8">
            <h2 className="text-xl font-extrabold text-gray-900">
              Customize Your Order
            </h2>

            <ProteinSelector
              proteins={product.proteins}
              selected={cartItem.selectedProtein}
              onChange={(protein) =>
                setCartItem({ ...cartItem, selectedProtein: protein })
              }
            />

            <div className="border-t border-gray-100 pt-6">
              <ToppingSelector
                toppings={product.toppings}
                selected={cartItem.selectedToppings}
                onChange={(toppings) =>
                  setCartItem({ ...cartItem, selectedToppings: toppings })
                }
              />
            </div>

            <div className="border-t border-gray-100 pt-6">
              <SalsaSelector
                salsas={product.salsas}
                selected={cartItem.selectedSalsas}
                onChange={(salsas) =>
                  setCartItem({ ...cartItem, selectedSalsas: salsas })
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-3">
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
        <span className="text-base font-extrabold text-gray-900">
          ${dynamicTotal.toFixed(2)}
        </span>
        <button
          onClick={isEditMode ? handleEditItem : handleAddToCart}
          disabled={!cartItem.selectedProtein}
          className="flex-1 py-3 rounded-full text-sm font-semibold text-white transition-colors disabled:opacity-50"
          style={{
            backgroundColor: cartItem.selectedProtein ? "#F4A261" : "#d1d5db",
          }}
        >
          {isEditMode ? "Edit Item" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
