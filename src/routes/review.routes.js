import { Router } from "express";
import reviewController from "../controllers/review.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.delete("/:id", verifyToken, reviewController.remove);

export default router;