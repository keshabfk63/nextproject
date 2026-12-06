import { ReactNode, useEffect, useState } from "react";
import CartContext from "../context/CartContext";
import { ICart } from "../types/CartTypes";
import axiosClient from "../http/apiConfig";
import { useAuth } from "../hook/auth";

export default function CartProvider({children}:Readonly<{children:ReactNode}>){
    const{loggedInUser}=useAuth();
    const[cart,setCart]=useState<ICart|null>(null);
    const[loading,setLoading]=useState<boolean>(true);
    const getCart=async()=>{
        try{
            const response=await axiosClient.get("cart") as {
                data:ICart
            };
            setCart(response.data);
        }catch(exception){
            console.log(exception);
        }finally{
            setLoading(false);
        }
    }
    const addToCart=async(productId?:string,quantity:number=1)=>{
        try{
            const response=await axiosClient.post(`cart/add/${productId}`,{quantity}) as {
                data:ICart;
            }
            setCart(response.data);
        }catch(exception){throw exception}
    };


      useEffect(()=>{
        if(!loggedInUser) return;
        const fetchCart=async()=>{
            try{
                const response=await axiosClient.get("cart") as {data:ICart};
                setCart(response.data);
            }catch(exception){
                console.log(exception)
            }finally{
                setLoading(false);
            }
        };
        fetchCart();    

    },[loggedInUser]);

    const activeCart=loggedInUser?cart:null;
    const isLoading=loggedInUser?loading:false;


    const cartCount=cart?.items.reduce(
        (total,item)=> total + item.quantity,0
    )??0;
    
  
    return(
        <CartContext value={{cart:activeCart,cartCount,loading:isLoading,getCart,addToCart}}>
            {children}
        </CartContext>
    )

}