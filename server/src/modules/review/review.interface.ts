import { Types } from "mongoose";

export interface IReview {
  article: Types.ObjectId;
  editor: Types.ObjectId;
  comment: string;
  decision: "approved" | "rejected";
}