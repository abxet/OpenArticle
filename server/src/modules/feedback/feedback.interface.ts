import { Types } from "mongoose";
import { FeedbackType } from "./feedback.constant";

export interface IFeedback {
  article: Types.ObjectId;
  user: Types.ObjectId;
  type: FeedbackType;

  createdAt?: Date;
  updatedAt?: Date;
}