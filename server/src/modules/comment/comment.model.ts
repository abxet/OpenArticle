// IMPORTS 
import { Schema, model } from "mongoose";
import { IComment } from "./comment.interface";

// COMMENT SCHEMA
const commentSchema = new Schema<IComment>(
  {
    content: {
      type: String,
      required: true,
      trim: true,
    },

    article: {
      type: Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);


// MODEL
export const Comment = model<IComment>(
  "Comment",
  commentSchema
);