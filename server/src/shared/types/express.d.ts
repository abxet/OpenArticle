import { UserRole } from "../constants/role";

// DECLARE A GLOBAL USER
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                role: UserRole;
            }
        }
    }
}

export {}

// This is not working for some reasons :(