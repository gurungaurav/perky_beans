import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function openGoogleMaps() {
  // You can use the actual coordinates of Perky Beans here
  const address = "Perky Beans, Pokhara, Nepal";
  // This URL will open Google Maps with the location
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;
  window.open(mapsUrl, "_blank");
}
