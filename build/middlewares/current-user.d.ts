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
export declare const currentUser: (req: Request, res: Response, next: NextFunction) => void;
