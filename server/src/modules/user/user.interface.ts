// IMPORTS
import { Types } from "mongoose";
import { UserRole } from "../../shared/constants/role";

// USER INTERFACE
export interface IUser {
  name      : string;
  email     : string;
  password  : string;
  role      : UserRole;

  bio?      : string;
  avatar?   : string;

  createdAt?: Date;
  updatedAt?: Date;

  bookmarks : Types.ObjectId;
  isActive : boolean;
}