import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Convert Google Drive view URL to export URL for images
export function getDriveImageUrl(id: string) {
  return `https://lh3.googleusercontent.com/d/${id}`;
}
