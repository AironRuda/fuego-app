import { Router } from "express";
import { ProductsController } from "./products.controller";

const router = Router();

router.get("/", ProductsController.getProducts);
router.get("/:id", ProductsController.getById);

export default router;
