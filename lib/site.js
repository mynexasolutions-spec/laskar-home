// Business contact details, used across the whole site
export const BUSINESS_NAME = "Laskar Full Home Deep Cleaning";
export const PHONE = "917002389602"; // country code first, no "+" or spaces
export const PHONE_DISPLAY = "+91 70023 89602";
export const EMAIL = "shabuddinlaskar1299@gmail.com";
export const mailLink = `mailto:${EMAIL}`;

export const AREAS = ["Narsingi", "Manikonda", "Kokapet"];

export const telLink = `tel:+${PHONE}`;

export const waMessage = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const waLink = (service = "a home deep cleaning") =>
  waMessage(`Hi Laskar, I want to book ${service}.`);

export const SOCIAL = [
  { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/sahabuddin4901" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/share/1933UmN9gh/" },
];

// Your live domain (no trailing slash). Change this, or set NEXT_PUBLIC_SITE_URL on the host.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
