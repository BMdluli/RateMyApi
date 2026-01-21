import { Request, Response } from "express";
import { createReviewSchema } from "./reviews.schema";
import { ReviewsService } from "./reviews.service";

const reviewsService = new ReviewsService();

export class ReviewsController {
  async createReview(req: any, res: Response) {
    const userId = req.userId;
    const { id } = req.params;
    const parsedData = createReviewSchema.parse(req.body);
    const data = { ...parsedData, userId, apiId: id };

    const review = await reviewsService.createReview(data);
    res.status(201).json(review);
  }

  async getReviews(req: Request, res: Response) {
    const { id } = req.params;
    const reviews = await reviewsService.fetchReviews(id as string);
    res.status(200).json(reviews);
  }
}
