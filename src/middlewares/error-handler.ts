import { CustomError } from "../errors/custom-error";
import {Request, Response, NextFunction } from 'express';

export const errorHandler = (err: Error, req: Request, res:Response, next: NextFunction) => {
    if(err instanceof CustomError) {
         res.status(err.statusCode).json({errors: err.generateErrors( )});
         return;

    }

    res.status(500).json({ errors: [{ message: 'something went wrong'}]});
}