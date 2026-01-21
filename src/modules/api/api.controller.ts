import { Request, Response } from "express";
import { apiSchema, fetchApiSchema, fetchApisSchema } from "./api.schema";
import { ApiService } from "./api.service";

const apiService = new ApiService();

export class ApiController {
  async createApi(req: Request, res: Response) {
    const data = apiSchema.parse(req.body);
    const apis = await apiService.createApi(data);
    res.status(201).json({ status: "success", data: { apis } });
  }

  async fetchApis(req: any, res: Response) {
    console.log(req.userId);
    const data = fetchApisSchema.parse(req.query);
    const apis = await apiService.fetchApis(
      data.searchTerm,
      data.page,
      data.limit,
    );
    res.status(200).json({ status: "success", data: { apis } });
  }

  async fetchApi(req: Request, res: Response) {
    const data = fetchApiSchema.parse(req.params);
    const api = await apiService.fetchApi(data.apiId);
    res.status(200).json({ status: "success", data: { api } });
  }
}
