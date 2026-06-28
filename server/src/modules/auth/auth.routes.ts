// IMPORTS
import { Router } from "express";
import { authController } from "./auth.controller";

// ROUTER
const router = Router();

// ROUTES
router.post('/register', authController.register);    // registration
router.post('/login', authController.login);          // login

// EXPORTS
export default router;