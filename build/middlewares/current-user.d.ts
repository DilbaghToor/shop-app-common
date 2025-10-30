import { Request, Response, NextFunction } from "express";
declare global {
    interface JwtPayload {
        email: string;
        userId: string;
    }
    interface Req extends Request {
        session?: any;
        currentUser?: any;
        uploaderError?: Error;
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
