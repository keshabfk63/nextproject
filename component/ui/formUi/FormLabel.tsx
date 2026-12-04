import { cn } from "@/lib/Utils";
import { FormLabelProps } from "@/lib/types/FormTypes";
export default function FormLabel({
  children,
  className,
  ...props
}: Readonly<FormLabelProps>) {
  return (
    <label className={cn("", className)} {...props}>
      {children}
    </label>
  );
}
