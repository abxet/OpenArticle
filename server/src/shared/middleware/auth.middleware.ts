import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../types/authRequest";


export const auth = (
    req: AuthRequest,
    res: Response,
    next: NextFunction,
) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json(
            {
                success: false,
                message: "Unauthorised"
            }
        );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
        id: string;
        role: string;
    };

    req.user = {
        id: decoded.id,
        role: decoded.role as any
    };

    next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        })
    }
}
