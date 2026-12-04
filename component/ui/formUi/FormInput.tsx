"use client";
import { FormInputPropsType } from "@/lib/types/FormTypes";
import { cn } from "@/lib/Utils";
import { FieldValues, useController } from "react-hook-form";

export default function FormInput<T extends FieldValues>({
  id,
  type,
  name,
  placeholder,
  className,
  required,
  control,
  errorMsg,
}: Readonly<FormInputPropsType<T>>) {
  const { field } = useController({
    name: name,
    control: control,
  });
  return (
    <>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className={cn(
          "border rounded-md focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-500",
          className
        )}
        {...field}
      />
      <span className="text-red-800 font-light">{errorMsg}</span>
    </>
  );
}
