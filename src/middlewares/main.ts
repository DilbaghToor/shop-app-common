import { AppModule } from './module';
import express from 'express';
import { JwtPayload } from '@shoppingappcart/common';

declare global {
    namespace Express {
        interface Request {
            currentUser?: JwtPayload;
            uploaderError?: Error
        }
    }
}


const bootstrap = () => {
    const app = express();
    const appModule = new AppModule(express()) 

    appModule.start()
}

bootstrap();