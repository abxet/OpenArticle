// IMPORTS 
import { UserRole } from "../../shared/constants/role";
import { StatusCode } from "../../shared/constants/statusCode";
import AppError from "../../shared/errors/AppError";
import { ArticleStatus } from "../article/article.constant";
import { Article } from "../article/article.model";
import { User } from "../user/user.model";

// ADMIN SERVICES
const getAllArticles = async () => {
  const articles = await Article.find()
    .populate("author","name email")
    .sort({createdAt: -1});
    return articles;
};

// Get all users
const getAllUsers = async () => {
    const users = await User.find()
    .select("-password")
    .sort({ createdAt: -1 });

    return users;

};

// Get user by id
const getUserById = async (
  userId: string
) => {
    const user = await User.findById(userId)
    .select("-password")
    .sort({ createdAt: -1 });

    return user;
};

// Change role
const changeRole = async (
  userId: string,
  role: UserRole
) => {
    const user = await User.findById(userId);

    if(!user) {
        throw new AppError(
            StatusCode.NOT_FOUND,
            "User do not exists"
        );
    }
    user.role = role;
    await user.save();
    return user;
};

// Delete user
const deleteUser = async (
  userId: string,
  adminId: string
) => {

const user = await User.findById(userId);

    if(!user) {
        throw new AppError(
            StatusCode.BAD_REQUEST,
            "User do not exists"
        );
    }

    if (userId === adminId) {
  throw new AppError(
    StatusCode.BAD_REQUEST,
    "Cannot delete your own account"
  );
}

await user.deleteOne();

return null;
};

// Block User Login
const disableUser = async (
  userId: string,
  adminId: string
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError(
      StatusCode.NOT_FOUND,
      "User not found"
    );
  }

  if (user.role === UserRole.ADMIN) {
  throw new AppError(
    StatusCode.BAD_REQUEST,
    "Cannot disable another admin"
  );
}

  if (userId === adminId) {
    throw new AppError(
      StatusCode.BAD_REQUEST,
      "You cannot disable yourself"
    );
  }

  if (!user.isActive) {
    throw new AppError(
      StatusCode.BAD_REQUEST,
      "User already disabled"
    );
  }

  user.isActive = false;

  await user.save();

  return user;
};

// Enable User login
const enableUser = async (
  userId: string
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError(
      StatusCode.NOT_FOUND,
      "User not found"
    );
  }

  if (user.isActive) {
    throw new AppError(
      StatusCode.BAD_REQUEST,
      "User already active"
    );
  }

  user.isActive = true;

  await user.save();

  return user;
};

// DASHBOARD STATS
// A R T I C L E   S T A T S
const getDashboardStats = async () => {
  const drafts = await Article.countDocuments({
  status: ArticleStatus.DRAFT,
});

const pending = await Article.countDocuments({
  status: ArticleStatus.PENDING,
});

const approved = await Article.countDocuments({
  status: ArticleStatus.APPROVED,
});

const rejected = await Article.countDocuments({
  status: ArticleStatus.REJECTED,
});

// P E N D I N G
const pendingArticles = await Article.find({
  status: ArticleStatus.PENDING,
})
.populate("author", "name")
.limit(10);

// R E C E N T   U S E R S
const recentUsers = await User.find()
.sort({ createdAt: -1 })
.limit(10);


// T O T A L   U S E R S
const totalUsers = await User.countDocuments();

// R E A D E R S
const totalReaders = await User.countDocuments(
  {
    role: UserRole.READER
  }
);

// W R I T E R S
const totalWriters = await User.countDocuments(
  {
    role: UserRole.WRITTER
  }
);

// E D I T O R S
const totalEditors = await User.countDocuments(
  {
    role: UserRole.EDITOR
  }
);

// A D M I N S 
const totalAdmins = await User.countDocuments(
  {
    role: UserRole.ADMIN
  }
);


return {
  users: {
    totalUsers,
    totalReaders,
    totalWriters,
    totalEditors,
    totalAdmins,
  },

  articles: {
    drafts,
    pending,
    approved,
    rejected,
  },

  pendingArticles,
  recentUsers,
};

};




export const AdminService = {
  getAllUsers,
  getUserById,
  changeRole,
  deleteUser,
  getDashboardStats,
  enableUser,
  disableUser,
  getAllArticles,
  
};