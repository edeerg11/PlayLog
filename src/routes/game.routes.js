import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import gameController from "../controllers/game.controller.js";
import reviewController from "../controllers/review.controller.js";

const router = Router();

// Publicas
router.get("/", gameController.getAll);
router.get("/:id", gameController.getById);

// Requieren estar autenticado
router.post("/", verifyToken, gameController.create);
router.patch("/:id", verifyToken, gameController.update);
router.delete("/:id", verifyToken, gameController.remove);

// Reviews
router.get("/:id/reviews", reviewController.getByGame);
router.post("/:id/reviews", verifyToken, reviewController.create);

export default router;