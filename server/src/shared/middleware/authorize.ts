// IMPORTS
import { Request, Response, NextFunction } from "express";
import { UserRole } from "../constants/role";
import { AuthRequest } from "../types/authRequest";
import AppError from "../errors/AppError";
import { StatusCode } from "../constants/statusCode";

// AUTHORISATION
export const authorize = 
(...roles: UserRole[]) => (
    req : AuthRequest, 
    res : Response, 
    next : NextFunction,
) => {
    // do the authorisation
    if (!req.user) {
        throw new AppError(
            StatusCode.UNAUTHORIZED,
            "UNAUTHORIZED"
        );
    }

    if (!roles.includes(req.user.role)) {
        throw new AppError(
            StatusCode.FORBIDDEN,
            "FORBIDDEN"
        );
    }

    next();
}
