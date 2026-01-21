import { Router } from "express";
import { ApiController } from "./api.controller";

const router = Router();
const apiController = new ApiController();

router.post("/apis", apiController.createApi);
router.get("/apis", apiController.fetchApis);
router.get("/apis/:apiId", apiController.fetchApi);

export default router;
