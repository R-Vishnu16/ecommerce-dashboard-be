import { Router } from "express";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";
import analyticsController from "../controllers/analytics.controller";

const router = Router();

/**
 * @swagger
 * /api/analytics/overview:
 *   get:
 *     summary: Get analytics overview
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Overview analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         totalRevenue:
 *                           type: number
 *                         totalOrders:
 *                           type: integer
 *                         totalCustomers:
 *                           type: integer
 *                         totalProducts:
 *                           type: integer
 *       401:
 *         description: Unauthorized
 */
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

/**
 * @swagger
 * /api/analytics/sales:
 *   get:
 *     summary: Get sales analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Sales analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         grossSales:
 *                           type: number
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or FINANCE_ANALYST role
 */
router.get(
  "/sales",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getSales
);

/**
 * @swagger
 * /api/analytics/products:
 *   get:
 *     summary: Get product analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Product analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         lowStock:
 *                           type: integer
 *                         outOfStock:
 *                           type: integer
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/products",
  authGuard([Role.SUPER_ADMIN, Role.PRODUCT_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getProducts
);

/**
 * @swagger
 * /api/analytics/customers:
 *   get:
 *     summary: Get customer analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Customer analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         newCustomers:
 *                           type: integer
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or FINANCE_ANALYST role
 */
router.get(
  "/customers",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getCustomers
);

/**
 * @swagger
 * /api/analytics/inventory:
 *   get:
 *     summary: Get inventory analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inventory analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         totalInventory:
 *                           type: integer
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/inventory",
  authGuard([Role.SUPER_ADMIN, Role.INVENTORY_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getInventory
);

/**
 * @swagger
 * /api/analytics/orders:
 *   get:
 *     summary: Get order analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Order analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         orders:
 *                           type: integer
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/orders",
  authGuard([Role.SUPER_ADMIN, Role.ORDER_MANAGER, Role.FINANCE_ANALYST]),
  analyticsController.getOrders
);

/**
 * @swagger
 * /api/analytics/returns:
 *   get:
 *     summary: Get returns analytics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year, 7days, 30days, 90days]
 *           default: 30days
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Returns analytics data
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         returns:
 *                           type: integer
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or FINANCE_ANALYST role
 */
router.get(
  "/returns",
  authGuard([Role.SUPER_ADMIN, Role.FINANCE_ANALYST]),
  analyticsController.getReturns
);

export default router;
