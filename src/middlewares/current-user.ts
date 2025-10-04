import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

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

export const currentUser = (jwt_key: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.session?.jwt) {
      return next();
    }

    try {
      const payload = jwt.verify(req.session.jwt, jwt_key) as JwtPayload;
      req.currentUser = payload;
    } catch (err) {
      return next(err);
    }

    next();
  };
};
