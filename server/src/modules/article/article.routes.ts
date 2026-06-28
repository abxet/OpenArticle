// IMPORTS
import { Router } from "express";
import { articleController } from "./article.controller";
import { auth } from "../../shared/middleware/auth.middleware";
import { authorize } from "../../shared/middleware/authorize";
import { UserRole } from "../../shared/constants/role";
import { User } from "../user/user.model";


// ROUTER   
const router = Router();

// ARTICLE ROUTES
router.get(
  "/search",
  articleController.searchArticles
);

// create article
router.post(
    '/create', 
    auth, 
    authorize(UserRole.WRITTER), 
    articleController.articleCreate
);             

 


router.get(
    '/my-articles', 
    auth, 
    articleController.getMyArticles
);  

// get pending article                                                
router.get(
    '/pending', 
    auth, 
    authorize(UserRole.EDITOR, UserRole.ADMIN), 
    articleController.getPendingArticles
);

// get approved article
router.get(
    '/articles/public',
    auth,
    authorize(UserRole.ADMIN, UserRole.EDITOR, UserRole.READER, UserRole.WRITTER),
    articleController.getApprovedArticles,
);

// update article                                             
router.patch(
    '/edit/:articleId', 
    auth, 
    authorize(UserRole.WRITTER), 
    articleController.articleUpdate
);  

// delete article      

router.delete(
  "/:articleId",
  auth,
      authorize(UserRole.WRITTER, UserRole.ADMIN), 
      articleController.articleDelete
);

// submit article      
router.patch(
    '/:articleId/submit', 
    auth, 
    authorize(UserRole.WRITTER), 
    articleController.articleSubmit
);  

// approve article
router.patch(
    '/:articleId/approve', 
    auth, 
    authorize(UserRole.ADMIN, UserRole.EDITOR), 
    articleController.approveArticle
);  

// reject article
router.patch(
  "/:articleId/reject",
  auth,
  authorize(UserRole.ADMIN, UserRole.EDITOR),
  articleController.reviewArticle
);


// get articles   
router.get(
    '/:articleId', 
    auth, 
    articleController.articleGet
); 



// EXPORT 
export default router;