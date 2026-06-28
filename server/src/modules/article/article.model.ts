// IMPORTS
import { Schema, model } from "mongoose";
import { IArticle } from "./article.interface";
import { ArticleStatus } from "./article.constant";

// SCHEMA
const articleSchema = new Schema<IArticle>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    summary: {
      type: String,
    },

    tags: [String],

    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(ArticleStatus),
      default: ArticleStatus.DRAFT,
    },

    // Review comment 
    review: {
    type: String,
    default: "",
    trim: true,
},

reviewedBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
},

reviewedAt: {
    type: Date,
},
    
  },
  {
    timestamps: true,
  }
);

// MODELS
export const Article = model<IArticle>(
  "Article",
  articleSchema
);