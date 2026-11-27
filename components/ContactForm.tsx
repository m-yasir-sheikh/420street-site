"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

import { CONTACT_EMAIL, MESSAGE_MAX_LENGTH, localePath, type Lang } from "@/lib/site";

const ROLES = [
  { value: "Cultivator", en: "Cultivator", th: "ผู้ปลูก" },
  { value: "Importer", en: "Importer", th: "ผู้นำเข้า" },
  { value: "Lender or investor", en: "Lender or investor", th: "ผู้ให้สินเชื่อหรือนักลงทุน" },
  { value: "Other", en: "Other", th: "อื่น ๆ" },
];

const COUNTRIES = [
  { value: "Thailand", en: "Thailand", th: "ประเทศไทย" },
  { value: "Australia", en: "Australia", th: "ออสเตรเลีย" },
  { value: "Germany", en: "Germany", th: "เยอรมนี" },
  { value: "United Kingdom", en: "United Kingdom", th: "สหราชอาณาจักร" },
  { value: "Other", en: "Other", th: "อื่น ๆ" },
];

const TEXT = {
  en: {
    iAm: "I'm a",
    name: "Name",
    email: "Email",
    company: "Company",
    website: "Company website",
    websitePlaceholder: "e.g. yourcompany.com",
    country: "Country",
    chooseCountry: "Choose a country",
    phone: "Phone, WhatsApp or LINE",
    phonePlaceholder: "Number or LINE ID",
    message: "What do you need?",
    optional: "(optional)",
    submit: "Request a call",
    sending: "Sending…",
    privacyNote: "We only use your details to reply to you.",
    privacyLink: "Privacy policy",
    thanks: "Thanks, we've got your message. We'll be in touch soon.",
    emailFallback: "Your email app should open with this message ready to send. If it doesn't, copy it and email it to ",
    copy: "Copy message",
    copied: "Copied",
  },
  th: {
    iAm: "ฉันเป็น",
    name: "ชื่อ",
    email: "อีเมล",
    company: "บริษัท",
    website: "เว็บไซต์บริษัท",
    websitePlaceholder: "เช่น yourcompany.com",
    country: "ประเทศ",
    chooseCountry: "เลือกประเทศ",
    phone: "หมายเลขโทรศัพท์ WhatsApp หรือ LINE",
    phonePlaceholder: "หมายเลขโทรศัพท์หรือ LINE ID",
    message: "คุณต้องการอะไร?",
    optional: "(ไม่บังคับตอบ)",
    submit: "ขอนัดคุย",
    sending: "กำลังส่ง…",
    privacyNote: "เราใช้ข้อมูลของคุณเพื่อตอบกลับเท่านั้น",
    privacyLink: "นโยบายความเป็นส่วนตัว",
    thanks: "ขอบคุณ เราได้รับข้อความของคุณแล้ว และจะติดต่อกลับเร็ว ๆ นี้",
    emailFallback: "แอปอีเมลของคุณควรเปิดขึ้นพร้อมข้อความที่พร้อมส่ง หากแอปไม่เปิดขึ้น ให้คัดลอกข้อความนี้แล้วส่งอีเมลไปที่ ",
    copy: "คัดลอกข้อความ",
    copied: "คัดลอกแล้ว",
  },
};

type Status = { kind: "thanks" } | { kind: "email"; href: string; body: string } | null;

function field(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

/** Builds a pre-written email so a visitor can still reach us if the form service fails. */
function buildEmail(data: FormData) {
  const role = field(data, "role");
  const subject = "420 Street enquiry" + (role ? ` (${role})` : "");
  const body =
    `Name: ${field(data, "name")}\n` +
    `Email: ${field(data, "email")}\n` +
    `Company: ${field(data, "company") || "-"}\n` +
    `Website: ${field(data, "website") || "-"}\n` +
    `Country: ${field(data, "country") || "-"}\n` +
    `Phone / WhatsApp / LINE: ${field(data, "phone") || "-"}\n` +
    `I'm a: ${role}\n\n${field(data, "message")}`;
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { href, body };
}

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const copyBox = useRef<HTMLTextAreaElement>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  function sendByEmail(data: FormData) {
    const email = buildEmail(data);
    const a = document.createElement("a");
    a.href = email.href;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setCopied(false);
    setStatus({ kind: "email", ...email });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Spam trap: people never see the hidden "_gotcha" box, bots fill it in.
    if (field(data, "_gotcha")) {
      form.reset();
      setStatus({ kind: "thanks" });
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(`Contact API returned ${response.status}`);
      form.reset();
      setStatus({ kind: "thanks" });
    } catch {
      sendByEmail(data);
    } finally {
      setSending(false);
    }
  }

  function copyMessage() {
    const box = copyBox.current;
    if (!box) return;
    box.select();
    const done = () => setCopied(true);
    const fallback = () => {
      try {
        if (document.execCommand("copy")) done();
      } catch {
        /* Nothing more we can do; the text is selected for manual copying. */
      }
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(box.value).then(done, fallback);
    else fallback();
  }

  const optional = <span className="small">{t.optional}</span>;

  return (
    <form id="contact-form" onSubmit={handleSubmit}>
      <fieldset>
        <legend>{t.iAm}</legend>
        <div className="radios">
          {ROLES.map((role, i) => (
            <label key={role.value}>
              <input type="radio" name="role" value={role.value} defaultChecked={i === 0} /> {role[lang]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field"><label htmlFor="f-name">{t.name}</label><input id="f-name" type="text" name="name" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="f-email">{t.email}</label><input id="f-email" type="email" name="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="f-company">{t.company} {optional}</label><input id="f-company" type="text" name="company" autoComplete="organization" /></div>
      <div className="field"><label htmlFor="f-website">{t.website} {optional}</label><input id="f-website" type="text" inputMode="url" name="website" autoComplete="url" placeholder={t.websitePlaceholder} /></div>
      <div className="field">
        <label htmlFor="f-country">{t.country} {optional}</label>
        <select id="f-country" name="country" defaultValue="">
          <option value="">{t.chooseCountry}</option>
          {COUNTRIES.map((country) => (
            <option key={country.value} value={country.value}>{country[lang]}</option>
          ))}
        </select>
      </div>
      <div className="field"><label htmlFor="f-phone">{t.phone} {optional}</label><input id="f-phone" type="tel" name="phone" autoComplete="tel" placeholder={t.phonePlaceholder} /></div>
      <div className="field"><label htmlFor="f-msg">{t.message}</label><textarea id="f-msg" name="message" maxLength={MESSAGE_MAX_LENGTH} required></textarea></div>
      <div className="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn btn-dark" type="submit" disabled={sending}>{sending ? t.sending : t.submit}</button>
      <p className="small" style={{ marginTop: "14px" }}>{t.privacyNote} <Link className="text-link" href={localePath("/privacy", lang)}>{t.privacyLink}</Link></p>
      <div id="form-msg" className="form-msg" role="status" hidden={!status}>
        {status?.kind === "thanks" && t.thanks}
        {status?.kind === "email" && (
          <>
            <p>
              {t.emailFallback}
              <a className="text-link" href={status.href}>{CONTACT_EMAIL}</a>.
            </p>
            <textarea
              ref={copyBox}
              readOnly
              value={status.body}
              rows={6}
              style={{ width: "100%", marginTop: "12px", font: "inherit", fontSize: "14px", padding: "10px", border: "1px solid var(--line)", borderRadius: "6px", background: "transparent" }}
            />
            <button type="button" className="btn btn-dark" style={{ marginTop: "12px" }} onClick={copyMessage}>
              {copied ? t.copied : t.copy}
            </button>
          </>
        )}
      </div>
    </form>
  );
}
