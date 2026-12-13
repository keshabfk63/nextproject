import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...input: ClassValue[]) {
  return twMerge(clsx(input));
}
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getImageUrl = (url: string) => {
  if (!url) return "";
  if (url.startsWith("http://localhost:9006"))
    return url.replace("http://localhost:9006", API_URL ?? "");
  if (url.startsWith("/")) return `${API_URL ?? ""} ${url}`;
  return url;
};
