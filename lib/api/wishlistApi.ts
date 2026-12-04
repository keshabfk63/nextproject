import axiosClient from "../http/apiConfig"

export const addToWishlist=async (productId:string)=>{
    return await axiosClient.post(`/wishlist/add/${productId}`);
};
export const getWishlist=async()=>{
    return await axiosClient.get("/wishlist");
}
export const removeFromWishlist=async(productId:string)=>{
    return await axiosClient.delete(`/wishlist/remove/${productId}`);
}