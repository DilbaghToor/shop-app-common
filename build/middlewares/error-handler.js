"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const custom_error_1 = require("../errors/custom-error");
const errorHandler = (err, req, res, next) => {
    if (err instanceof custom_error_1.CustomError) {
        res.status(err.statusCode).json({ errors: err.generateErrors() });
        return;
    }
    throw new Error(err.message.toString());
    9;
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error-handler.js.map