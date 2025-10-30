import { JwtPayload } from '@shoppingappcart/common';
declare global {
    namespace Express {
        interface Request {
            currentUser?: JwtPayload;
            uploaderError?: Error;
        }
    }
}
