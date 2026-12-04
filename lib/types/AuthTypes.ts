import z from "zod";

export const CredentialsDto = z.object({
  email: z.string().min(3, "email is required").email("invalid email"),
  password: z
    .string()
    .min(8, "password must be at least 8 character long")
    .max(20, "password must be at most 20 character"),
});

export type ICredentials = z.infer<typeof CredentialsDto>;

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGES_Types = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];
export const RegisterCredentialsDto = z
  .object({
    name: z
      .string()
      .min(4, "First name is required")
      .max(30, "First name should be within 20 characters"),
    email: z.string().min(3, "email is required").email("invalid email"),
    phone: z
      .string()
      .min(10, "phone number is required")
      .regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format"),
    address: z
      .string()
      .min(5, "Address must be at least 5 character long")
      .max(100, "Address should be within 100 characters"),
    password: z
      .string()
      .min(8, "password must be at least 8 character long")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
        "password must contain an uppercase letter, lowercase letter, number and special character",
      ),
    confirmpassword: z.string().min(1, "confirm password is required"),
    // role:z.string().default("customer"),
   acceptTerms: z.boolean().refine((value) => value === true, {
  message: "You must accept our terms and conditions",
}),
    image: z
      .instanceof(File,{message:"profile is required"})
      .refine((file) => file.size <= MAX_FILE_SIZE, "Max file size is 5MB")
      .refine((file)=>ACCEPTED_IMAGES_Types.includes(file.type),"Only jpeg, jpg, png, webp and gif format are supported"),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Password do not match",
    path: ["confirmpassword"],
  });
export type IRegisterCredentials = z.infer<typeof RegisterCredentialsDto>;

export interface ILoginResponse{
  sessionId:string,
  _id:string,
  name:string,
  email:string,
  role:string,
  status:string

}
export interface IUserProfile{
  _id:string,
  name:string,
  email:string,
  role:string,
  phone:string,
  address:string,
  status:string,
  img:{
    url:string,
    filename:string,
    path:string,
    type:string,
    size:number
  }
  activated:boolean;

}
export interface IAuthContext{
  loggedInUser: IUserProfile | null;
  login(data: ICredentials): Promise<void|IUserProfile>
  getLoggedInUser():Promise<IUserProfile|void>
  logout():Promise<void>
}