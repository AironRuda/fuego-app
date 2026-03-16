import Image from "next/image";
import { IOrder } from "../../domain/models";
import { usePlaceOrder } from "../hooks/useCart";
import { useOrderStore } from "../store/orderStore";
import { useRouter } from "next/navigation";

interface Props {
  order: IOrder;
}

export default function OrderSummary({ order }: Props) {
  const router = useRouter();
  const { orderId, setOrderId } = useOrderStore();

  const { placeOrder } = usePlaceOrder();
  const handlePlaceOrder = async () => {
    try {
      await placeOrder(orderId!);
      router.push(`/order/${orderId}`);
      setOrderId(null);
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border border-gray-200 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
        <div className="flex items-center gap-3">
          <Image src="/icons/tag-icon.svg" alt="tag" width={20} height={20} />
          <span className="text-sm font-medium text-gray-800">
            Discounts &amp; Promotions
          </span>
        </div>
        <Image
          src="/icons/right-chevron-icon.svg"
          alt="right chevron"
          width={20}
          height={20}
        />
      </div>

      <div className="border border-gray-200 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Subtotal</span>
          <span className="text-sm font-medium text-gray-900">
            ${order.subtotal / 100}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Tax (10%)</span>
          <span className="text-sm font-medium text-gray-900">
            ${order.tax / 100}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Service Fee</span>
          <span className="text-sm font-medium text-gray-900">
            ${order.serviceFee / 100}
          </span>
        </div>
        <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
          <span className="font-bold text-gray-900">Total</span>
          <span className="text-xl font-extrabold text-gray-900">
            ${order.total / 100}
          </span>
        </div>
      </div>
      <button
        className="w-full py-4 rounded-full cursor-pointer bg-accent hover:bg-accent-hover text-sm font-semibold text-white transition-colors"
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>
    </div>
  );
}
