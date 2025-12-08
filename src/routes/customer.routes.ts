import { Router } from "express";
import { CustomerController } from "../controllers/customer.controller";
import { authGuard } from "../middlewares/auth.middleware";
import { Role } from "../types/user.types";

const router = Router();
const controller = new CustomerController();

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create a new customer
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCustomerRequest'
 *     responses:
 *       200:
 *         description: Customer created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Customer'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or CUSTOMER_SUPPORT role
 */
// Only SUPER_ADMIN & CUSTOMER_SUPPORT can create/update/delete
router.post("/", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.create);

/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     summary: Update a customer
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               phone:
 *                 type: string
 *               segment:
 *                 type: string
 *                 enum: [REGULAR, VIP, NEW]
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE]
 *               totalSpent:
 *                 type: number
 *                 format: float
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Customer'
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or CUSTOMER_SUPPORT role
 *       404:
 *         description: Customer not found
 */
router.put("/:id", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.update);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Delete a customer
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       401:
 *         description: Unauthorized - requires SUPER_ADMIN or CUSTOMER_SUPPORT role
 *       404:
 *         description: Customer not found
 */
router.delete("/:id", authGuard([Role.SUPER_ADMIN, Role.CUSTOMER_SUPPORT]), controller.delete);

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all customers
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all customers
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Customer'
 *       401:
 *         description: Unauthorized - requires specific roles
 */
// Viewing customers → multiple roles
router.get("/", authGuard([
  Role.SUPER_ADMIN,
  Role.CUSTOMER_SUPPORT,
  Role.ORDER_MANAGER,
  Role.FINANCE_ANALYST
]), controller.getAll);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get customer by ID
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer details
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Customer'
 *       401:
 *         description: Unauthorized - requires specific roles
 *       404:
 *         description: Customer not found
 */
router.get("/:id", authGuard([
  Role.SUPER_ADMIN,
  Role.CUSTOMER_SUPPORT,
  Role.ORDER_MANAGER,
  Role.FINANCE_ANALYST
]), controller.getById);

export default router;
