import {
  ICartItem,
  IEditItemData,
  IGetOrderTimelineCriteria,
  IOrder,
  IOrderTimeline,
} from "./models";

export interface ICartRepository {
  createOrder(): Promise<IOrder>;

  addToCart(item: ICartItem): Promise<IOrder>;
  removeItem(orderId: string, itemIndex: number): Promise<IOrder>;
  editItem(editItemData: IEditItemData): Promise<IOrder>;

  getOrderById(orderId: string | null): Promise<IOrder>;
  placeOrder(orderId: string): Promise<IOrder>;
  getOrderTimeline(
    criteria: IGetOrderTimelineCriteria,
  ): Promise<IOrderTimeline>;
}
