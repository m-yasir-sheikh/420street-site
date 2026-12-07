import type { Metadata } from "next";

export type Lang = "en" | "th";

export const SITE_URL = "https://420street.com.au";
export const CONTACT_EMAIL = "gen@420street.com.au";

/** Upper bound on an enquiry message, to stop oversized spam submissions. */
export const MESSAGE_MAX_LENGTH = 5000;

export const PATHS = ["/", "/how-it-works", "/about", "/contact", "/privacy", "/terms"] as const;
export type SitePath = (typeof PATHS)[number];

const TH_DESCRIPTION =
  "420 Street ช่วยผู้ส่งออกกัญชาทางการแพทย์ไทยจัดทำบันทึกข้อมูลการปฏิบัติตามกฎระเบียบที่ตรวจทานแล้ว ทั้งใบอนุญาต GACP EU-GMP ผลวิเคราะห์ (CoA) และใบอนุญาตส่งออก ให้ผู้นำเข้าและผู้ให้สินเชื่อตรวจสอบได้";

interface PageMeta {
  title: string;
  description: string;
  /** Shorter title for link previews, when it differs from the page title. */
  ogTitle?: string;
}

const PAGE_META: Record<SitePath, Record<Lang, PageMeta>> = {
  "/": {
    en: {
      title: "420 Street | Compliance, capital and cashflow for cannabis exporters",
      description:
        "Turn compliance into cashflow. One checked record for Thai medical cannabis exporters: licences, GACP, EU-GMP, CoAs and permits, ready for importers and lenders.",
    },
    th: {
      title: "420 Street | การปฏิบัติตามกฎระเบียบ เงินทุน และกระแสเงินสดสำหรับผู้ส่งออกกัญชา",
      description: TH_DESCRIPTION,
    },
  },
  "/how-it-works": {
    en: {
      title: "How it works | Compliance, capital and cashflow | 420 Street",
      ogTitle: "How it works | 420 Street",
      description:
        "How 420 Street checks licences, GACP and EU-GMP certificates, test results and permits against each buyer's market, and keeps the record current.",
    },
    th: { title: "วิธีการทำงาน | 420 Street", description: TH_DESCRIPTION },
  },
  "/about": {
    en: {
      title: "About 420 Street | Founded by Gen Caird, CA",
      ogTitle: "About | 420 Street",
      description:
        "420 Street is building the record that lets cannabis trade like any other export. Founded by Chartered Accountant Gen Caird.",
    },
    th: { title: "เกี่ยวกับเรา | 420 Street", description: TH_DESCRIPTION },
  },
  "/contact": {
    en: {
      title: "Contact 420 Street | Thai cannabis exporters, importers and lenders",
      ogTitle: "Contact | 420 Street",
      description:
        "Talk to 420 Street about your next cannabis export order, supplier checks or lending. Thai growers, exporters, importers and lenders welcome.",
    },
    th: { title: "ติดต่อเรา | 420 Street", description: TH_DESCRIPTION },
  },
  "/privacy": {
    en: {
      title: "Privacy policy | 420 Street",
      description: "How 420 Street collects, uses and protects personal information on this website.",
    },
    th: { title: "นโยบายความเป็นส่วนตัว | 420 Street", description: TH_DESCRIPTION },
  },
  "/terms": {
    en: { title: "Website terms of use | 420 Street", description: "The terms of use for the 420 Street website." },
    th: { title: "ข้อกำหนดการใช้งานเว็บไซต์ | 420 Street", description: TH_DESCRIPTION },
  },
};

/** Maps an English path to its URL in the given language, e.g. ("/about", "th") -> "/th/about". */
export function localePath(path: SitePath, lang: Lang): string {
  if (lang === "en") return path;
  return path === "/" ? "/th" : `/th${path}`;
}

export function pageMetadata(lang: Lang, path: SitePath): Metadata {
  const { title, description, ogTitle = title } = PAGE_META[path][lang];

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
      title: ogTitle,
      description,
      url: localePath(path, lang),
      images: ["/assets/og-image.jpg"],
      locale: lang === "th" ? "th_TH" : "en_AU",
    },
  };
}
