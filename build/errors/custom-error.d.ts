export declare abstract class CustomError extends Error {
    abstract statusCode: number;
    constructor(message: string);
    abstract generateErrors(): {
        message: string;
        field?: string;
    }[];
}
