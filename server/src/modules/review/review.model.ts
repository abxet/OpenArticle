import { Schema, model } from "mongoose";
import { IReview } from "./review.interface";

const reviewSchema = new Schema<IReview>(
  {
    article: {
      type: Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },

    editor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
    },

    decision: {
      type: String,
      enum: ["approved", "rejected"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Review = model<IReview>(
  "Review",
  reviewSchema
);