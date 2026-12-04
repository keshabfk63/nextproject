import { ComponentProps, type HTMLInputTypeAttribute } from "react";
import { Control, FieldValues, Path } from "react-hook-form";
export interface FormLabelProps extends ComponentProps<"label"> {
  children: React.ReactNode;
  className?: string;
}

export interface FormInputPropsType<T extends FieldValues> {
  id?: string;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  required?: boolean;
  name: Path<T>;
  className?: string;
  control: Control<T>;
  errorMsg?: string;
}
