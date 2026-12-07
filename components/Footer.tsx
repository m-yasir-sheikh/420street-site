import Link from "next/link";

import { CONTACT_EMAIL, localePath, type Lang } from "@/lib/site";

const TEXT = {
  en: {
    platform: "Platform",
    howItWorks: "How it works",
    whoItsFor: "Who it's for",
    company: "Company",
    about: "About",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
    contactHeading: "Contact",
    location: "Western Australia",
    disclaimer:
      "Capital and early-payment services launch once the required approvals are in place. Until then, nothing on this site is an offer of finance, or legal or financial advice. Product screens show illustrative data.",
    trading: "trading as",
  },
  th: {
    platform: "แพลตฟอร์ม",
    howItWorks: "วิธีการทำงาน",
    whoItsFor: "เหมาะสำหรับใคร",
    company: "บริษัท",
    about: "เกี่ยวกับเรา",
    contact: "ติดต่อเรา",
    privacy: "ความเป็นส่วนตัว",
    terms: "ข้อกำหนดการใช้งาน",
    contactHeading: "ติดต่อ",
    location: "รัฐเวสเทิร์นออสเตรเลีย",
    disclaimer:
      "บริการด้านเงินทุนและการรับเงินก่อนกำหนดจะเปิดให้บริการเมื่อได้รับการอนุมัติที่จำเป็นครบถ้วนแล้ว จนกว่าจะถึงเวลานั้น ข้อมูลบนเว็บไซต์นี้ไม่ถือเป็นข้อเสนอในการจัดหาเงินทุนหรือคำแนะนำทางกฎหมายหรือทางการเงินแต่อย่างใด หน้าจอของแพลตฟอร์มแสดงข้อมูลตัวอย่างเท่านั้น",
    trading: "ในชื่อทางการค้า",
  },
};

export default function Footer({ lang }: { lang: Lang }) {
  const t = TEXT[lang];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <img src="/assets/420street-logo-stacked-white.png" alt="420 street" />
          </div>
          <div className="foot-links">
            <div>
              <h2>{t.platform}</h2>
              <ul>
                <li><Link href={localePath("/how-it-works", lang)}>{t.howItWorks}</Link></li>
                <li><Link href={`${localePath("/", lang)}#who`}>{t.whoItsFor}</Link></li>
              </ul>
            </div>
            <div>
              <h2>{t.company}</h2>
              <ul>
                <li><Link href={localePath("/about", lang)}>{t.about}</Link></li>
                <li><Link href={localePath("/contact", lang)}>{t.contact}</Link></li>
                <li><Link href={localePath("/privacy", lang)}>{t.privacy}</Link></li>
                <li><Link href={localePath("/terms", lang)}>{t.terms}</Link></li>
                <li><a href="https://www.linkedin.com/in/gen-caird-CA">LinkedIn</a></li>
              </ul>
            </div>
            <div>
              <h2>{t.contactHeading}</h2>
              <ul>
                <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                <li><a href="https://line.me/ti/p/~420street">LINE: 420street</a></li>
                <li>{t.location}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="legal">
          <p>{t.disclaimer}</p>
          <p>&copy; 2026 Caird Capital Pty Ltd {t.trading} 420 Street&trade; &middot; ABN 30 693 472 534</p>
        </div>
      </div>
    </footer>
  );
}
