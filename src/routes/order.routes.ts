import { Router } from "express";
import { OrderController } from "../controllers/order.controller";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";

const router = Router();
const controller = new OrderController();

// Only SUPER_ADMIN & ORDER_MANAGER can create/update/delete
router.post("/", authGuard([Role.SUPER_ADMIN, Role.ORDER_MANAGER]), controller.create);
router.put("/:id", authGuard([Role.SUPER_ADMIN, Role.ORDER_MANAGER]), controller.update);
router.delete("/:id", authGuard([Role.SUPER_ADMIN, Role.ORDER_MANAGER]), controller.delete);

// Viewing orders (all authenticated users)
router.get("/", authGuard(), controller.getAll);
router.get("/:id", authGuard(), controller.getById);

export default router;
