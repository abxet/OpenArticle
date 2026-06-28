// IMPORTS
import { Router } from "express";
import { auth } from "../../shared/middleware/auth.middleware";
import { commentController } from "./comment.controller";

// COMMENT ROUTER
const router = Router();

// create comment
router.post(
  "/:articleId",
  auth,
  commentController.createComment
);

// get comment
router.get(
  "/:articleId",
  commentController.getComments
);

// EXPORTS
export default router;