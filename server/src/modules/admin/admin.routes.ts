console.log("ADMIN ROUTES FILE LOADED");
import { Router } from "express";
import { adminController } from "./admin.controller";
import { auth } from "../../shared/middleware/auth.middleware";
import { authorize } from "../../shared/middleware/authorize";
import { UserRole } from "../../shared/constants/role";
import { articleController } from "../article/article.controller";

const router = Router();

router.get(
    '/users', 
    auth, 
    authorize(UserRole.ADMIN), 
    adminController.getAllUsers
);

router.get(
 "/articles",
  auth,
  authorize(UserRole.ADMIN),
  adminController.getAllArticles
);

router.get(
    '/users/:userId', 
    auth, 
    authorize(UserRole.ADMIN), 
    adminController.getUserById
);

router.patch(
    '/users/:userId/role', 
    auth, 
    authorize(UserRole.ADMIN), 
    adminController.changeRole
);

router.delete(
    '/users/:userId', 
    auth, 
    authorize(UserRole.ADMIN), 
    adminController.deleteUser
);

router.get(
    '/dashboard', 
    auth, 
    authorize(UserRole.ADMIN), 
    adminController.getDashboardStats
);

router.patch(
  "/users/:userId/disable",
  auth,
  authorize(UserRole.ADMIN),
  adminController.disableUser
);

router.patch(
  "/users/:userId/enable",
  auth,
  authorize(UserRole.ADMIN),
  adminController.enableUser
);



router.delete(
  "/articles/:articleId",
  auth,
  authorize(UserRole.ADMIN),
  articleController.articleDelete
);

export default router;