import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { User } from "../user/user.model";

const toggleBookmark = async (
  articleId: string,
  userId: string
) => {

  const user =
    await User.findById(userId);

  if (!user) {
    throw new AppError(
      StatusCode.NOT_FOUND,
      "User not found"
    );
  }

  const exists =
    (user.bookmarks as any).some(
      (id: any) => id.toString() === articleId
    );

  if (exists) {

    user.bookmarks =
      (user.bookmarks as any).filter(
        (id: any) => id.toString() !== articleId
      );

    await user.save();

    return {
      bookmarked: false,
    };
  }

  (user.bookmarks as any).push(
    articleId as any
  );

  await user.save();

  return {
    bookmarked: true,
  };
};

// get bookmark
const getBookmarks = async (
  userId: string
) => {

  const user =
    await User.findById(userId)
      .populate({
        path: "bookmarks",
        populate: {
          path: "author",
          select: "name",
        },
      });

  return user?.bookmarks;
};

export const BookmarkService = 
{
    toggleBookmark,
    getBookmarks,
}