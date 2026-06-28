// IMPORTS
import { catchAsync } from "../../shared/utils/catchAsync";
import { Request, Response } from "express";
import { ArticleService } from "./article.service";
import sendResponse from "../../shared/utils/sendResponse";
import { StatusCode } from "../../shared/constants/statusCode";
import { AuthRequest } from "../../shared/types/authRequest";

// ARTICLE CONTROLLER
// CREATE [|]
const articleCreate = 
catchAsync(
    async (
        req: AuthRequest,
        res: Response,
    ) => {
        const payload = {
      ...req.body,
      author: req.user?.id,
    };
        const article = await ArticleService.createArticle(payload);

        return sendResponse(
            res,
            StatusCode.CREATED,
            {
                success: true,
                data: article
            }
        );
    }
);

// GET All my artcles
const getMyArticles = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {
    const articles =
      await ArticleService.getAllMyArticles(
        req.user!.id as string
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: articles,
      }
    );
  }
);

// GET
const articleGet = 
catchAsync(
    async (
        req: Request,
        res: Response,
    ) => {
        const article = await ArticleService.getArticle((req as any).params.articleId);

        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: article
            }
        );
    }
);

// REVIEW ARTICLE
const reviewArticle = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {
    const { articleId } = req.params;

    const editorId = req.user!.id;

    const { review } = req.body;

    const article =
      await ArticleService.reviewArticle(
        articleId as string,
        editorId,
        review
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        message: "Article reviewed successfully.",
        data: article,
      }
    );
  }
);

// UPDATE
const articleUpdate = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {
    const { articleId } = req.params;

    const userId: string = req.user!.id;

const updatedArticle =
  await ArticleService.updateArticle(
    articleId as string,
    userId,
    req.body
  )

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: updatedArticle,
      }
    );
  }
);

// DELETE
const articleDelete = catchAsync(
  async (
    req: AuthRequest,
    res: Response,
  ) => {

    const article =
      await ArticleService.deleteArticle(
        req.params.articleId as string,
        req.user!.id,
        req.user!.role,
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: article,
      }
    );
  }
);


// SUBMIT 
const articleSubmit =
catchAsync(
    async (
        req : AuthRequest,
        res : Response
    ) => {
        const article =
        await ArticleService.submitArticle(
            req.params.articleId as string,
            req.user!.id
        );

        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: article,
            }
        );
    }
);

// GET PENDING
const getPendingArticles = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {
    const articles =
      await ArticleService.getPendingArticles();

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: articles,
      }
    );
  }
);


// APPROVE
const approveArticle = 
catchAsync(
    async (
        req : AuthRequest,
        res : Response,
    ) => {
        const article = await ArticleService.approve(req.params.articleId as string);
        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: article,
            }
        );
    }
);

// REJECT
const rejectArticle = 
catchAsync(
    async (
        req : AuthRequest,
        res : Response,
    ) => {
        const article = await ArticleService.reject(req.params.articleId as string, req.params.reviewComment as string);
        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: article,
            }
        );
    }
);

// GET APPROVED ARTICLE
const getApprovedArticles = 
catchAsync (
    async (
        req : AuthRequest,
        res : Response,
    ) => {
        const article = await ArticleService.getApprovedArticles();
        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: article,
            }
        );
    }
);


// Search
const searchArticles = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const { q } = req.query;


    const articles =
      await ArticleService.searchArticles(
        q as string
      );


    return sendResponse(
      res,
      StatusCode.OK,
      {
        success:true,
        data:articles
      }
    );
  }
);

// EXPORT
export const articleController = 
{ 
    articleCreate, 
    articleGet, 
    articleUpdate, 
    articleDelete, 
    articleSubmit, 
    getPendingArticles, 
    rejectArticle,
    approveArticle, 
    getApprovedArticles,
    getMyArticles,
    searchArticles,
    reviewArticle
};