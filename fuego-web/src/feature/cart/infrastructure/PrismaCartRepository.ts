import { PrismaRepository } from "@/feature/lib/prisma/repository";
import {
  ICartItem,
  IEditItemData,
  IGetOrderTimelineCriteria,
  IOrder,
  IOrderTimeline,
} from "../domain/models";
import { ICartRepository } from "../domain/repository";

export const apiRepository = new PrismaRepository();

const CartEndpoints = () => ({
  createOrder: "/api/orders",
  getOrderById: (orderId: string) => `/api/orders/${orderId}`,
  addProduct: (orderId: string) => `/api/orders/${orderId}/items`,
  editProduct: (orderId: string, itemIndex: number) =>
    `/api/orders/${orderId}/items/${itemIndex}`,
  removeItem: (orderId: string, itemIndex: number) =>
    `/api/orders/${orderId}/items/${itemIndex}`,
  placeOrder: (orderId: string) => `/api/orders/${orderId}/place`,
  getOrderTimeline: (criteria: IGetOrderTimelineCriteria) =>
    `/api/orders/${criteria.orderId}/timeline?page=${criteria.page}&pageSize=${criteria.pageSize}`,
});

export class PrismaCartRepository implements ICartRepository {
  async createOrder(): Promise<IOrder> {
    const response = await apiRepository.Post<IOrder>(
      CartEndpoints().createOrder,
    );
    if (!response) {
      throw new Error("Failed to create order");
    }
    return response;
  }

  async addToCart(item: ICartItem): Promise<IOrder> {
    const response = await apiRepository.Post<IOrder>(
      CartEndpoints().addProduct(item.orderId),
      item,
    );
    return response;
  }

  async editItem(editItemData: IEditItemData): Promise<IOrder> {
    const { orderId, itemIndex, input } = editItemData;
    const response = await apiRepository.Put<IOrder>(
      CartEndpoints().editProduct(orderId, itemIndex),
      { ...input },
    );
    return response;
  }

  async getOrderById(orderId: string | null): Promise<IOrder> {
    const response = await apiRepository.Get<IOrder>(
      CartEndpoints().getOrderById(orderId!),
    );
    return response;
  }

  async removeItem(orderId: string, itemIndex: number): Promise<IOrder> {
    const response = await apiRepository.Delete<IOrder>(
      CartEndpoints().removeItem(orderId, itemIndex),
      { itemIndex },
    );
    return response;
  }

  async placeOrder(orderId: string): Promise<IOrder> {
    const idempotencyKey = crypto.randomUUID();
    const response = await apiRepository.Post<IOrder>(
      CartEndpoints().placeOrder(orderId),
      {},
      { "Idempotency-Key": idempotencyKey },
    );
    return response;
  }

  async getOrderTimeline(
    criteria: IGetOrderTimelineCriteria,
  ): Promise<IOrderTimeline> {
    const response = await apiRepository.Get<IOrderTimeline>(
      CartEndpoints().getOrderTimeline(criteria),
    );
    return response;
  }
}
