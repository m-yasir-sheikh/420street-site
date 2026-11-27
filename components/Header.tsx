import Link from "next/link";

import { localePath, type Lang, type SitePath } from "@/lib/site";

const TEXT = {
  en: {
    home: "420 Street home",
    nav: "Main",
    howItWorks: "How it works",
    about: "About",
    getStarted: "Get started",
    switchLabel: "ภาษาไทย",
    switchText: "ไทย",
  },
  th: {
    home: "หน้าแรก 420 Street",
    nav: "เมนูหลัก",
    howItWorks: "วิธีการทำงาน",
    about: "เกี่ยวกับเรา",
    getStarted: "เริ่มต้นใช้งาน",
    switchLabel: "English",
    switchText: "EN",
  },
};

interface HeaderProps {
  lang: Lang;
  /** English path of the current page, used for the language switch. */
  path: SitePath;
  current?: "how-it-works" | "about" | "contact";
}

export default function Header({ lang, path, current }: HeaderProps) {
  const t = TEXT[lang];
  const other: Lang = lang === "en" ? "th" : "en";
  const ariaCurrent = (page: HeaderProps["current"]) => (current === page ? "page" : undefined);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href={localePath("/", lang)} aria-label={t.home}>
          <img src="/assets/420street-wordmark-white.png" alt="420 street" />
        </Link>
        <nav className="nav" aria-label={t.nav}>
          <Link href={localePath("/how-it-works", lang)} aria-current={ariaCurrent("how-it-works")}>{t.howItWorks}</Link>
          <Link href={localePath("/about", lang)} aria-current={ariaCurrent("about")}>{t.about}</Link>
          {/* Plain <a>: each language has its own root layout, so switching is a full page load anyway. */}
          <a className="lang" href={localePath(path, other)} hrefLang={other} lang={other} aria-label={t.switchLabel}>{t.switchText}</a>
          <Link className="nav-cta" href={localePath("/contact", lang)} aria-current={ariaCurrent("contact")}>{t.getStarted}</Link>
        </nav>
      </div>
    </header>
  );
}
