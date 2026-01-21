import express from "express";
import { errorMiddleware } from "./middlewares/errorMiddleware";
import authRoutes from "./modules/auth/auth.routes";
import apiRoutes from "./modules/api/api.routes";
import reviewsRoutes from "./modules/reviews/reviews.routes";

export const app = express();

app.use(express.json());

// routes
app.use("/api/v1", authRoutes);
app.use("/api/v1", apiRoutes);
app.use("/api/v1", reviewsRoutes);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use(errorMiddleware);
