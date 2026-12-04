import { UseFormSetError, FieldValues, Path } from "react-hook-form";

interface ServerErrorResponse{
    response?:{
        data?:{
            message?:string;
            errordetail?:Record<string,string>;
        }
    }
}
export default function handleBackendFormError<T extends FieldValues>(exception:ServerErrorResponse,setError:UseFormSetError<T>):void{
    const serverMessage=exception.response?.data?.message || "";
    const errorDetails=exception.response?.data?.errordetail;
    if(serverMessage.includes("E11000")){
        if(serverMessage.includes("email")){
            setError("email" as Path<T>,{
                type:"server",
                message:"This email address is already registered.",
            });
            return;

        }
        if(serverMessage.includes("phone")){
            setError("phone" as Path<T>,{
                type:"server",
                message:"This phone number is already in use.",
            });
            return;
        } 
    }
    if(errorDetails && typeof errorDetails==="object"){
        Object.entries(errorDetails).forEach(([fieldName,message])=>{
            setError(fieldName as Path<T>,{
                type:"server",
                message:message as string
            });
        });
        return;
    }

    setError("root" as Path<T>,{
        type:"server",
        message:"something went wrong. Please try again later.",
    });



}