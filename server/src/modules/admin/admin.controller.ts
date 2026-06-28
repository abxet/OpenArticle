import { StatusCode } from "../../shared/constants/statusCode";
import { AuthRequest } from "../../shared/types/authRequest";
import { catchAsync } from "../../shared/utils/catchAsync";
import sendResponse from "../../shared/utils/sendResponse";
import { Response } from "express";
import { AdminService } from "./admin.service";



// get all users 
const getAllUsers = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const users =
      await AdminService.getAllUsers();

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: users,
      }
    );
  }
);

// get all articles
const getAllArticles = 
catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const articles = await AdminService.getAllArticles();

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: articles,
      }
    );
  }
);


// get users bby id
const getUserById = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const user =
      await AdminService.getUserById(
        req.params.userId as string
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: user,
      }
    );
  }
);

// change role
const changeRole = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const user =
      await AdminService.changeRole(
        req.params.userId as string,
        req.body.role
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: user,
      }
    );
  }
);


// delete a user
const deleteUser = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    await AdminService.deleteUser(
      req.params.userId as string,
      req.user!.id
    );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        message:
          "User deleted successfully",
      }
    );
  }
);

// get dashboard stats
const getDashboardStats = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const stats =
      await AdminService.getDashboardStats();

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: stats,
      }
    );
  }
);

// user enable disable
const disableUser = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const user =
      await AdminService.disableUser(
        req.params.userId as string,
        req.user!.id
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: user,
      }
    );
  }
);

const enableUser = catchAsync(
  async (
    req: AuthRequest,
    res: Response
  ) => {

    const user =
      await AdminService.enableUser(
        req.params.userId as string
      );

    return sendResponse(
      res,
      StatusCode.OK,
      {
        success: true,
        data: user,
      }
    );
  }
);

export const adminController = {
  getAllUsers,
  getUserById,
  changeRole,
  deleteUser,
  getDashboardStats,
  enableUser,
  disableUser,
  getAllArticles,
};