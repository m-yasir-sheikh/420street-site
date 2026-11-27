import type { Metadata } from "next";

export type Lang = "en" | "th";

export const SITE_URL = "https://420street.com.au";
export const CONTACT_EMAIL = "gen@420street.com.au";

/** Loops rejects string values over 500 characters, so the form and API route cap messages below that. */
export const MESSAGE_MAX_LENGTH = 450;

export const PATHS = ["/", "/how-it-works", "/about", "/contact", "/privacy", "/terms"] as const;
export type SitePath = (typeof PATHS)[number];

const DESCRIPTION: Record<Lang, string> = {
  en: "420 Street helps medical cannabis cultivators get licensed, prove their product to overseas buyers and give lenders a record they can check.",
  th: "420 Street ช่วยให้ผู้ปลูกกัญชาทางการแพทย์ได้รับใบอนุญาต แสดงหลักฐานยืนยันคุณภาพสินค้าแก่ผู้ซื้อในต่างประเทศ และจัดเตรียมบันทึกข้อมูลที่ผู้ให้สินเชื่อสามารถตรวจสอบได้",
};

const TITLES: Record<SitePath, Record<Lang, string>> = {
  "/": {
    en: "420 Street | Compliance, capital and cashflow for cannabis cultivators",
    th: "420 Street | การปฏิบัติตามกฎระเบียบ เงินทุน และกระแสเงินสดสำหรับผู้ปลูกกัญชา",
  },
  "/how-it-works": { en: "How it works | 420 Street", th: "วิธีการทำงาน | 420 Street" },
  "/about": { en: "About | 420 Street", th: "เกี่ยวกับเรา | 420 Street" },
  "/contact": { en: "Contact | 420 Street", th: "ติดต่อเรา | 420 Street" },
  "/privacy": { en: "Privacy policy | 420 Street", th: "นโยบายความเป็นส่วนตัว | 420 Street" },
  "/terms": { en: "Website terms of use | 420 Street", th: "ข้อกำหนดการใช้งานเว็บไซต์ | 420 Street" },
};

/** Maps an English path to its URL in the given language, e.g. ("/about", "th") -> "/th/about". */
export function localePath(path: SitePath, lang: Lang): string {
  if (lang === "en") return path;
  return path === "/" ? "/th" : `/th${path}`;
}

export function pageMetadata(lang: Lang, path: SitePath): Metadata {
  const title = TITLES[path][lang];
  const description = DESCRIPTION[lang];

  return {
    title,
    description,
    alternates: {
      canonical: localePath(path, lang),
      languages: {
        en: localePath(path, "en"),
        th: localePath(path, "th"),
        "x-default": localePath(path, "en"),
      },
    },
    openGraph: {
      title,
      description,
      url: localePath(path, lang),
      images: ["/assets/og-image.jpg"],
      locale: lang === "th" ? "th_TH" : "en_AU",
    },
  };
}
