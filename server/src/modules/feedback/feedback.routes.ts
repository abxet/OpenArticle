import { Router } from "express";
import { feedbackController } from "./feedback.controller";
import { auth } from "../../shared/middleware/auth.middleware";

const router = Router();

router.post(
  "/:articleId/like",
  auth,
  feedbackController.like
);

router.post(
  "/:articleId/dislike",
  auth,
  feedbackController.dislike
);

router.get(
  "/:articleId",
  auth,
  feedbackController.getFeedbackStats
);

export default router;