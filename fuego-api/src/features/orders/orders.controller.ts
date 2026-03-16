import { Request, Response } from "express";
import { OrdersService } from "./orders.service";

function handleError(res: Response, error: unknown) {
  const message =
    error instanceof Error ? error.message : "Internal server error";
  res.status(500).json({ message });
}

export const OrdersController = {
  async createOrder(_req: Request, res: Response) {
    try {
      const order = await OrdersService.createOrder();
      res.status(202).json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async addItem(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;
      const order = await OrdersService.addItem(id, req.body);
      res.json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async updateItem(
    req: Request<{ id: string; itemIndex: string }>,
    res: Response,
  ) {
    try {
      const { id, itemIndex } = req.params;
      const order = await OrdersService.updateItem(
        id,
        Number(itemIndex),
        req.body,
      );
      res.json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async removeItem(
    req: Request<{ id: string; itemIndex: string }>,
    res: Response,
  ) {
    try {
      const { id, itemIndex } = req.params;
      const order = await OrdersService.removeItem(id, Number(itemIndex));
      res.json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async placeOrder(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;
      const idempotencyKey = req.headers["idempotency-key"] as string;
      if (!idempotencyKey) {
        res.status(400).json({ message: "Idempotency-Key header is required" });
        return;
      }
      const order = await OrdersService.placeOrder(id, idempotencyKey);
      res.json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async getOrder(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;
      const order = await OrdersService.getOrder(id);
      res.json(order);
    } catch (e) {
      handleError(res, e);
    }
  },

  async getTimeline(req: Request<{ id: string }>, res: Response) {
    try {
      const { id } = req.params;
      const page = Math.max(1, Number(req.query.page) || 1);
      const pageSize = Math.min(
        50,
        Math.max(1, Number(req.query.pageSize) || 10),
      );
      const timeline = await OrdersService.getTimeline(id, page, pageSize);
      res.json(timeline);
    } catch (e) {
      handleError(res, e);
    }
  },
};
