import { Response } from "express";

import { AuthRequest } from "../../shared/types/authRequest";
import { catchAsync } from "../../shared/utils/catchAsync";
import sendResponse from "../../shared/utils/sendResponse";
import { StatusCode } from "../../shared/constants/statusCode";

import { AIService } from "./ai.service";

// TITLE
const generateTitle = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const result =
      await AIService.generateTitle(
        req.body.content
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

// SUMMARY
const generateSummary = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const { articleId } = req.body;

    const summary =
      await AIService.generateSummary(
        articleId
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: summary,
      }
    );
  }
);

// GRAMMAR
const fixGrammar = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const result =
      await AIService.fixGrammar(
        req.body.content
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

// IMPROVE
const improveContent = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const result =
      await AIService.improveContent(
        req.body.content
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

// TAGS
const suggestTags = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const result =
      await AIService.suggestTags(
        req.body.content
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

export const AIController = {
  generateTitle,
  generateSummary,
  fixGrammar,
  improveContent,
  suggestTags,
};