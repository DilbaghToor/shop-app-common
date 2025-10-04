import { CustomError } from "../errors/custom-error";
import {Request, Response, NextFunction, ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler  = (err: Error, req: Request, res:Response, next: NextFunction) => {
    if(err instanceof CustomError) {
         res.status(err.statusCode).json({errors: err.generateErrors( )});
         return;

    }
    throw new Error(err.message.toString())
9}