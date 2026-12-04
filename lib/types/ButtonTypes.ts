import { ComponentProps } from "react";

export interface FormButtonProps extends ComponentProps<"button"> {
  children: React.ReactNode;
  className?: string;
}
