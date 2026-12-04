"use client";

import { FormInputPropsType } from "@/lib/types/FormTypes";
import { cn } from "@/lib/Utils";
import { useState } from "react";
import { FieldValues, useController } from "react-hook-form";
import Image from "next/image";

export default function FormImageUpload<T extends FieldValues>({
  id,
  name,
  className,
  control,
  errorMsg,
}: Readonly<Omit<FormInputPropsType<T>, "type" | "placeholder">>) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const {
    field: { onChange, ref },
  } = useController({
    name: name,
    control: control,
  });

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <label
        htmlFor={id}
        className={cn(
          "group relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-slate-300 bg-slate-50 transition-all duration-300 hover:border-blue-500 hover:bg-slate-100 focus-within:ring-blue-100",
          className,
        )}
      >
        {previewUrl ? (
          <Image
            src={previewUrl}
            alt="Upload preview"
            fill
            sizes="96px"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center text-center px-2 text-slate-400 group-hover:text-blue-500 transition-colors">
            <span className="text-xs font-medium">Upload Image</span>
          </div>
        )}
      </label>

      <input
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        ref={ref}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onChange(file);
            setPreviewUrl(URL.createObjectURL(file));
          }
        }}
      />
      {errorMsg && (
        <span className="text-red-800 font-light text-sm">{errorMsg}</span>
      )}
    </div>
  );
}
