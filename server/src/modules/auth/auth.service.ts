//IMPORTS
import express from 'express'
import bcrypt from 'bcryptjs'
import { ILoginUser, IRegisterUser } from './auth.interface'
import { genrateToken } from '../../shared/utils/jwt'
import { User } from '../user/user.model'
import AppError from '../../shared/errors/AppError'
import { StatusCode } from '../../shared/constants/statusCode'



// RESGISTER
const registerUser = async (
    payload: IRegisterUser
) => {
    // check if user already exists
    const user_already_exist = await User.findOne({email: payload.email});
    if (user_already_exist) {
        throw new AppError(StatusCode.BAD_REQUEST, "User already exist");
    }

    // hash password
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // create new user with hashed password
    const user = await User.create({...payload, password: hashedPassword});

    // block user log if not an active user
    if (!user.isActive) {
        throw new AppError(
            StatusCode.FORBIDDEN,
            "Account has been disabled"
        );
    }
    
    // remove the password in response
    const userObj = user.toObject();
    
    delete (userObj as any).password;    
    
    return userObj;
}

// LOGIN 
const loginUser = async (
    payload : ILoginUser
) => {
    // check if user exist
    const user = await User.findOne({email: payload.email}).select("+password");
    if (!user) {
        throw new AppError(StatusCode.BAD_REQUEST, "Invalid Credentials");
    }

    // compare the password
    const password_matched = await bcrypt.compare(payload.password, user.password);

    if(!password_matched) {
        throw new AppError(StatusCode.BAD_REQUEST, "Invalid Credentials");
    }


    // genrate token
    const token = genrateToken({
        id: user._id,
        role: user.role,
    });
    
    const userObject = user.toObject();
    const { password, ...user_object } = userObject;

    // response
    return {token, user_object};
}

// EXPORTS 
export const AuthService = { registerUser, loginUser };