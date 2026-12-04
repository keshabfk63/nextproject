"use client";
import { useForm } from "react-hook-form";
import {
  IRegisterCredentials,
  RegisterCredentialsDto,
} from "@/lib/types/AuthTypes";
import { zodResolver } from "@hookform/resolvers/zod";
import Formlabel from "../ui/formUi/FormLabel";
import FormInput from "../ui/formUi/FormInput";
import FormButton from "../ui/formUi/FormButton";
import FormImageUpload from "../ui/formUi/FormImageUpload";
export default function ClientRegisterPage() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IRegisterCredentials>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmpassword: "",
      // role: "customer",
      profilePhoto: undefined,
    },
    resolver: zodResolver(RegisterCredentialsDto),
  });
  const login = (data: IRegisterCredentials) => {
    console.log(data);
  };
  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center my-5">
        <div className="w-full  sm:max-w-md bg-white border border-slate-200/80 shadow-xl px-6 py-8 rounded-xl">
          <h2 className="font-sans font-bold text-2xl tracking-tight mb-6 text-slate-800 text-center">
            Register here
          </h2>

          <form onSubmit={handleSubmit(login)} className="flex flex-col gap-4 ">
            <div className="flex flex-col gap-1.5 items-center mb-2">
              <Formlabel htmlFor="profilePhoto" className="self-start">
                Profile Photo
              </Formlabel>
              <FormImageUpload
                id="profilePhoto"
                name="profilePhoto"
                control={control}
                errorMsg={errors?.profilePhoto?.message as string}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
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
              {/* <div className="flex flex-col gap-1.5">
                <Formlabel htmlFor="lastName">Last Name</Formlabel>
                <FormInput
                  type="text"
                  id="lastName"
                  name="lastname"
                  control={control}
                  errorMsg={errors?.lastname?.message}
                />
              </div> */}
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

            {/* <div className="flex flex-col gap-1.5">
              <Formlabel htmlFor="role">Account Type</Formlabel>
              <FormRole
                name="role"
                control={control}
                errorMsg={errors?.role?.message}
              />
            </div> */}

            <label className="flex items-center gap-2 cursor-pointer text-sm  text-slate-600 select-none">
              <input type="checkbox" name="marketing" className="" />
              <span>Accept our terms and conditons</span>
            </label>
            <FormButton
              disabled={isSubmitting}
              className="rounded-lg w-32 self-center bg-blue-600 font-medium mt-4 py-2.5  text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              {isSubmitting ? "Registering..." : "Register"}
            </FormButton>
          </form>
        </div>
      </div>
    </>
  );
}
