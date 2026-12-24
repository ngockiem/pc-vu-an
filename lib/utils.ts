import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-lg",
            "display-lg-mobile",
            "display-md",
            "display-md-mobile",
            "headline-lg",
            "headline-md",
            "title-lg",
            "title-md",
            "body-lg",
            "body-md",
            "label-lg",
            "label-md",
            "label-sm",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatVND(amount: number): string {
  return `${Math.round(amount).toLocaleString("vi-VN")}₫`;
}

export function calcDiscountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/**
 * Returns 2 uppercase characters from a user's full name.
 * Example: "Nguyễn Minh Khang" -> "MK", "Trần An" -> "TA", "An" -> "AN"
 */
export function getInitials(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "VA";
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toLocaleUpperCase("vi-VN");
  }
  const secondLast = parts[parts.length - 2];
  const last = parts[parts.length - 1];
  return `${secondLast.charAt(0)}${last.charAt(0)}`.toLocaleUpperCase("vi-VN");
}

/**
 * Returns an abbreviated display name suitable for headers.
 * Example: "Nguyễn Minh Khang" -> "N.M. Khang", "Trần An" -> "T. An", "Khang" -> "Khang"
 */
export function getShortName(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length <= 1) return parts[0] ?? "";
  const last = parts[parts.length - 1];
  const prefix = parts
    .slice(0, -1)
    .map((p) => `${p.charAt(0).toLocaleUpperCase("vi-VN")}.`)
    .join("");
  return `${prefix} ${last}`;
}

