import { Router } from "express";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";
import analyticsController from "../controllers/analytics.controller";

const router = Router();

router.get(
  "/overview",
  authGuard([
    Role.SUPER_ADMIN,
    Role.FINANCE_ANALYST,
    Role.PRODUCT_MANAGER,
    Role.ORDER_MANAGER,
    Role.INVENTORY_MANAGER,
  ]),
  analyticsController.getOverview
);

router.get(
  "/sales",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getSales
);

router.get(
  "/products",
  authGuard([Role.SUPER_ADMIN, Role.PRODUCT_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getProducts
);

router.get(
  "/customers",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getCustomers
);

router.get(
  "/inventory",
  authGuard([Role.SUPER_ADMIN, Role.INVENTORY_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getInventory
);

router.get(
  "/orders",
  authGuard([Role.SUPER_ADMIN, Role.ORDER_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getOrders
);

router.get(
  "/returns",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getReturns
);

export default router;
