import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BOTO_SITE_LOGO = "https://evolvetech.eco.br/imagens/logobotowhite1.png";
export const BOTO_HAT_ICON = "https://evolvetech.eco.br/imagens/chapeudoboto.png";
export const BOTO_BG_IMAGE = "https://evolvetech.eco.br/imagens/backgroundboto1.png";
export const STEAM_LOGO_WHITE = "https://cdn.freebiesupply.com/images/large/2x/steam-logo-white.png";

// Convert Google Drive view URL to export URL for images
export function getDriveImageUrl(id: string) {
  return `https://lh3.googleusercontent.com/d/${id}`;
}
