import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <Header lang="en" path="/privacy" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">Privacy</p>
            <h1>Privacy policy</h1>
            <p className="lede">How 420 Street handles the personal information you give us through this website. Last updated 25 November 2026.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="prose policy">
              <h2>Who we are</h2>
              <p>420 Street is a trading name of Caird Capital Pty Ltd (ABN 30 693 472 534), based in Western Australia. If you have any question about your information, email <a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a>.</p>
              <h2>What we collect</h2>
              <p>Only what you choose to send us, through the contact form, by email or on LINE:</p>
              <ul>
                <li>your name and email address</li>
                <li>your company, if you give it</li>
                <li>whether you're a cultivator, importer, lender or investor, or something else</li>
                <li>anything you write in your message</li>
              </ul>
              <p>We don't use advertising or analytics cookies on this website. The site loads its fonts from Google Fonts, which means Google receives your device's IP address when the page loads.</p>
              <h2>Why we collect it</h2>
              <p>To reply to you and talk with you about working together. We don't sell your information, and we don't use it for unrelated marketing.</p>
              <h2>Who we share it with</h2>
              <p>Only the service providers that help us run our email, LINE and this website, and only so they can provide that service. Some of them store data outside Australia and Thailand. We'll never share your information with anyone else unless the law requires it.</p>
              <h2>How long we keep it</h2>
              <p>For as long as we need it to respond to you and keep our business records, and no longer.</p>
              <h2>Your choices</h2>
              <p>You can ask us at any time to see the information we hold about you, correct it or delete it. Email <a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a> and we'll reply within 30 days.</p>
              <p>If you're in Thailand, you also have rights under the Personal Data Protection Act B.E. 2562 (PDPA), including to withdraw consent, object to how we use your data, and complain to the Personal Data Protection Committee. If you're in Australia, you can complain to the Office of the Australian Information Commissioner if you're not satisfied with our response.</p>
              <h2>The 420 Street platform</h2>
              <p>This policy covers this website only. If you use the platform, the information you put on the platform is covered by the separate terms you'll agree to when you join.</p>
            </div>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>Questions about your data?</h2>
            <a className="btn btn-copper" href="mailto:gen@420street.com.au">Email us</a>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
