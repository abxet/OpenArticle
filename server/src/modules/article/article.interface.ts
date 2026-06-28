//IMPORTS
import { StringExpressionOperatorReturningBoolean, Types } from "mongoose"
import { ArticleStatus } from "./article.constant";

//INTERFACE
export interface IArticle {
    title         : string,
    content       : string,
    summary?      : string,
    tags?         : string[],
    author        : Types.ObjectId;
    status        : ArticleStatus;
    review?: string;
reviewedBy?: Types.ObjectId;
reviewedAt?: Date;
    createdAt?    : Date;
    updatedAt?    : Date;
}