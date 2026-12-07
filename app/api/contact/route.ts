import { NextResponse } from "next/server";

import { MESSAGE_MAX_LENGTH } from "@/lib/site";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const LOOPS_ENDPOINT = "https://app.loops.so/api/v1/contacts/update";
const LOOPS_FIND_ENDPOINT = "https://app.loops.so/api/v1/contacts/find";

/** Loops rejects any string value in a request body over 500 characters. */
const LOOPS_STRING_MAX_LENGTH = 450;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 200;
const DETAIL_MAX_LENGTH = 200;

const ROLES = ["Cultivator", "Importer", "Lender or investor", "Other"] as const;
type Role = (typeof ROLES)[number];

interface ContactPayload {
  role: unknown;
  name: unknown;
  email: unknown;
  message: unknown;
  company: unknown;
  website: unknown;
  country: unknown;
  phone: unknown;
  _gotcha: unknown;
}

interface Enquiry {
  name: string;
  email: string;
  role: Role;
  message: string;
  company: string;
  website: string;
  country: string;
  phone: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Trims, caps the length and flattens line breaks, so the value is safe in a single-line field. */
function singleLine(value: unknown, maxLength: number): string {
  return isNonEmptyString(value) ? value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength) : "";
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function describeFailure(response: Response): Promise<string> {
  try {
    return `${response.status} ${JSON.stringify(await response.json())}`;
  } catch {
    return String(response.status);
  }
}

/** Emails the enquiry to the company inbox. Throws if it could not be sent. */
async function sendEmail(enquiry: Enquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !from || !to) {
    throw new Error("RESEND_API_KEY, CONTACT_FROM and CONTACT_TO must all be set");
  }

  // Plain text only, so nothing a visitor types can be rendered as HTML in the inbox.
  const text = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `I'm a: ${enquiry.role}`,
    `Company: ${enquiry.company || "-"}`,
    `Website: ${enquiry.website || "-"}`,
    `Country: ${enquiry.country || "-"}`,
    `Phone / WhatsApp / LINE: ${enquiry.phone || "-"}`,
    "",
    enquiry.message,
    "",
    "Sent from the contact form on 420street.com.au. Reply to this email to answer the enquirer.",
  ].join("\n");

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      reply_to: enquiry.email,
      subject: `420 Street enquiry (${enquiry.role}): ${enquiry.name}`,
      text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend rejected the email: ${await describeFailure(response)}`);
  }
}

/**
 * Loops has no "create only if new" flag, so an existing contact is detected up front.
 * On error this returns `true`, which is the safe default: it leaves an unknown
 * contact's existing subscription status untouched rather than overwriting it.
 */
async function contactExists(email: string, apiKey: string): Promise<boolean> {
  try {
    const response = await fetch(`${LOOPS_FIND_ENDPOINT}?email=${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!response.ok) return true;
    const found = await response.json();
    return Array.isArray(found) && found.length > 0;
  } catch {
    return true;
  }
}

/** Keeps a copy of the enquiry on the contact's Loops record. Throws if it could not be saved. */
async function saveToLoops(enquiry: Enquiry, apiKey: string): Promise<void> {
  const [firstName, ...restOfName] = enquiry.name.split(/\s+/);

  const body: Record<string, unknown> = {
    email: enquiry.email,
    firstName,
    source: "420 Street website contact form",
    role: enquiry.role,
    message: enquiry.message.slice(0, LOOPS_STRING_MAX_LENGTH),
    enquiredAt: new Date().toISOString(),
  };

  if (restOfName.length > 0) body.lastName = restOfName.join(" ");

  for (const key of ["company", "website", "country", "phone"] as const) {
    if (enquiry[key]) body[key] = enquiry[key];
  }

  if (!(await contactExists(enquiry.email, apiKey))) {
    // The form asks for no marketing consent, and Loops subscribes every new contact by
    // default, so new contacts are sent `subscribed: false` explicitly. Existing contacts
    // are left alone rather than downgraded, in case they opted in through another channel.
    body.subscribed = false;
  }

  const response = await fetch(LOOPS_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Loops contact upsert failed: ${await describeFailure(response)}`);
  }
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real visitors never see this field, so anything in it is a bot.
  if (isNonEmptyString(payload._gotcha)) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const name = singleLine(payload.name, NAME_MAX_LENGTH);
  const email = singleLine(payload.email, EMAIL_MAX_LENGTH).toLowerCase();
  const message = isNonEmptyString(payload.message) ? payload.message.trim().slice(0, MESSAGE_MAX_LENGTH) : "";

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!ROLES.includes(payload.role as Role)) {
    return NextResponse.json({ error: "Please select who you are." }, { status: 400 });
  }

  if (!message) {
    return NextResponse.json({ error: "Please tell us what you need." }, { status: 400 });
  }

  const enquiry: Enquiry = {
    name,
    email,
    role: payload.role as Role,
    message,
    company: singleLine(payload.company, DETAIL_MAX_LENGTH),
    website: singleLine(payload.website, DETAIL_MAX_LENGTH),
    country: singleLine(payload.country, DETAIL_MAX_LENGTH),
    phone: singleLine(payload.phone, DETAIL_MAX_LENGTH),
  };

  const loopsApiKey = process.env.LOOPS_API_KEY;
  const [emailResult, loopsResult] = await Promise.allSettled([
    sendEmail(enquiry),
    loopsApiKey ? saveToLoops(enquiry, loopsApiKey) : Promise.resolve(),
  ]);

  // Enquiry details are serialised into the log message itself: the Next.js logger
  // drops extra console arguments, and losing a lead to an outage is not acceptable.
  if (loopsResult.status === "rejected") {
    console.error(`[420 Street contact] ${String(loopsResult.reason)} — enquiry: ${JSON.stringify(enquiry)}`);
  }

  // The email is what reaches the team, so only its failure fails the request. The form
  // then falls back to opening the visitor's own email app.
  if (emailResult.status === "rejected") {
    console.error(`[420 Street contact] ${String(emailResult.reason)} — enquiry: ${JSON.stringify(enquiry)}`);
    return NextResponse.json({ error: "We could not send your message." }, { status: 502 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
