import { Router } from "express";

import { auth } from "../../shared/middleware/auth.middleware";

import { AIController } from "./ai.controller";

const router = Router();

router.post(
  "/title",
  auth,
  AIController.generateTitle
);

router.post(
  "/summary",
  auth,
  AIController.generateSummary
);

router.post(
  "/grammar",
  auth,
  AIController.fixGrammar
);

router.post(
  "/improve",
  auth,
  AIController.improveContent
);

router.post(
  "/tags",
  auth,
  AIController.suggestTags
);

export default router;