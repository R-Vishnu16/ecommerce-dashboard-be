import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { success, error } from "../utils/response";

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const user = await authService.register(req.body);
      return res.json(success("User registered successfully", user));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }

  async login(req: Request, res: Response) {
    try {
      const data = await authService.login(req.body);
      return res.json(success("Login successful", data));
    } catch (err: any) {
      return res.status(400).json(error(err.message));
    }
  }
}
