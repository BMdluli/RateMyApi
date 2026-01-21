import { prisma } from "../../config/prisma";
import { ConflictError, NotFoundError } from "../../common/errors/http-errors";

interface createReviewParams {
  apiId: string;
  userId: string;
  rating: number;
  comment?: string;
}

export class ReviewsService {
  async createReview(data: createReviewParams) {
    const api = await prisma.api.findUnique({
      where: { id: data.apiId },
    });

    if (!api) {
      throw new NotFoundError("API not found");
    }

    const existingReview = await prisma.review.findUnique({
      where: {
        userId_apiId: {
          userId: data.userId,
          apiId: data.apiId,
        },
      },
    });

    if (existingReview) {
      throw new ConflictError("You have already reviewed this API");
    }

    const review = await prisma.review.create({
      data,
    });
    return review;
  }

  async fetchReviews(apiId: string) {
    const api = await prisma.api.findUnique({
      where: { id: apiId },
    });

    if (!api) {
      throw new NotFoundError("API not found");
    }

    const reviews = await prisma.review.findMany({
      where: { apiId },
    });
    return reviews;
  }
}
