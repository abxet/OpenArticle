import { Router } from "express";
import { auth } from "../../shared/middleware/auth.middleware";
import { bookmarkController } from "./bookmark.controller";


// ROUTER
const router = Router();

router.post(
  "/:articleId",
  auth,
  bookmarkController.toggleBookmark
);

router.get(
  "/my",
  auth,
  bookmarkController.getBookmarks
);

export default router;