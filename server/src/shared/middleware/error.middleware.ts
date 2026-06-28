// IMPORTS 
import { Response, Request, NextFunction, } from "express";

import AppError from "../errors/AppError";
import { StatusCode } from "../constants/statusCode";

// ERR HANDLER
const globalErrorHandle = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    let statusCode = StatusCode.INTERNAL_SERVER_ERROR;
    let message = "Something went wrong";

    if ( err instanceof AppError ) {
        statusCode = err.statusCode;
        message = err.message;
    } else if ( err instanceof Error ) {
        message = err.message;
    }

    res.status(statusCode).json(
        {
            success: false,
            message,
        }
    );

}

// EXPORT
export default globalErrorHandle;