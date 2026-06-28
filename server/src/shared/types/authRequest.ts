import { Request } from "express";
import { UserRole } from "../constants/role";

export interface AuthRequest extends Request {
    user?:{
        id: string,
        role: UserRole
    }
};
