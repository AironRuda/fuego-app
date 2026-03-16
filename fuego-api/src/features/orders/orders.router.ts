import { Router } from "express";
import { OrdersController } from "./orders.controller";

const ordersRouter = Router();

ordersRouter.post("/", OrdersController.createOrder);
ordersRouter.post("/:id/items", OrdersController.addItem);
ordersRouter.put("/:id/items/:itemIndex", OrdersController.updateItem);
ordersRouter.delete("/:id/items/:itemIndex", OrdersController.removeItem);
ordersRouter.post("/:id/place", OrdersController.placeOrder);
ordersRouter.get("/:id", OrdersController.getOrder);
ordersRouter.get("/:id/timeline", OrdersController.getTimeline);

export default ordersRouter;
