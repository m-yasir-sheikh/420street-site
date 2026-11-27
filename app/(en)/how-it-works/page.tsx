import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/how-it-works");

export default function HowItWorksPage() {
  return (
    <>
      <Header lang="en" path="/how-it-works" current="how-it-works" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">How it works</p>
            <h1>Compliance first. Capital and cashflow are built on top of it.</h1>
            <p className="lede">Compliance records come first, starting with our Thai pilot. Funding and early payment are in development and will use the same record once the approvals are in place.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div>
              <p className="label">Step 1 · In pilot</p>
              <h2>Compliance, built backwards from the buyer's sign-off.</h2>
            </div>
            <div className="prose">
              <p>No batch reaches patients until the importer is satisfied it meets their market's rules. In Europe, a Qualified Person signs off every batch. We build the record they ask for: a named buyer, licences with every expiry tracked, GACP and GMP certificates on file, and test results matched to the buyer's specification.</p>
              <p>Software checks every item against the rules for your route and flags what's missing or about to expire. A named person reviews and signs off every item.</p>
              <ul className="facts">
                <li><span>Licences and permits</span><span>Expiry tracked</span></li>
                <li><span>GACP certification</span><span>Renewal flagged early</span></li>
                <li><span>GMP partner</span><span>Certificate on file</span></li>
                <li><span>Batch tests</span><span>Checked against spec</span></li>
                <li><span>Sign-off</span><span>Named reviewer, dated</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">Step 2 · In development</p>
              <h2>Funding that follows your proof.</h2>
            </div>
            <div className="prose">
              <p>We're building funding that is released in stages, each one matched to something already proven on the record. If a licence lapses or a batch fails its tests, the next stage waits.</p>
              <p>Nothing irreversible is spent without the proof behind it.</p>
              <p className="note">Illustration only. Not an offer of finance.</p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">Step 3 · In development</p>
              <h2>Paid on acceptance, not on payment terms.</h2>
            </div>
            <div className="prose">
              <p>Cultivators often wait weeks or months after delivery to be paid, while the next batch needs funding now. We're building a way to draw on an accepted invoice, backed by the same record. It's designed to work like this:</p>
              <ol style={{ margin: "18px 0 0", paddingLeft: "20px" }}>
                <li>The buyer accepts the delivery.</li>
                <li>You draw on the invoice.</li>
                <li>The buyer pays the invoice.</li>
                <li>The balance comes to you.</li>
              </ol>
              <p className="note">Illustration only. Not an offer of finance.</p>
            </div>
          </div>
        </section>

        <section className="dark section">
          <div className="wrap split">
            <div>
              <h2>Build it once. Use it for every batch.</h2>
            </div>
            <p className="muted prose">Your record carries forward, so each new order starts from proof you already have instead of a new pile of paperwork.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div>
              <p className="label">Questions</p>
              <h2>What people usually ask.</h2>
            </div>
            <div>
              <details>
                <summary>Who checks the record?</summary>
                <p>A named person reviews and signs off every item. Software checks and flags; people decide.</p>
              </details>
              <details>
                <summary>Who owns my data?</summary>
                <p>You do. We only share your record with the buyers and lenders you approve.</p>
              </details>
              <details>
                <summary>Which markets do you work with?</summary>
                <p>We're starting with Thai-grown medical cannabis supplied to licensed importers in Europe and Australia. Get in touch if you work elsewhere.</p>
              </details>
              <details>
                <summary>Do you provide finance?</summary>
                <p>Not yet. Capital and cashflow are in development, and we'll launch them once the required approvals are in place. You can register your interest now.</p>
              </details>
              <details>
                <summary>What does it cost?</summary>
                <p>It depends on the size of your operation and what you need. Get in touch and we'll talk it through.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>Start your record.</h2>
            <Link className="btn btn-copper" href="/contact">Get started</Link>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
