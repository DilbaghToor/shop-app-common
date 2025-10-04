import { CustomError } from "./custom-error";
export declare class DatabaseConnectionError extends CustomError {
    statusCode: number;
    constructor();
    generateErrors(): {
        message: string;
    }[];
}
