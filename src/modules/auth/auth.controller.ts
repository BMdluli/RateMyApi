import { loginSchema, registerSchema } from "./auth.schema";
import { AuthService } from "./auth.service";
import { Request, Response } from "express";

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    const data = registerSchema.parse(req.body);
    const token = await authService.register(data.email, data.password);
    res.status(201).json({ status: "success", data: { token } });
  }

  async login(req: Request, res: Response) {
    const data = loginSchema.parse(req.body);
    const token = await authService.login(data.email, data.password);
    res.status(200).json({ status: "success", data: { token } });
  }
}
