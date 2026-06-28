import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { ArticleStatus } from "../article/article.constant";
import { Article } from "../article/article.model";
import { FeedbackType } from "./feedback.constant";
import { Feedback } from "./feedback.model";


// FEEDBACK SERVICE
// GIVE
const giveFeedback = async (
  articleId: string,
  userId: string,
  type: FeedbackType
) => {
    const article =
  await Article.findById(articleId);

if (!article) {
  throw new AppError(
    StatusCode.NOT_FOUND,
    "Article not found"
  );
}

if (
  article.status !==
  ArticleStatus.APPROVED
) {
  throw new AppError(
    StatusCode.BAD_REQUEST,
    "Feedback is allowed only on published articles"
  );
}

  const feedback =
    await Feedback.findOne({
      article: articleId,
      user: userId,
    });

  if (!feedback) {
    return await Feedback.create({
      article: articleId,
      user: userId,
      type,
    });
  }

  if (feedback.type === type) {
    await feedback.deleteOne();

    return {
      message: "Feedback removed",
    };
  }

  feedback.type = type;

  await feedback.save();

  return feedback;
};

// COUNT FEEDBACK
const getFeedbackStats = async (
  articleId: string
) => {

  const likes =
    await Feedback.countDocuments({
      article: articleId,
      type: FeedbackType.LIKE,
    });

  const dislikes =
    await Feedback.countDocuments({
      article: articleId,
      type: FeedbackType.DISLIKE,
    });

  return {
    likes,
    dislikes,
  };
};

export const feedbackService = {
    giveFeedback,
    getFeedbackStats
};