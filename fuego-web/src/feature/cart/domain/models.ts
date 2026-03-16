import {
  IProteinOption,
  IToppingOption,
  ISalsaOption,
} from "@/feature/products/domain/models";

export interface ICartItemCustomization {
  selectedProtein: IProteinOption | null;
  selectedToppings: IToppingOption[];
  selectedSalsas: ISalsaOption[];
}

export interface ICartUpdateItem {
  itemIndex: number;
  quantity: number;
  customization: ICartItemCustomization;
}

export interface IEditItemData {
  orderId: string;
  itemIndex: number;
  input: {
    productId: string;
    quantity: number;
    customization: ICartItemCustomization;
  };
}

export interface ICartItem {
  orderId: string;
  productId: string;
  quantity: number;
  customization: ICartItemCustomization;
}

export interface IOrderItemPreview {
  productId: string;
  productName: string;
  basePrice: number;
  quantity: number;
  customization: {
    selectedProtein: IProteinOption;
    selectedToppings: IToppingOption[];
    selectedSalsas: ISalsaOption[];
  };
  itemTotal: number;
}

export interface IOrder {
  items: IOrderItemPreview[];
  id: string;
  correlationId: string;
  status: string;
  userId: string;
  subtotal: number;
  tax: number;
  serviceFee: number;
  total: number;
  idempotencyKey: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface IGetOrderTimelineCriteria {
  orderId: string;
  page: number;
  pageSize: number;
}

export interface IOrderEvent {
  id: string;
  eventId: string;
  orderId: string;
  correlationId: string;
  userId: string;
  type: string;
  source: string;
  payload: any;
  timestamp: string;
}

export interface IOrderTimeline {
  data: IOrderEvent[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
