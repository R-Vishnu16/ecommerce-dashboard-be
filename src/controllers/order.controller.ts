import { Request, Response } from "express";
import { OrderService } from "../services/order.service";
import { success, error } from "../utils/response";

const orderService = new OrderService();

export class OrderController {
  async create(req: Request, res: Response) {
    try {
      const order = await orderService.create(req.body);
      return res.json(success("Order created", order));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const orders = await orderService.getAll();
      return res.json(success("Orders fetched", orders));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const order = await orderService.getById(req.params.id);
      return res.json(success("Order fetched", order));
    } catch (err: any) {
      return res.status(404).json(error(err.message));
    }
  }

  async update(req: Request, res: Response) {
    try {
      const order = await orderService.update(req.params.id, req.body);
      return res.json(success("Order updated", order));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const response = await orderService.delete(req.params.id);
      return res.json(success(response.message));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }
}
