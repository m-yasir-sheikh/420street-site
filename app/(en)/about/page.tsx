import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/about");

export default function AboutPage() {
  return (
    <>
      <Header lang="en" path="/about" current="about" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">About</p>
            <h1>We're building the record that lets cannabis trade like any other export.</h1>
            <p className="lede">Other industries learned long ago to secure the buyer before the build and to pay against documents. We're bringing that discipline to medical cannabis, starting with compliance.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div>
              <p className="label">Founder</p>
              <h2>Gen Caird, CA</h2>
              <p className="muted" style={{ marginTop: "10px" }}>Founder, 420 Street · Chartered Accountant</p>
            </div>
            <div className="prose">
              <p>Gen is a Chartered Accountant who founded 420 Street to bring the discipline of finance to the cannabis export trade: prove it first, then fund it.</p>
              <blockquote className="quote" style={{ fontSize: "26px", marginTop: "28px" }}>“Buying compliance isn't a strategy. Building it in the order the money can follow is.”</blockquote>
              <p style={{ marginTop: "28px" }}>Spoke at AICEF 2026, Strategic Forum V, Bangkok: “The Strategy behind Compliance”.</p>
              <p><a className="text-link" href="https://www.linkedin.com/in/gen-caird-CA">LinkedIn</a> &nbsp;·&nbsp; <a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a></p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">How we work</p>
              <h2>Four rules we keep.</h2>
            </div>
            <ol className="steps" style={{ gridTemplateColumns: "1fr 1fr", marginTop: "0" }}>
              <li><h3>Act only against proof</h3><p>Nothing irreversible happens until the proof is on the record.</p></li>
              <li><h3>A person signs it off</h3><p>Software checks and flags. A named person signs every item.</p></li>
              <li><h3>You own your record</h3><p>We share it only with the buyers and lenders you approve.</p></li>
              <li><h3>Build in the order money can follow</h3><p>Buyer first, then licence, then batch, then capital.</p></li>
            </ol>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">Where we're at</p>
              <h2>What's live and what's next.</h2>
            </div>
            <div className="prose">
              <ul className="facts">
                <li><span>Compliance records</span><span>Onboarding now</span></li>
                <li><span>Platform, with repeat checks automated</span><span>In build</span></li>
                <li><span>Capital, released in stages</span><span>Next</span></li>
                <li><span>Cashflow on accepted invoices</span><span>In development</span></li>
              </ul>
              <p className="note">We'll launch capital and cashflow once the required approvals are in place, so you can rely on them from day one.</p>
            </div>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>Bring us your next order.</h2>
            <Link className="btn btn-copper" href="/contact">Get in touch</Link>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
