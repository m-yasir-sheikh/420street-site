import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/contact");

export default function ContactPage() {
  return (
    <>
      <Header lang="en" path="/contact" current="contact" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">Get started</p>
            <h1>Tell us who you are and what you need.</h1>
            <p className="lede">Cultivators, importers and lenders are all welcome. We'll reply personally.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap form-grid">
            {/* The form sends to FORM_ENDPOINT in public/assets/site.js. Field names are what arrive in the email. */}
            <ContactForm lang="en" />
            <div className="aside">
              <h2>What happens next</h2>
              <ol>
                <li>A short call to understand your buyer, market and timing.</li>
                <li>We map what your record needs, in the order the money can follow.</li>
                <li>You start building it, with each item checked and signed off by a named person.</li>
              </ol>
              <h2>Or contact us directly</h2>
              <p><a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a></p>
              <p style={{ marginTop: "8px" }}><a className="text-link" href="https://line.me/ti/p/~420street">LINE: 420street</a></p>
              <p style={{ marginTop: "8px" }}><a className="text-link" href="https://www.linkedin.com/in/gen-caird-CA">LinkedIn</a></p>
              <p className="small" style={{ marginTop: "14px" }}>Based in Western Australia. Starting with Thai supply to Australia and Europe.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
