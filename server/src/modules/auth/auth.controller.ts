// IMPORTS
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import sendResponse from '../../shared/utils/sendResponse';
import { catchAsync } from '../../shared/utils/catchAsync';
import { StatusCode } from '../../shared/constants/statusCode';

// REGISTER CONTROLLER
const register = 
catchAsync(
async (
    req: Request, 
    res: Response,
) => { 
    const user = await AuthService.registerUser(req.body);
    return sendResponse(
        res,
        StatusCode.CREATED,
        {
            success: true,
            data: user,
        }
    );   
}
);

// LOGIN CONTORLLER
const login = 
catchAsync(
async (
    req: Request, 
    res: Response,
) => {
    const result = await AuthService.loginUser(req.body);
    return sendResponse(
        res,
        StatusCode.OK,
        {
            success: true,
            data: result,
        }
    );  
}
);

// EXPORTS
export const authController = {
    register,
    login
}