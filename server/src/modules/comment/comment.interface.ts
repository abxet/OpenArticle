// IMPORTS
import { Types } from "mongoose";

// COMMENT INTERFACE
export interface IComment {
  content: string;
  article: Types.ObjectId;
  user: Types.ObjectId;

  createdAt?: Date;
  updatedAt?: Date;
}