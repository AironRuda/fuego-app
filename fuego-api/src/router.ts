import { Router } from "express";
import productsRouter from "./features/products/products.router";
import ordersRouter from "./features/orders/orders.router";

const router = Router();

router.use("/products", productsRouter);
router.use("/orders", ordersRouter);

export default router;
