import { Request, Response } from "express";
import analyticsService from "../services/analytics.service";
import { success, error } from "../utils/response";

export class AnalyticsController {
    async getOverview(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getOverview(period);
            return res.json(success("Overview fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getSales(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getSales(period);
            return res.json(success("Sales data fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getProducts(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getProducts(period);
            return res.json(success("Product analytics fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getCustomers(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getCustomers(period);
            return res.json(success("Customer analytics fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getInventory(req: Request, res: Response) {
        try {
            const data = await analyticsService.getInventory();
            return res.json(success("Inventory analytics fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getOrders(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getOrders(period);
            return res.json(success("Order analytics fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }

    async getReturns(req: Request, res: Response) {
        try {
            const period = (req.query.period as string) || "30days";
            const data = await analyticsService.getReturns(period);
            return res.json(success("Returns analytics fetched successfully", data));
        } catch (err: any) {
            return res.status(400).json(error(err.message));
        }
    }
}

export default new AnalyticsController();
