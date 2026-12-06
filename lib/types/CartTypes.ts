export interface ICartProduct{
    _id:string;
    name:string;
    slug:string;
    category:string;
    categoryId:{
        _id:string;
        name:string;
        description:string;
        status:string;
    };
    description:string;
    images?:{
        url?:string;
        path?:string;
        filename?:string;
        type?:string;
        size?:string;
    }[];
    price:number;
    afterDiscount?:number;
    discount?:number;
    brand?:string;

}
export interface ICartItems{
    product:ICartProduct;
    quantity:number;
}
export interface ICart{
_id:string;
user:string;
items:ICartItems[];
}
export interface ICartContext{
    cart:ICart|null;
    cartCount:number;
    loading:boolean;
    getCart:()=>Promise<void>
    addToCart:(productId?:string,quantity?:number)=>Promise<void>
}