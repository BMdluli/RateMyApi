import { prisma } from "../../config/prisma";

export class ApiService {
  async createApi(data: {
    name: string;
    description: string;
    websiteUrl: string;
  }) {
    const api = await prisma.api.create({
      data: {
        name: data.name,
        description: data.description,
        websiteUrl: data.websiteUrl,
      },
    });
    return api;
  }

  async fetchApis(searchTerm?: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit; // (1 - 1) * 10 = 0
    let where: any = {};

    if (searchTerm) {
      where = {
        name: {
          contains: searchTerm,
          mode: "insensitive",
        },
      };
    }

    const apis = await prisma.api.findMany({
      where,
      skip,
      take: limit,
    });
    return apis;
  }

  async fetchApi(apiId: string) {
    const api = await prisma.api.findUnique({
      where: { id: apiId },
    });
    return api;
  }
}
