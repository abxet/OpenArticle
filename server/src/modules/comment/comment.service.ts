// IMOPRTS 

import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { ArticleStatus } from "../article/article.constant";
import { Article } from "../article/article.model"
import { Comment } from "./comment.model";

// COMMENT SERVICE

// CREATE COMMENT
const createComment = async (
    articleId : string,
    userId : string,
    content : string,
) => {
    const article = await Article.findById(articleId);

    if (!article) {
    throw new AppError(
        StatusCode.NOT_FOUND,
        "Article not found"
        );
    }

    if ( article.status !== ArticleStatus.APPROVED ) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Comments allowed only on published articles"
        );
    }


    const comment =
        await Comment.create({
            content,
            article: articleId,
            user: userId,
        }
    );

  return comment;
}

// GET COMMENT
const getCommentsByArticle = async (
  articleId: string
) => {
  const comments =
    await Comment.find({
      article: articleId,
    })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });

  return comments;
};

export const CommentService = {createComment, getCommentsByArticle};