import type { Metadata } from "next";
import Link from "next/link";

import AutoVideo from "@/components/AutoVideo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroFilm from "@/components/HeroFilm";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/");

export default function IndexPage() {
  return (
    <>
      <Header lang="en" path="/" />
      <main>
        <section className="dark hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <p className="label">Compliance, capital and cashflow</p>
                <h1>The record that gets cannabis <em>funded.</em></h1>
                <p className="hero-sub">Built for medical cannabis. Expanding into other regulated markets.</p>
                <p className="lede">420 Street helps medical cannabis cultivators get licensed and prove their product to overseas buyers. Every requirement is checked against the evidence and kept current, so lenders can rely on the same record.</p>
                <div className="actions">
                  <Link className="btn btn-copper" href="/contact">Get started</Link>
                  {" "}
                  <Link className="text-link" href="/how-it-works">How it works</Link>
                </div>
                <p className="hero-note">Now onboarding Thai growers and exporters, importers and lending partners.<br />Presented at AICEF 2026, Bangkok.</p>
              </div>
              {/* FILM: plays automatically (muted, as browsers require). To update it, replace public/assets/420street-promo.mp4 and public/assets/promo-poster.jpg, keeping the names. */}
              <HeroFilm lang="en" />
            </div>
          </div>
        </section>

        <section className="section" id="film">
          <div className="wrap">
            <div className="film-head" style={{ marginBottom: "0" }}>
              <h2>Others file your paperwork. We make it <em>count.</em></h2>
              <p className="muted">Storing documents is the easy part. 420 Street checks every requirement against the evidence, keeps it current and turns it into a record importers can rely on and lenders can check.</p>
            </div>
          </div>
        </section>

        <section className="section" id="who" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">Who it's for</p>
              <h2>Start with the step in front of you.</h2>
              <p className="muted" style={{ marginTop: "18px" }}>What you prove for one step stays on the record, so the next one starts from evidence you already have.</p>
            </div>
            <ul className="rows">
              <li><h3>Getting licensed</h3><p>Every requirement listed, with the evidence for each and a clear view of what's still missing.</p><span className="status live">In pilot</span></li>
              <li><h3>Exporting</h3><p>Certificates, test results and batch records an importer can check before release, with expiries flagged early.</p><span className="status live">In pilot</span></li>
              <li><h3>Raising capital</h3><p>Funding that opens once every requirement is verified and current. Lenders see the proof before they commit.</p><span className="status">In development</span></li>
              <li><h3>Tracking cashflow</h3><p>Each trade followed from invoice to payment, with the option to be paid on an accepted delivery.</p><span className="status">In development</span></li>
            </ul>
          </div>
        </section>

        <section className="section" id="paths" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <p className="label">Two sides of one shipment</p>
            <div className="paths">
              <div className="path">
                <h2>For growers and exporters</h2>
                <p className="muted">Get export-ready, and stay ready.</p>
                <ul className="checks">
                  <li>Every licence, certificate and test result in one record, checked against your buyer's market.</li>
                  <li>Expiries flagged before they can hold up a shipment.</li>
                  <li>A record buyers can check, and lenders will be able to fund against once approvals are in place.</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-dark" href="/contact">Start your record</Link>
                </div>
              </div>
              <div className="path">
                <h2>For importers</h2>
                <p className="muted">Know what you're buying before it ships.</p>
                <ul className="checks">
                  <li>Supplier licences, GACP certificates and test results checked against your market's rules.</li>
                  <li>Every item signed off by a named person, with the date.</li>
                  <li>Expiry alerts on the suppliers you rely on.</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-dark" href="/contact">Talk to us</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dark section product">
          <div className="wrap">
            <p className="label">The record</p>
            <figure>
              {/* Silent product loop: plays automatically and repeats. */}
              <AutoVideo autoPlay muted loop playsInline preload="auto" poster="/assets/record-poster.jpg" aria-label="The 420 Street platform: a compliance record, an evidence review and an expiry warning">
                <source src="/assets/record-loop.mp4" type="video/mp4" />
              </AutoVideo>
              <figcaption className="small">A sample cultivator's record: what's required, the evidence behind each item, and expiries flagged early. A reviewer verifies, asks for changes or rejects, and every decision is recorded with their name and the date.</figcaption>
            </figure>
          </div>
        </section>

        <section className="band" aria-labelledby="farm">
          <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/farm-poster.jpg" aria-hidden="true">
            <source src="/assets/farm.mp4" type="video/mp4" />
          </AutoVideo>
          <div className="wrap">
            <h2 id="farm">The record starts <em>at the farm.</em></h2>
            <p>Licences, the GACP certificate and test results go on the record as they're issued, not when a buyer asks for them.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="label">From farm to payment</p>
            <h2 style={{ fontSize: "clamp(30px,3.4vw,42px)", maxWidth: "18em" }}>One record follows the batch all the way to the buyer's payment.</h2>
            <ol className="steps">
              <li><h3>Grow</h3><p>On a DTAM GACP-certified farm.</p></li>
              <li><h3>Test</h3><p>Results matched to the buyer's specification.</p></li>
              <li><h3>Ship</h3><p>Under the export and import permits for each consignment.</p></li>
              <li><h3>Release</h3><p>The importer checks the record and releases the batch.</p></li>
              <li><h3>Get paid</h3><p>When the buyer accepts the delivery.</p></li>
            </ol>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <p className="label">How we compare</p>
            <h2 style={{ fontSize: "clamp(28px,3vw,38px)", maxWidth: "20em" }}>Most compliance work stops at the certificate. Ours carries on to funding and payment.</h2>
            <div className="table-scroll">
              <table className="compare">
                <thead>
                  <tr>
                    <th></th>
                    <th>Compliance consultant</th>
                    <th>Bank loan</th>
                    <th>Waiting for the buyer</th>
                    <th className="us">420 Street</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Export-ready record</td>
                    <td>Yes</td>
                    <td>No</td>
                    <td>No</td>
                    <td className="us">Yes, in pilot</td>
                  </tr>
                  <tr>
                    <td>Funds the batch</td>
                    <td>No</td>
                    <td>Usually needs collateral</td>
                    <td>No</td>
                    <td className="us">In development</td>
                  </tr>
                  <tr>
                    <td>Paid on delivery</td>
                    <td>No</td>
                    <td>No</td>
                    <td>When the invoice is due</td>
                    <td className="us">In development</td>
                  </tr>
                  <tr>
                    <td>One record for buyers and lenders</td>
                    <td>No</td>
                    <td>No</td>
                    <td>No</td>
                    <td className="us">Yes, in pilot</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">The compliance platform is in pilot. Capital and cashflow are in development and subject to approvals.</p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <blockquote className="quote">“Buying compliance isn't a strategy. Building it in the order the money can follow is.”</blockquote>
            <p className="quote-by"><strong>Gen Caird, CA</strong> <span className="muted">&nbsp;Founder · Speaker, AICEF 2026 Bangkok</span></p>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>Tell us about your <em>next order.</em></h2>
            <Link className="btn btn-copper" href="/contact">Get started</Link>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
