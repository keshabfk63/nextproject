import { FormInputPropsType } from "@/lib/types/FormTypes";
import { cn } from "@/lib/Utils";
import { FieldValues, useController } from "react-hook-form";

export default function FormRole<T extends FieldValues>({
  name,
  control,
  errorMsg,
}: Readonly<Omit<FormInputPropsType<T>, "id" | "type" | "placeholder">>) {
  const {
    field: { value, onChange },
  } = useController({
    name: name,
    control: control,
  });
  return (
    <>
      <div className="flex flex-col gap-1.5 w-full">
        <div className="grid grid-cols-2 gap-4">
          <label
            className={cn(
              "flex flex-col items-center p-3 border rounded-xl cursor-pointer transition-all select-none",
              value === "customer"
                ? "border-blue-600 bg-blue-50/50 ring-2  ring-blue-100"
                : "border-slate-200 bg-slate-50 hover:bg-slate-100/70",
            )}
          >
            <input
              type="radio"
              name={name}
              value="customer"
              checked={value === "customer"}
              onChange={() => onChange("customer")}
              className="sr-only"
            />
            <span className="font-semibold text-sm text-slate-800">
              Customer
            </span>
            <span className="text-xs text-slate-500 mt-0.5 text-center">
              I want to buy goods
            </span>
          </label>

          <label
            className={cn(
              "flex flex-col items-center p-3 border rounded-xl cursor-pointer transition-all select-none",
              value === "seller"
                ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-100"
                : "border-slate-200 bg-slate-50 hover:bg-slate-100/70",
            )}
          >
            <input
              type="radio"
              name={name}
              value="seller"
              checked={value === "seller"}
              onChange={() => onChange("seller")}
              className="sr-only"
            />
            <span className="font-semibold text-sm text-slate-800">Seller</span>
            <span className="text-xs text-slate-500 mt-0.5 text-center">
              I want to list products
            </span>
          </label>
        </div>

        {errorMsg && (
          <span className="text-red-800 font-light text-sm">{errorMsg}</span>
        )}
      </div>
    </>
  );
}
