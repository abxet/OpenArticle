import { AuthRequest } from "../../shared/types/authRequest";
import { catchAsync } from "../../shared/utils/catchAsync";
import { Response } from "express";
import { BookmarkService } from "./bookmark.service";
import sendResponse from "../../shared/utils/sendResponse";
import { StatusCode } from "../../shared/constants/statusCode";

const toggleBookmark = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const result =
      await BookmarkService.toggleBookmark(
        req.params.articleId as string,
        req.user!.id
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: result,
      }
    );
  }
);

const getBookmarks = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const bookmarks =
      await BookmarkService.getBookmarks(
        req.user!.id
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: bookmarks,
      }
    );
  }
);

export const bookmarkController = {
    toggleBookmark,
    getBookmarks,
}