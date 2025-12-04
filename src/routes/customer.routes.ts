import { Router } from "express";
import { CustomerController } from "../controllers/customer.controller";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";

const router = Router();
const controller = new CustomerController();

// Only SUPER_ADMIN & CUSTOMER_SUPPORT can create/update/delete
router.post("/", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.create);
router.put("/:id", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.update);
router.delete("/:id", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.delete);

// Viewing customers → multiple roles
router.get("/", authGuard([
  Role.SUPER_ADMIN,
  Role.CUSTOMER_SUPPORT,
  Role.ORDER_MANAGER,
  Role.FINANCE_ANALYST
]), controller.getAll);

router.get("/:id", authGuard([
  Role.SUPER_ADMIN,
  Role.CUSTOMER_SUPPORT,
  Role.ORDER_MANAGER,
  Role.FINANCE_ANALYST
]), controller.getById);

export default router;
