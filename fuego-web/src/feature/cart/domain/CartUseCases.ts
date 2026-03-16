import {
  ICartItem,
  IEditItemData,
  IGetOrderTimelineCriteria,
  IOrder,
  IOrderTimeline,
} from "./models";
import { ICartRepository } from "./repository";

export class CartUseCases {
  constructor(private repo: ICartRepository) {}

  async createOrder(): Promise<IOrder> {
    return await this.repo.createOrder();
  }

  async addToCart(item: ICartItem): Promise<IOrder> {
    return await this.repo.addToCart(item);
  }

  async editItem(editItemData: IEditItemData): Promise<IOrder> {
    return await this.repo.editItem(editItemData);
  }

  async getOrderById(orderId: string | null): Promise<IOrder> {
    if (!orderId) {
      throw new Error("Order ID is required");
    }
    return await this.repo.getOrderById(orderId);
  }

  async removeItem(orderId: string, itemIndex: number): Promise<IOrder> {
    return await this.repo.removeItem(orderId, itemIndex);
  }

  async placeOrder(orderId: string): Promise<IOrder> {
    return await this.repo.placeOrder(orderId);
  }

  async getOrderTimeline(
    criteria: IGetOrderTimelineCriteria,
  ): Promise<IOrderTimeline> {
    return await this.repo.getOrderTimeline(criteria);
  }
}
