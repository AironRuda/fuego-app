import { prisma } from "../../lib/prisma";
import { Order, OrderEvent, OrderStatus } from "@prisma/client";

export interface AddItemInput {
  productId: string;
  quantity: number;
  customization: {
    selectedProtein: { id: string; name: string; extraPrice: number } | null;
    selectedToppings: { id: string; name: string; extraPrice: number }[];
    selectedSalsas: {
      id: string;
      name: string;
      spiceLevel: string;
      extraPrice: number;
    }[];
  };
}

function calculateItemTotal(
  basePrice: number,
  quantity: number,
  customization: AddItemInput["customization"],
): number {
  const proteinExtra = customization.selectedProtein?.extraPrice ?? 0;
  const toppingsExtra = customization.selectedToppings.reduce(
    (sum, t) => sum + t.extraPrice,
    0,
  );
  const salsasExtra = customization.selectedSalsas.reduce(
    (sum, s) => sum + s.extraPrice,
    0,
  );
  return (basePrice + proteinExtra + toppingsExtra + salsasExtra) * quantity;
}

async function calculateOrderTotals(items: { itemTotal: number }[]) {
  const config = await prisma.pricingConfig.findFirst();
  if (!config) throw new Error("PricingConfig not found in database");

  const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);
  const tax = Math.round(subtotal * config.taxRate);
  const serviceFee = items.length > 0 ? config.serviceFee : 0;
  const total = subtotal + tax + serviceFee;

  return { subtotal, tax, serviceFee, total };
}

export const OrdersService = {
  async createOrder(): Promise<Order> {
    const existing = await prisma.order.findFirst({
      where: { userId: "mock-user-001", status: OrderStatus.DRAFT },
    });

    if (existing) return existing;

    const order = await prisma.order.create({ data: {} });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "ORDER_CREATED",
        payload: { from: null, to: OrderStatus.DRAFT },
      },
    });

    return order;
  },

  async addItem(orderId: string, input: AddItemInput): Promise<Order> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found");

    if (order.status !== OrderStatus.DRAFT) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: {
            reason: "Order is not in DRAFT status",
            currentStatus: order.status,
          },
        },
      });
      throw new Error("Order is not in DRAFT status");
    }

    const product = await prisma.product.findUnique({
      where: { id: input.productId },
    });

    if (!product) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: { reason: "Product not found", productId: input.productId },
        },
      });
      throw new Error("Product not found");
    }

    const itemTotal = calculateItemTotal(
      product.basePrice,
      input.quantity,
      input.customization,
    );

    const newItem = {
      productId: product.id,
      productName: product.name,
      basePrice: product.basePrice,
      quantity: input.quantity,
      customization: input.customization,
      itemTotal,
    };

    const updatedItems = [...order.items, newItem];
    const totals = await calculateOrderTotals(updatedItems);

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "PRICING_CALCULATED",
        payload: {
          subtotal: totals.subtotal,
          tax: totals.tax,
          serviceFee: totals.serviceFee,
          total: totals.total,
        },
      },
    });

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { items: updatedItems, ...totals },
    });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "CART_ITEM_ADDED",
        payload: { item: newItem, totals },
      },
    });

    return updatedOrder;
  },

  async updateItem(
    orderId: string,
    itemIndex: number,
    input: AddItemInput,
  ): Promise<Order> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found");

    if (order.status !== OrderStatus.DRAFT) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: {
            reason: "Order is not in DRAFT status",
            currentStatus: order.status,
          },
        },
      });
      throw new Error("Order is not in DRAFT status");
    }

    if (itemIndex < 0 || itemIndex >= order.items.length) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: {
            reason: "Item not found",
            itemIndex,
            totalItems: order.items.length,
          },
        },
      });
      throw new Error("Item not found");
    }

    const product = await prisma.product.findUnique({
      where: { id: input.productId },
    });

    if (!product) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: { reason: "Product not found", productId: input.productId },
        },
      });
      throw new Error("Product not found");
    }

    const itemTotal = calculateItemTotal(
      product.basePrice,
      input.quantity,
      input.customization,
    );

    const updatedItem = {
      productId: product.id,
      productName: product.name,
      basePrice: product.basePrice,
      quantity: input.quantity,
      customization: input.customization,
      itemTotal,
    };

    const updatedItems = [...order.items];
    const previousItem = updatedItems[itemIndex];
    updatedItems[itemIndex] = updatedItem;
    const totals = await calculateOrderTotals(updatedItems);
    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "PRICING_CALCULATED",
        payload: {
          subtotal: totals.subtotal,
          tax: totals.tax,
          serviceFee: totals.serviceFee,
          total: totals.total,
        },
      },
    });

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { items: updatedItems, ...totals },
    });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "CART_ITEM_UPDATED",
        payload: {
          itemIndex,
          previous: previousItem,
          updated: updatedItem,
          totals,
        },
      },
    });

    return updatedOrder;
  },

  async removeItem(orderId: string, itemIndex: number): Promise<Order> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found");

    if (order.status !== OrderStatus.DRAFT) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: {
            reason: "Order is not in DRAFT status",
            currentStatus: order.status,
          },
        },
      });
      throw new Error("Order is not in DRAFT status");
    }

    if (itemIndex < 0 || itemIndex >= order.items.length) {
      await prisma.orderEvent.create({
        data: {
          orderId: order.id,
          correlationId: order.correlationId,
          type: "VALIDATION_FAILED",
          payload: {
            reason: "Item not found",
            itemIndex,
            totalItems: order.items.length,
          },
        },
      });
      throw new Error("Item not found");
    }

    const removedItem = order.items[itemIndex];
    const updatedItems = order.items.filter((_, i) => i !== itemIndex);
    const totals = await calculateOrderTotals(updatedItems);

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "PRICING_CALCULATED",
        payload: {
          subtotal: totals.subtotal,
          tax: totals.tax,
          serviceFee: totals.serviceFee,
          total: totals.total,
        },
      },
    });

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { items: updatedItems, ...totals },
    });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "CART_ITEM_REMOVED",
        payload: { itemIndex, removedItem, totals },
      },
    });

    return updatedOrder;
  },

  async placeOrder(orderId: string, idempotencyKey: string): Promise<Order> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found");

    const existing = await prisma.order.findUnique({
      where: { idempotencyKey },
    });
    if (existing) return existing;

    if (order.status !== OrderStatus.DRAFT)
      throw new Error("Order is not in DRAFT status");
    if (order.items.length === 0)
      throw new Error("Cannot place an empty order");

    const placedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.PLACED, idempotencyKey },
    });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "ORDER_PLACED",
        payload: {
          subtotal: placedOrder.subtotal,
          tax: placedOrder.tax,
          serviceFee: placedOrder.serviceFee,
          total: placedOrder.total,
          itemCount: placedOrder.items.length,
        },
      },
    });

    await prisma.orderEvent.create({
      data: {
        orderId: order.id,
        correlationId: order.correlationId,
        type: "ORDER_STATUS_CHANGED",
        payload: { from: OrderStatus.DRAFT, to: OrderStatus.PLACED },
      },
    });

    return placedOrder;
  },

  async getOrder(orderId: string): Promise<Order> {
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error("Order not found");
    return order;
  },

  async getTimeline(
    orderId: string,
    page: number,
    pageSize: number,
  ): Promise<{
    data: OrderEvent[];
    pagination: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
  }> {
    const skip = (page - 1) * pageSize;

    const [events, total] = await Promise.all([
      prisma.orderEvent.findMany({
        where: { orderId },
        orderBy: { timestamp: "desc" },
        skip,
        take: pageSize,
      }),
      prisma.orderEvent.count({ where: { orderId } }),
    ]);

    return {
      data: events,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  },
};
