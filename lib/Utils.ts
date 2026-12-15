import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...input: ClassValue[]) {
  return twMerge(clsx(input));
}
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getImageUrl = (url: string) => {
  if (!url) return "";
  const baseUrl = (API_URL ?? "").replace(/\/+$/, "");

  if (url.startsWith("http://localhost:9006")) {
    const cleanPath = url
      .replace("http://localhost:9006", "")
      .replace(/^\/+/, "");
    return baseUrl ? `${baseUrl}/${cleanPath}` : `/${cleanPath}`;
    return url.replace("http://localhost:9006", API_URL ?? "");
  }
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const cleanPath = url.replace(/^\/+/, "");
  return baseUrl ? `${baseUrl}/${cleanPath}` : `/${cleanPath}`;
};
