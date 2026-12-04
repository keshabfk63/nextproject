"use client";
import { useForm } from "react-hook-form";
import { ICredentials, CredentialsDto } from "@/lib/types/AuthTypes";
import { zodResolver } from "@hookform/resolvers/zod";
import Formlabel from "../ui/formUi/FormLabel";
import FormInput from "../ui/formUi/FormInput";
import FormButton from "../ui/formUi/FormButton";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { BaseSyntheticEvent, useEffect } from "react";
import { useAuth } from "@/lib/hook/auth";
import { useRouter,useSearchParams } from "next/navigation";

export default function ClientLoginPage() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ICredentials>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(CredentialsDto),
  });
  const {login,loggedInUser}=useAuth();
  const router=useRouter();
  const searchParmas=useSearchParams();
  const callbackUrl=searchParmas.get("callbackUrl");
  const redirectPath=callbackUrl?.startsWith("/")&&!callbackUrl.startsWith("//")?callbackUrl:"/";
  useEffect(()=>{
    if(loggedInUser){
      router.replace(redirectPath)
    }
  },[loggedInUser,router,redirectPath])

  const handleLogin = async (data: ICredentials) => {
    try{
      const response=await login(data);
      if(response){
        console.log("Login sucess",response)
      router.replace(redirectPath);
      }else{
        console.log("Login failed:user profile not found");
      }
      
    }catch(exception){
      console.log("Login failed",exception)
    }

    console.log(data);
  };
  return (
    <>
      <div className="flex w-full min-h-screen items-center justify-center">
        <div className="flex flex-col   w-full sm:max-w-sm md:max-w-md bg-white text-slate-900 h-auto shadow-lg shadow-black  px-4 py-8 rounded-xl gap-4">
          <h2 className="font-bold text-center underline font-sans decoration-2">
            LogIn Here
          </h2>
          <form onSubmit={handleSubmit(handleLogin)} className="flex flex-col gap-4">
            <Formlabel>Email:</Formlabel>
            <FormInput
              control={control}
              type="email"
              name="email"
              className="rounded-md focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-500"
              errorMsg={errors?.email?.message}
            />
            <Formlabel>Password:</Formlabel>
            <FormInput
              control={control}
              type="password"
              name="password"
              className="rounded-md focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-500"
              errorMsg={errors?.password?.message}
            />
            <FormButton
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg cursor-pointer  w-30 self-center bg-blue-500 hover:bg-blue-700 text-white transition-all duration-500"
            >
              LogIn
            </FormButton>
            <Link
              onClick={(e: BaseSyntheticEvent) => {
                e.preventDefault();
                signIn("google", { redirectTo: "/" });
              }}
              href=""
              className="w-full border rounded-lg text-center cursor-pointer transition-transform ease-in-out duration-500 transform hover:scale-95"
            >
              Login with Google
            </Link>

            <div className="self-center text-center leading-none">
              <span>or</span>
              <Link
                className="block text-blue-700 tracking-tighter font-light underline "
                href="/register"
              >
                {" "}
                create a new account
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
