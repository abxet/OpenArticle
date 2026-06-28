console.log("ROUTES INDEX LOADED");
// IMPORTS
import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes"
import articleRoutes from "../modules/article/article.routes"
import commentRoutes from "../modules/comment/comment.route"
import feedbackRoutes from "../modules/feedback/feedback.routes"
import bookmarkRoutes from "../modules/bookmark/bookmark.routes"
import adminRoutes from "../modules/admin/admin.routes"
import aiRoutes from "../modules/ai/ai.routes";

// ROUTER
const router = Router();

router.get("/ping", (_, res) => {
  console.log("PING ROUTE HIT");
  res.json({ message: "pong" });
});

// ROUTES
router.use('/auth', authRoutes);            // auth
router.use('/article', articleRoutes);      // article
router.use('/comment', commentRoutes);      // comment
router.use('/feedback', feedbackRoutes);    // feedback
router.use('/bookmark', bookmarkRoutes);    // bookmark
router.use('/admin', adminRoutes);          // admin
router.use('/ai', aiRoutes);                // ai

// EXPORTS
export default router;