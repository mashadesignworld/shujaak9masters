/**
 * Central business configuration.
 * Every brand name, contact detail and the WhatsApp number lives here.
 * Phase 4 will let the admin override these from the `site_settings` table;
 * this file stays as the fallback.
 */
export const siteConfig = {
  name: "Shujaa K9 Masters",
  tagline: "Dogs · Care · Happiness",
  slogan: "Healthy Dogs. Happy Families.",
  description:
    "Discover your next companion, shop trusted dog products and access professional grooming and training services.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: { code: "KES", locale: "en-KE" },

  whatsapp: {
    // Digits only, with country code.
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254723914651",
  },

  contact: {
    email: "hello@shujaak9masters.co.ke",
    phone: "+254 723 914 651",
    address: "Nairobi, Kenya (placeholder address)",
    hours: [
      { days: "Monday – Friday", time: "8:00 am – 6:00 pm" },
      { days: "Saturday", time: "9:00 am – 5:00 pm" },
      { days: "Sunday", time: "Closed" },
    ],
  },

  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/",
  },

  announcement: {
    left: "Happy Dogs. Healthier Lives.",
    centre: "Quality Products | Professional Services | Trusted Care",
  },
} as const;

export type SiteConfig = typeof siteConfig;
