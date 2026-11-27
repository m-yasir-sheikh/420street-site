import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/terms");

export default function TermsPage() {
  return (
    <>
      <Header lang="en" path="/terms" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">Terms</p>
            <h1>Website terms of use</h1>
            <p className="lede">The terms that apply when you use this website. Last updated 27 November 2026.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="prose policy">
              <h2>Who we are</h2>
              <p>This website is run by Caird Capital Pty Ltd (ABN 30 693 472 534), trading as 420 Street, based in Western Australia. By using this website, you agree to these terms.</p>
              <h2>General information only</h2>
              <p>Everything on this website is general information about our platform and our plans. It isn't legal, financial, tax or regulatory advice, and it doesn't take your circumstances into account. Get your own professional advice before you act on it.</p>
              <h2>No offer of finance</h2>
              <p>Our capital and cashflow services are in development and will launch once the required approvals are in place. Nothing on this website is an offer, invitation or recommendation to borrow, lend or invest. Examples, figures and product screens are illustrative only.</p>
              <h2>Accuracy</h2>
              <p>We work to keep this website accurate and up to date, but regulations change often and we can't guarantee that every detail is complete or current.</p>
              <h2>Our content</h2>
              <p>The 420 Street name, logo, text, images and videos on this website belong to us or the people who licensed them to us. You're welcome to share links to our pages, but please don't copy or reuse our content for commercial purposes without our written permission.</p>
              <h2>Links to other websites</h2>
              <p>We link to some other websites, such as LinkedIn. We don't control them and aren't responsible for their content or how they handle your information.</p>
              <h2>Our liability</h2>
              <p>To the extent the law allows, we aren't liable for any loss or damage that comes from using this website or relying on its content. Nothing in these terms excludes any right you have under the Australian Consumer Law or any other law that can't be excluded.</p>
              <h2>The 420 Street platform</h2>
              <p>These terms cover this website only. If you join our pilot, your use of the platform is covered by the separate terms you'll agree to when you join. How we handle your personal information is set out in our <Link className="text-link" href="/privacy">privacy policy</Link>.</p>
              <h2>Changes to these terms</h2>
              <p>We may update these terms from time to time. The date at the top of this page shows when they last changed.</p>
              <h2>Governing law</h2>
              <p>These terms are governed by the law of Western Australia, and the courts of Western Australia have jurisdiction over any dispute about them.</p>
              <h2>Contact</h2>
              <p>Questions about these terms? Email <a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a>.</p>
            </div>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>Questions about these terms?</h2>
            <a className="btn btn-copper" href="mailto:gen@420street.com.au">Email us</a>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
