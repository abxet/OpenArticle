import { Response } from "express";

interface IResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
}

const sendResponse = <T> (
    res: Response,
    statusCode: number,
    payload: IResponse<T>
) => {
    res.status(statusCode).json(
        {
            success: payload.success,
            message: payload.message,
            data: payload.data,
        }
    );
};

export default sendResponse;