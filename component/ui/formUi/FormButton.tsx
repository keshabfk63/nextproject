import { cn } from "@/lib/Utils";
import { FormButtonProps } from "@/lib/types/ButtonTypes";
export default function FormButton({
  children,
  className,
  ...props
}: Readonly<FormButtonProps>) {
  return (
    <button
      {...props}
      className={cn(
        "border rounded-lg cursor-pointer  w-30 self-center bg-blue-500 hover:bg-blue-700 text-white transition-all duration-500",
        className
      )}
    >
      {children}
    </button>
  );
}
