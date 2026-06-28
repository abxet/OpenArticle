
// IMPORTS
import { get } from "node:http";
import { catchAsync } from "../../shared/utils/catchAsync";
import { AuthRequest } from "../../shared/types/authRequest";
import { CommentService } from "./comment.service";
import { StatusCode } from "../../shared/constants/statusCode";
import { Request, Response } from "express";
import sendResponse from "../../shared/utils/sendResponse";


// CREATE COMMENT
const createComment = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const comment =
      await CommentService.createComment(
        req.params.articleId as string,
        req.user!.id,
        req.body.content
      );

    return sendResponse(
      res,
      StatusCode.CREATED,
      {
        success: true,
        data: comment,
      }
    );
  }
);

// GET COMMENT
const getComments = catchAsync(
  async (
    req: Request,
    res: Response
  ) => {

    const comments =
      await CommentService.getCommentsByArticle(
        req.params.articleId as string
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: comments,
      }
    );
  }
);

// EXPORT 
export const commentController = {createComment, getComments}