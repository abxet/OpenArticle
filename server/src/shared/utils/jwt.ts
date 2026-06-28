// IMPORT 
import jwt from "jsonwebtoken";

// FUNCTION TO GENRATE TOKEN
export const genrateToken = (
    payload : object
) => {
    return jwt.sign(
        payload,
        process.env.JWT_SECRET!,
        {
            expiresIn: "7d",
        }
    );
}