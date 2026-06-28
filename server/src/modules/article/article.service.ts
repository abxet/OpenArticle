// Note : we need to add a feature to check weather the user has permision to do these 
// IMPORTS

// import { articleStatus } from "../../shared/constants/articleStatus";
import { Types } from "mongoose";
import { articleStatus } from "../../shared/constants/articleStatus";
import { UserRole } from "../../shared/constants/role";
import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { User } from "../user/user.model";
import { ArticleStatus } from "./article.constant";
import { IArticle } from "./article.interface";
import { Article } from "./article.model";


// SERVICE
//=========================================================[WRITER]===============================================================
// CREATE ARTICLE
const createArticle = async (
    payload : IArticle
) => {
    const article = await Article.create(payload);
    return article;
}

// GET ALL ARTICLES


// GET ARTICLE
const getArticle = async (
    ArticleId : string
) => {
    const article = await Article.findById(ArticleId)
    .populate("author", "name avatar")
    .sort({ createdAt: -1 });
    if (!article) {
        throw new AppError(
            StatusCode.NOT_FOUND,
            "Article Not Found"
        );
    }
    return article;
};

// GET MY ARTICLES
const getAllMyArticles = async (
    userId: string
) => {
    
    const articles = await Article.find({
        author: userId
    }).sort({
        createdAt: -1,
    });

    return articles;
};

// UPDATE ARTICLE
const updateArticle = async (
    articleId: string,
    userId : string,
    payload: Partial<IArticle>
) => {
    const article = await Article.findById(articleId);
    if (!article) {
        throw new AppError(StatusCode.NOT_FOUND, "Article Not Found");
    }

    // you can only edit your own article
    if (article.author.toString() != userId) {
        throw new AppError (
            StatusCode.FORBIDDEN,
            "You can only update your own article."
        )
    }
    const updatedArticle =
    await Article.findByIdAndUpdate(
        articleId,
        payload,
        {new: true}
    );
    return updatedArticle;
}

// REVIEW ARTICLE
// const reviewArticle = async (
//   articleId: string,
//   status: ArticleStatus,
//   reviewComment: string
// ) => {

//   const article =
//     await Article.findById(articleId);

//   if (!article) {
//     throw new AppError(
//       StatusCode.NOT_FOUND,
//       "Article not found."
//     );
//   }

//   article.status = status;
//   article.review = reviewComment;

//   await article.save();

//   return article;
// };

// DELETE ARTICLE
const deleteArticle = async (
    articleId: string,
    userId: string,
    role: UserRole,
) => {
    const article = await Article.findById(articleId);

    if (!article) {
        throw new AppError(
            StatusCode.NOT_FOUND,
            "Article Not Found"
        );
    }

    if (
        article.author.toString() !== userId &&
        role !== UserRole.ADMIN
    ) {
        throw new AppError(
            StatusCode.FORBIDDEN,
            "You can delete only your article."
        );
    }

    await article.deleteOne();

    return null;
};

// SUBMIT ARTICAL
const submitArticle = async (
    articleId : string,
    userId : string,
) => { 
    const article = await Article.findById(articleId);

    if (!article) {
        throw new AppError(
            StatusCode.NOT_FOUND,
            "Article not found"
        );
    }

    if (article.author.toString() !== userId) {
        throw new AppError(
            StatusCode.FORBIDDEN,
            "you can only submit your own article"
        );
    }

    if (article.status === "pending") {
        throw new AppError (StatusCode.BAD_REQUEST, "Article Already Submitted");
    }

    article.status = ArticleStatus.PENDING;

    article.review = "";

    article.reviewedBy = undefined;

    article.reviewedAt = undefined;

    await article.save();

    return article;


}


//=========================================================[EDITOR]===============================================================
// get pending articles
const getPendingArticles = async () => {
    const articles = 
    await Article
     .find({ status: ArticleStatus.PENDING })
     .populate("author", "name email");
    
    return articles;
}

// REJECT 
const reject = async (
    articleId : string,
    reviewComment: string
) => {
    const article = await Article.findById(articleId);

    if (!article) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Article not found"
        );
    }

    if (article.status === ArticleStatus.REJECTED) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Article Already rejected"
        );
    }

    article.status = ArticleStatus.REJECTED;
    article.review = reviewComment;

    article.save();

    return article;

}

// APPROVE
const approve = async (
    articleId : string
) => {
    const article = await Article.findById(articleId);

    if (!article) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Article not found"
        );
    }

    if (article.status === ArticleStatus.APPROVED) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Article Already approved"
        );
    }

    if (article.status !== ArticleStatus.PENDING) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "Only pending articles can be reviewed"
        );
    }

    article.status = ArticleStatus.APPROVED;

    article.save();

    return article;
}

//=========================================================[READER]===============================================================
// GET APPROVED ARTICLE
const getApprovedArticles = async (
    
) => {
    const articles = await Article.find({status : ArticleStatus.APPROVED})
    .populate("author", "name avatar")
    .sort({ createdAt: -1 });
    return articles;
}


// S E A R C H
const searchArticles = async (
  keyword:string
)=>{

  const articles =
    await Article.find({
      status: ArticleStatus.APPROVED,
      $or:[
        {
          title:{
            $regex:keyword,
            $options:"i"
          }
        },
        {
          content:{
            $regex:keyword,
            $options:"i"
          }
        },
        {
          tags:{
            $regex:keyword,
            $options:"i"
          }
        }
      ]
    })
    .populate(
      "author",
      "name avatar"
    )
    .sort({
      createdAt:-1
    });


  return articles;
}

const reviewArticle = async (
  articleId: string,
  editorId: string,
  review: string
) => {
  const article = await Article.findById(articleId);

  if (!article) {
    throw new AppError(
      StatusCode.NOT_FOUND,
      "Article not found."
    );
  }

  if (article.status !== ArticleStatus.PENDING) {
    throw new AppError(
      StatusCode.BAD_REQUEST,
      "Only pending articles can be reviewed."
    );
  }

  article.status = ArticleStatus.REJECTED;
  article.review = review;
  article.reviewedBy = new Types.ObjectId(editorId);
  article.reviewedAt = new Date();

  await article.save();

  return article;
};

// EXPORT
export const ArticleService = 
{ 
    createArticle, 
    updateArticle, 
    getArticle, 
    deleteArticle, 
    submitArticle, 
    getPendingArticles, 
    reject, 
    approve,
    getApprovedArticles,
    getAllMyArticles,
    searchArticles,
    reviewArticle,
};

