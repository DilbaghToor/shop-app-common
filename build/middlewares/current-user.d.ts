import { Request, Response, NextFunction } from "express";
declare global {
    interface JwtPayload {
        email: string;
        userId: string;
    }
    namespace Express {
        interface Request {
            currentUser?: JwtPayload;
            session?: {
                jwt?: string;
            };
        }
    }
}
export declare const currentUser: (jwt_key: string) => (req: Request, res: Response, next: NextFunction) => void;
