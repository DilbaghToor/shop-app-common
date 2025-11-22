import mongoose  from "mongoose";
import { UserDoc } from "../auth/user.interface";
import { CartProductDoc } from "./cart-product.interfaces";

export interface CartDoc extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    user: UserDoc | string;
    products: Array<CartProductDoc | string>;
    totalPrice: number;
    customer_id? : string 
}


export interface CartModel extends mongoose.Model<CartDoc> {}