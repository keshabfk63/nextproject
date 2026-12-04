"use client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  IRegisterCredentials,
  RegisterCredentialsDto,
} from "@/lib/types/AuthTypes";
import { zodResolver } from "@hookform/resolvers/zod";
import Formlabel from "../ui/formUi/FormLabel";
import FormInput from "../ui/formUi/FormInput";
import FormImageUpload from "../ui/formUi/FormImageUpload";
import FormButton from "../ui/formUi/FormButton";
import axiosClient from "@/lib/http/apiConfig";
import handleBackendFormError from "../utilities/FormErrorHandler";

export default function Client2RegisterPage(){
const router=useRouter();
    const {
        register,
        control,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
      } = useForm<IRegisterCredentials>({
        defaultValues: {
          name: "",
          email: "",
          phone: "",
          address: "",
          password: "",
          confirmpassword: "",
          image: undefined,
          acceptTerms:false,
        },
        // Note: Ensure your Zod schema (RegisterCredentialsDto) also handles the omission of 'role'
        resolver: zodResolver(RegisterCredentialsDto), 
      });
    
      const registers = async (data:IRegisterCredentials) => {
        try{
          const formData=new FormData();
          Object.entries(data).forEach(([key,value])=>{
            if(value!==undefined && value !==null){
              if(typeof value ==="boolean"){
                formData.append(key,String(value));
              }else{
                formData.append(key,value as string | Blob);
              }
            }
          });
          const response=await axiosClient.post("user/register",formData,{headers:{
            "Content-Type":"multipart/form-data",
          },});
          console.log("User sucessfully registered on server:",response);
          //for notice of success
          router.push(`/register/otpverify?email=${encodeURIComponent(data.email)}`);
          
        }catch(exception){
          console.error("Registration errors detail:",exception)
          handleBackendFormError(exception as Record<string,string>,setError);
        }

      };
    return <>
    <div className="flex min-h-screen w-full items-center justify-center my-5">
        <div className="w-full sm:max-w-md bg-white border border-slate-200/80 shadow-xl px-6 py-8 rounded-xl">
          <h2 className="font-sans font-bold text-2xl tracking-tight mb-6 text-slate-800 text-center">
            Register here
          </h2>

          <form onSubmit={handleSubmit(registers, (formErrors)=>{
            console.log("All validation errors",formErrors);
            console.log("Terms error",formErrors.acceptTerms);
          })} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 items-center mb-2">
              <Formlabel htmlFor="image" className="self-start">
                Profile Photo
              </Formlabel>
              <FormImageUpload
                id="image"
                name="image"
                control={control}
                errorMsg={errors?.image?.message as string}
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1.5">
                <Formlabel htmlFor="name">Name</Formlabel>
                <FormInput
                  type="text"
                  id="name"
                  name="name"
                  control={control}
                  errorMsg={errors?.name?.message}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="email">Email</Formlabel>
              <FormInput
                type="email"
                id="email"
                name="email"
                control={control}
                errorMsg={errors?.email?.message}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="phone">Phone</Formlabel>
              <FormInput
                type="tel"
                id="phone"
                name="phone"
                control={control}
                errorMsg={errors?.phone?.message}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="address">Address</Formlabel>
              <FormInput
                type="text"
                id="address"
                name="address"
                control={control}
                errorMsg={errors?.address?.message}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="password">Password</Formlabel>
              <FormInput
                type="password"
                id="password"
                name="password"
                control={control}
                errorMsg={errors?.password?.message}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="confirmPassword">ConfirmPassword</Formlabel>
              <FormInput
                type="password"
                id="confirmPassword"
                name="confirmpassword"
                control={control}
                errorMsg={errors?.confirmpassword?.message}
              />
            </div>

            <div className="flex flex-col gap-1 mt-2">
          <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
            <input 
              type="checkbox" 
              {...register("acceptTerms")} 
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
            />
            <span>Accept our terms and conditions</span>
          </label>
          {errors.acceptTerms?.message && (
            <p className="text-xs font-medium text-red-500 mt-0.5">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

            <FormButton
              disabled={isSubmitting}
              className="rounded-lg w-32 self-center bg-blue-600 font-medium mt-4 py-2.5 text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              {isSubmitting ? "Registering..." : "Register"}
            </FormButton>
          </form>
        </div>
      </div>
    
    </>
}