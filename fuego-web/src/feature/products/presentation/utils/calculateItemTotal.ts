import { ICartItemCustomization } from "@/feature/cart/domain/models";
import { IProduct } from "@/feature/products/domain/models";

export const calculateItemTotal = (
  customization: ICartItemCustomization,
  quantity: number,
  product: IProduct,
) => {
  const proteinExtra = customization.selectedProtein?.extraPrice || 0;
  const toppingsExtra = customization.selectedToppings.reduce(
    (sum, t) => sum + t.extraPrice,
    0,
  );
  const salsasExtra = customization.selectedSalsas.reduce(
    (sum, s) => sum + s.extraPrice,
    0,
  );
  const unitPrice =
    product.basePrice + proteinExtra + toppingsExtra + salsasExtra;
  return unitPrice * quantity;
};
