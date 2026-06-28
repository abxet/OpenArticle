import { Schema, model } from "mongoose";
import { IFeedback } from "./feedback.interface";
import { FeedbackType } from "./feedback.constant";

const feedbackSchema = new Schema<IFeedback>(
  {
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

    type: {
      type: String,
      enum: Object.values(FeedbackType),
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

feedbackSchema.index(
  {
    article: 1,
    user: 1,
  },
  {
    unique: true,
  }
);

export const Feedback = model<IFeedback>(
  "Feedback",
  feedbackSchema
);