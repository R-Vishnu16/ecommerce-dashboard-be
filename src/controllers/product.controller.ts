import { Request, Response } from "express";
import { ProductService } from "../services/product.service";
import { success, error } from "../utils/response";

const productService = new ProductService();

export class ProductController {
  async create(req: Request, res: Response) {
    try {
      const product = await productService.create(req.body);
      return res.json(success("Product created", product));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const products = await productService.getAll();
      return res.json(success("Products fetched", products));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const product = await productService.getById(req.params.id);
      return res.json(success("Product fetched", product));
    } catch (err: any) {
      return res.status(404).json(error(err.message));
    }
  }

  async update(req: Request, res: Response) {
    try {
      const product = await productService.update(req.params.id, req.body);
      return res.json(success("Product updated", product));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const response = await productService.delete(req.params.id);
      return res.json(success(response.message));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }
}
