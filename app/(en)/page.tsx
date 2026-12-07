import type { Metadata } from "next";
import Link from "next/link";

import AutoVideo from "@/components/AutoVideo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroFilm from "@/components/HeroFilm";
import { CONTACT_EMAIL, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("en", "/");

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "420 Street",
  legalName: "Caird Capital Pty Ltd",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/favicon.png`,
  email: CONTACT_EMAIL,
  description: "Compliance, capital and cashflow for medical cannabis exporters, starting in Thailand.",
  founder: { "@type": "Person", name: "Gen Caird" },
  areaServed: ["TH", "AU", "DE", "GB", "CH"],
};

export default function IndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header lang="en" path="/" />
      <main>
        <section className="dark hero">
          <div className="wrap">
            <p className="label">Compliance · Capital · Cashflow</p>
            <h1>Turn compliance into cashflow.</h1>
            <div className="hero-row">
              <div>
                <p className="hero-sub">One record for medical cannabis exporters, from licence to payment.</p>
                <p className="lede">Every licence, certificate, test result and permit is checked against your buyer's market and kept current. Your cash plan shows the gap before the buyer pays. And the same record is what lenders will draw on as capital opens.</p>
                <div className="actions">
                  <Link className="btn btn-copper" href="/contact">Get started <span className="arrow" aria-hidden="true">→</span></Link>
                  {" "}
                  <Link className="text-link" href="/how-it-works">How it works</Link>
                </div>
              </div>
              <ul className="hero-meta" aria-label="Platform status">
                <li><span>Compliance records</span><span className="on">Live</span></li>
                <li><span>Cash planning</span><span className="on">Live</span></li>
                <li><span>Capital and early payment</span><span>Opening next</span></li>
                <li><span>Origin</span><span>Thailand</span></li>
                <li><span>Markets</span><span>EU · UK · Switzerland · Australia</span></li>
              </ul>
            </div>
            {/* FILM: plays automatically (muted, as browsers require). To update it, replace public/assets/420street-promo.mp4 and public/assets/promo-poster.jpg, keeping the names. */}
            <HeroFilm lang="en" />
            <p className="hero-note"><span>Live in Thailand. Now onboarding growers, exporters, importers and lending partners.</span><span>Presented at AICEF 2026, Bangkok</span></p>
          </div>
        </section>

        <div className="ticker" aria-label="What 420 Street checks">
          <div className="ticker-track">
            <ul>
              <li>Thai GACP</li>
              <li>EU-GMP release</li>
              <li>Ph. Eur. 3028</li>
              <li>TGO 93</li>
              <li>Export permits</li>
              <li>Import permits</li>
              <li>Certificates of analysis</li>
              <li>Licence renewals</li>
              <li>Duplicate invoice checks</li>
              <li>Named sign-off</li>
              <li>Full activity log</li>
            </ul>
            <ul aria-hidden="true">
              <li>Thai GACP</li>
              <li>EU-GMP release</li>
              <li>Ph. Eur. 3028</li>
              <li>TGO 93</li>
              <li>Export permits</li>
              <li>Import permits</li>
              <li>Certificates of analysis</li>
              <li>Licence renewals</li>
              <li>Duplicate invoice checks</li>
              <li>Named sign-off</li>
              <li>Full activity log</li>
            </ul>
          </div>
        </div>

        <section className="section" id="who">
          <div className="wrap">
            <div className="intro">
              <div>
                <p className="label">One record. Three jobs.</p>
                <h2>Others store your paperwork. We make it count.</h2>
              </div>
              <p>A folder of certificates doesn't release a batch, plan your cash or open a credit line. One checked record does all three, in the order the money follows.</p>
            </div>
            <div className="pillars">
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">Compliance</span>
                  <span className="status live">Live</span>
                </div>
                <h3>Export-ready, every shipment.</h3>
                <p>Proof a buyer can release against.</p>
                <ul>
                  <li>Licences, GACP, EU-GMP release and export and import permits in one record.</li>
                  <li>Certificates of analysis reviewed against the destination's rules: Ph. Eur. for Europe, TGO 93 for Australia.</li>
                  <li>Renewals flagged 120 days before expiry.</li>
                  <li>Every item signed off by a named reviewer, with the date.</li>
                </ul>
              </div>
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">Cashflow</span>
                  <span className="status live">Live</span>
                </div>
                <h3>See the gap before it hits.</h3>
                <p>Plan from harvest to payment.</p>
                <ul>
                  <li>When each buyer is due to pay, invoice by invoice.</li>
                  <li>How long you'll wait, and what you need to cover in the meantime.</li>
                  <li>A warning before cash drops below your minimum.</li>
                  <li className="next">Next: draw on an accepted invoice instead of waiting out payment terms.</li>
                </ul>
              </div>
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">Capital</span>
                  <span className="status">Opening next</span>
                </div>
                <h3>Lender-ready, not just paperwork-ready.</h3>
                <p>Evidence before exposure.</p>
                <ul>
                  <li>Approved export invoices shared with lending partners, with the compliance behind them attached.</li>
                  <li>A duplicate check on every invoice before it's shared.</li>
                  <li>Capital released in stages, each one tied to proof on the record.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="dark product">
          <div className="wrap product-grid">
            <div>
              <p className="label">The record</p>
              <h2>Every decision, on the record.</h2>
              <p className="small">A sample exporter's record: every requirement approved or flagged, a cash plan that shows the gap before the buyer pays, and an invoice prepared for lenders after a duplicate check. Every decision is recorded with a name and the date. Illustrative data.</p>
            </div>
            <figure>
              {/* Silent product loop: plays automatically and repeats. */}
              <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/record-poster.jpg" aria-label="The 420 Street platform: a compliance record, a cash plan and an invoice prepared for lenders">
                <source src="/assets/record-loop.mp4" type="video/mp4" />
              </AutoVideo>
            </figure>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="compare-head">
              <div>
                <p className="label">How we compare</p>
                <h2>Most compliance stops at the certificate. Ours carries on to payment.</h2>
              </div>
            </div>
            <div className="table-scroll">
              <table className="compare">
                <thead>
                  <tr>
                    <th></th>
                    <th>Compliance consultant</th>
                    <th>Bank loan</th>
                    <th>Trade marketplace</th>
                    <th className="us">420 Street</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Record checked against each buyer's market</td>
                    <td>Once, at certification</td>
                    <td>No</td>
                    <td>Partly</td>
                    <td className="us">Yes, and kept current</td>
                  </tr>
                  <tr>
                    <td>Keep your own buyers and labs</td>
                    <td>Yes</td>
                    <td>Yes</td>
                    <td>Often tied to their network</td>
                    <td className="us">Yes</td>
                  </tr>
                  <tr>
                    <td>A cut of every trade</td>
                    <td>No</td>
                    <td>No</td>
                    <td>Usually</td>
                    <td className="us">No. Subscription, plus a fee when you use capital</td>
                  </tr>
                  <tr>
                    <td>Plans your cash to payment</td>
                    <td>No</td>
                    <td>No</td>
                    <td>No</td>
                    <td className="us">Yes</td>
                  </tr>
                  <tr>
                    <td>Lender sees the evidence</td>
                    <td>No</td>
                    <td>You assemble it</td>
                    <td>No</td>
                    <td className="us">Built in, opening next</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">Capital and early payment open once the required approvals are in place.</p>
          </div>
        </section>

        <section className="why section" id="why-now" aria-labelledby="why-title">
          <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/farm-poster.jpg" aria-hidden="true">
            <source src="/assets/farm.mp4" type="video/mp4" />
          </AutoVideo>
          <div className="wrap">
            <p className="label">Why now</p>
            <h2 id="why-title">Good exporters are turned away for missing proof.</h2>
            <div className="stats">
              <div>
                <div className="stat">17</div>
                <p>quarters in a row that Thai bank lending to SMEs has shrunk, to Q3 2026.</p>
                <a href="https://www.nationthailand.com/business/economy/40073619">The Nation</a>
              </div>
              <div>
                <div className="stat">60–70%</div>
                <p>of Thai SME loan applications rejected, according to the Bank of Thailand governor.</p>
                <a href="https://theedgemalaysia.com/node/817429">The Edge</a>
              </div>
              <div>
                <div className="stat">$2.5tn</div>
                <p>global trade finance gap, in US dollars, with SMEs hit hardest.</p>
                <a href="https://www.adb.org/what-we-do/trade-supply-chain-finance-program/tf">Asian Development Bank</a>
              </div>
            </div>
            <p className="why-foot">Thailand's central bank names missing information as a key barrier to lending. A checked record closes that gap.</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <blockquote className="quote">“Buying compliance isn't a strategy. Building it in the order the money can follow is.”</blockquote>
            <p className="quote-by"><span><strong>Gen Caird, CA</strong> <span className="muted">&nbsp;Founder · Speaker, AICEF 2026 Bangkok</span></span></p>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap">
            <h2>Bring us your next order.</h2>
            <p>We'll show you what it needs to ship, what it means for your cash, and what it can unlock.</p>
            <div className="actions">
              <Link className="btn" href="/contact">I'm an exporter <span className="arrow" aria-hidden="true">→</span></Link>
              {" "}
              <Link className="btn" href="/contact">I'm an importer <span className="arrow" aria-hidden="true">→</span></Link>
              {" "}
              <Link className="btn" href="/contact">I'm a lender <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
