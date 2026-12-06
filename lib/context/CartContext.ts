"use client";

import { createContext } from "react";
import { ICartContext } from "../types/CartTypes";

const CartContext=createContext<ICartContext>({
    cart:null,
    cartCount:0,
    loading:true,
    getCart:async()=>{},
    addToCart:async()=>{}
});
export default CartContext;