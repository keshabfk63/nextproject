"use client"

import React, { Suspense, useRef, useState } from "react"
import FormButton from "../ui/formUi/FormButton"
import { useSearchParams,useRouter } from "next/navigation";
import axiosClient from "@/lib/http/apiConfig";
import { AxiosError } from "axios";


 function OtpFormCore(){
    const searchParams=useSearchParams();
    const router=useRouter();
    const email=searchParams.get("email")||"your email";
    const [errorMsg, setErrorMsg]=useState("");
    const [isSubmitting,setIsSubmitting]=useState(false);
    const [otp,setOtp]=useState<string[]>(new Array(6).fill(""));
    const inputRefs=useRef<(HTMLInputElement | null)[]>([]);

    //to identify which index the element reach
    const handleChange=(element:HTMLInputElement,index:number)=>{
        const value=element.value.replace(/[^0-9]/g,""); //to make sure only numbers
        if(!value) return

        const newOtp=[...otp];
        newOtp[index]=value.substring(value.length-1);
        setOtp(newOtp);

        if(index<5 && element.value){
            inputRefs.current[index+1]?.focus()
        }
    }

    const handleKeyDown=(e:React.KeyboardEvent<HTMLInputElement>,index:number)=>{
        if(e.key==="Backspace"){
            const newOtp=[...otp];
            if(!otp[index]&&index>0){
                newOtp[index-1]="";
                setOtp(newOtp)
                inputRefs.current[index-1]?.focus();

            }else{
                newOtp[index]="";
                setOtp(newOtp)
            }
        }

    }
    const handlePaste=(e:React.ClipboardEvent<HTMLInputElement>)=>{
        e.preventDefault();
        const pastedData=e.clipboardData.getData("text").trim().replace(/[^0-9]/g,"")
        if (pastedData.length===6){
            const newOtp=pastedData.split("");
            setOtp(newOtp);
            inputRefs.current[5]?.blur()
        }
    }
    const handleSubmit= async (e:React.FormEvent)=>{
        e.preventDefault();
        const finalOtp=otp.join("");
        if(finalOtp.length<6){
          setErrorMsg("please enter the full 6-digit otp code");
          return;
        }
        setIsSubmitting(true);
        setErrorMsg("");
        try{
          const response=await axiosClient.post("/user/register-otp-verify",{
            email:email,
            otp:finalOtp
          })
          console.log("Account activated sucessfully:",response.data)
          router.push("/login");

        }catch(exception){
          console.error(exception)
        const err=exception as AxiosError<{message?:string}>;
          setErrorMsg(err.response?.data?.message || "Invalid OTP code. Please try again.")
        }finally{
          setIsSubmitting(false);
        }

    }
    return <>
     <div className="flex items-center justify-center min-h-[70vh] px-4">
      
      {/* Visual Form Card Container */}
      <form 
        onSubmit={handleSubmit} 
        className="flex items-center justify-center flex-col w-full max-w-md p-6 bg-white sm:border sm:border-slate-200 sm:rounded-2xl sm:shadow-md transition-all"
      >
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">Verify your identity</h2>
          <p className="text-sm text-slate-500 mt-1">
            Enter the OTP we just sent to <span className="font-medium text-slate-700">{email}</span>
          </p>
        </div>
        {errorMsg && (
          <p className="text-sm font-medium text-red-500 text-center mb-2 bg-red-50 p-2 rounded-lg w-full">
            {errorMsg}
          </p>
        )}

        {/* Input boxes grid (responsive sizing) */}
        <div className="flex flex-row justify-center gap-2 sm:gap-3 my-4 w-full">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              pattern="\d*"
              maxLength={1}
              value={digit}
              ref={(el) => { inputRefs.current[index] = el }}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              // Upgraded UI attributes: larger, rounder, handles touch focus better on mobile
              className="border border-slate-300 rounded-xl text-center font-semibold text-lg text-slate-800 w-11 h-11 sm:w-12 sm:h-12 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            />
          ))}
        </div>

        <div className="w-full mt-4">
          <FormButton disabled={isSubmitting} className="w-full py-3 bg-slate-950 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors">
            {isSubmitting ?"Verifying...":"Verify code"}
          </FormButton>
        </div>
      </form>

    </div>
  
    </>
}
export default function OtpVerify(){
  return(<Suspense fallback={<div className="flex  items-center justify-center min-h-[70vh]" >Loading tracker...</div>}>
    <OtpFormCore/>
  </Suspense>)
}