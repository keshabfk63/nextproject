interface ImageObject{
    url?:string;
    path?:string;
    filename?:string;
    type?:string;
    size?:string;
}
export default interface Product{
_id:string;
name:string;
slug:string;
category:string;
description:string;
images:ImageObject[];
price:number;
discount:number;
afterDiscount?:number;
brand?:string;
status:"active"|"inactive";
createdAt:string;
}