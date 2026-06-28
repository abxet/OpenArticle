import { AuthRequest } from "../../shared/types/authRequest";
import { catchAsync } from "../../shared/utils/catchAsync";
import { Response } from "express";
import sendResponse from "../../shared/utils/sendResponse";
import { StatusCode } from "../../shared/constants/statusCode";
import { FeedbackType } from "./feedback.constant";
import { feedbackService } from "./feedback.service";


const like = catchAsync(
  async (
    req: AuthRequest,
    res: Response,
  ) => {

    const feedback =
      await feedbackService.giveFeedback(
        req.params.articleId as string,
        req.user!.id,
        FeedbackType.LIKE

      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: feedback,
      }
    );
  }
);

const dislike = 
catchAsync(
    async (
        req: AuthRequest,
        res: Response,
    ) => {

        const feedback = await feedbackService.giveFeedback(
            req.params.articleId as string,
            req.user!.id,
            FeedbackType.DISLIKE
        );

        return sendResponse(
            res,
            StatusCode.OK,
            {
                success: true,
                data: feedback
            }
        );
    }
);

const getFeedbackStats = catchAsync(
  async (
    req: AuthRequest,
    res: Response,
  ) => {

    const feedback = await feedbackService.getFeedbackStats(req.params.articleId as string);

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: feedback,
      }
    );
  }
);

export const feedbackController = 
{
    like,
    dislike,
    getFeedbackStats
}