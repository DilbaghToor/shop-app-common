import { Request, Response, NextFunction } from "express";
declare global {
    namespace Express {
        interface Req extends Request {
            currentUser?: any;
            session?: any;
        }
    }
}
export declare const currentUser: (jwt_key: string) => (req: Request, res: Response, next: NextFunction) => void;
