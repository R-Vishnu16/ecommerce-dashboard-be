import { Router } from "express";
import { ProductController } from "../controllers/product.controller";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";

const router = Router();
const controller = new ProductController();

// Only SUPER_ADMIN & PRODUCT_MANAGER can create/update/delete
router.post("/", authGuard([Role.SUPER_ADMIN, Role.PRODUCT_MANAGER]), controller.create);
router.put("/:id", authGuard([Role.SUPER_ADMIN, Role.PRODUCT_MANAGER]), controller.update);
router.delete("/:id", authGuard([Role.SUPER_ADMIN, Role.PRODUCT_MANAGER]), controller.delete);

// All authenticated users can view
router.get("/", authGuard(), controller.getAll);
router.get("/:id", authGuard(), controller.getById);

export default router;
