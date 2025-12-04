import { Request, Response } from "express";
import { CustomerService } from "../services/customer.service";
import { success, error } from "../utils/response";

const customerService = new CustomerService();

export class CustomerController {
  async create(req: Request, res: Response) {
    try {
      const customer = await customerService.create(req.body);
      return res.json(success("Customer created", customer));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const customers = await customerService.getAll();
      return res.json(success("Customers fetched", customers));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const customer = await customerService.getById(req.params.id);
      return res.json(success("Customer fetched", customer));
    } catch (err: any) {
      return res.status(404).json(error(err.message));
    }
  }

  async update(req: Request, res: Response) {
    try {
      const customer = await customerService.update(req.params.id, req.body);
      return res.json(success("Customer updated", customer));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const response = await customerService.delete(req.params.id);
      return res.json(success(response.message));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }
}
