import { Router } from "express";
import { ReviewsController } from "./reviews.controller";
import { AuthMiddleware } from "../../middlewares/authMiddleware";

const router = Router();
const reviewsController = new ReviewsController();

router.post("/:id/reviews", AuthMiddleware, reviewsController.createReview);
router.get("/:id/reviews", reviewsController.getReviews);

export default router;
