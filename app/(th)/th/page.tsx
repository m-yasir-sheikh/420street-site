import type { Metadata } from "next";
import Link from "next/link";

import AutoVideo from "@/components/AutoVideo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroFilm from "@/components/HeroFilm";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("th", "/");

export default function IndexPage() {
  return (
    <>
      <Header lang="th" path="/" />
      <main>
        <section className="dark hero">
          <div className="wrap">
            <p className="label">การปฏิบัติตามกฎระเบียบ · เงินทุน · กระแสเงินสด</p>
            <h1>เปลี่ยนการปฏิบัติตามกฎระเบียบให้เป็นกระแสเงินสด</h1>
            <div className="hero-row">
              <div>
                <p className="hero-sub">บันทึกข้อมูลชุดเดียวสำหรับผู้ส่งออกกัญชาทางการแพทย์ ตั้งแต่ใบอนุญาตจนถึงการรับชำระเงิน</p>
                <p className="lede">ใบอนุญาต ใบรับรอง ผลการทดสอบ และใบอนุญาตส่งออกทุกฉบับ ได้รับการตรวจสอบเทียบกับข้อกำหนดของตลาดผู้ซื้อและอัปเดตให้เป็นปัจจุบันอยู่เสมอ แผนเงินสดแสดงช่องว่างก่อนผู้ซื้อชำระเงิน และบันทึกชุดเดียวกันนี้คือสิ่งที่ผู้ให้สินเชื่อจะใช้เมื่อบริการเงินทุนเปิดให้บริการ</p>
                <div className="actions">
                  <Link className="btn btn-copper" href="/th/contact">เริ่มต้นใช้งาน <span className="arrow" aria-hidden="true">→</span></Link>
                  {" "}
                  <Link className="text-link" href="/th/how-it-works">วิธีการทำงาน</Link>
                </div>
              </div>
              <ul className="hero-meta" aria-label="สถานะแพลตฟอร์ม">
                <li><span>บันทึกการปฏิบัติตามกฎระเบียบ</span><span className="on">เปิดให้บริการแล้ว</span></li>
                <li><span>การวางแผนเงินสด</span><span className="on">เปิดให้บริการแล้ว</span></li>
                <li><span>เงินทุนและการรับเงินก่อนกำหนด</span><span>เปิดเป็นลำดับถัดไป</span></li>
                <li><span>ประเทศต้นทาง</span><span>ประเทศไทย</span></li>
                <li><span>ตลาดปลายทาง</span><span>EU · UK · สวิตเซอร์แลนด์ · ออสเตรเลีย</span></li>
              </ul>
            </div>
            {/* FILM: plays automatically (muted, as browsers require). To update it, replace public/assets/420street-promo.mp4 and public/assets/promo-poster.jpg, keeping the names. */}
            <HeroFilm lang="th" />
            <p className="hero-note"><span>เปิดให้บริการแล้วในประเทศไทย กำลังรับผู้ปลูก ผู้ส่งออก ผู้นำเข้า และพันธมิตรผู้ให้สินเชื่อ</span><span>นำเสนอในงาน AICEF 2026 กรุงเทพฯ</span></p>
          </div>
        </section>

        <div className="ticker" aria-label="สิ่งที่ 420 Street ตรวจสอบ">
          <div className="ticker-track">
            <ul>
              <li>GACP ไทย</li>
              <li>การปล่อยผลิตภัณฑ์ EU-GMP</li>
              <li>Ph. Eur. 3028</li>
              <li>TGO 93</li>
              <li>ใบอนุญาตส่งออก</li>
              <li>ใบอนุญาตนำเข้า</li>
              <li>ผลวิเคราะห์ (CoA)</li>
              <li>การต่ออายุใบอนุญาต</li>
              <li>ตรวจสอบใบแจ้งหนี้ซ้ำซ้อน</li>
              <li>อนุมัติโดยผู้ตรวจสอบที่ระบุชื่อ</li>
              <li>บันทึกกิจกรรมครบถ้วน</li>
            </ul>
            <ul aria-hidden="true">
              <li>GACP ไทย</li>
              <li>การปล่อยผลิตภัณฑ์ EU-GMP</li>
              <li>Ph. Eur. 3028</li>
              <li>TGO 93</li>
              <li>ใบอนุญาตส่งออก</li>
              <li>ใบอนุญาตนำเข้า</li>
              <li>ผลวิเคราะห์ (CoA)</li>
              <li>การต่ออายุใบอนุญาต</li>
              <li>ตรวจสอบใบแจ้งหนี้ซ้ำซ้อน</li>
              <li>อนุมัติโดยผู้ตรวจสอบที่ระบุชื่อ</li>
              <li>บันทึกกิจกรรมครบถ้วน</li>
            </ul>
          </div>
        </div>

        <section className="section" id="who">
          <div className="wrap">
            <div className="intro">
              <div>
                <p className="label">บันทึกเดียว สามหน้าที่</p>
                <h2>ที่อื่นเก็บเอกสารให้คุณ แต่เราทำให้เอกสารมีความหมาย</h2>
              </div>
              <p>แฟ้มใบรับรองไม่ได้ช่วยปล่อยสินค้า วางแผนเงินสด หรือเปิดวงเงินสินเชื่อ บันทึกข้อมูลที่ตรวจทานแล้วเพียงชุดเดียวทำได้ทั้งสามอย่าง ตามลำดับที่เงินทุนตามมา</p>
            </div>
            <div className="pillars">
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">การปฏิบัติตามกฎระเบียบ</span>
                  <span className="status live">เปิดแล้ว</span>
                </div>
                <h3>พร้อมส่งออกทุกการจัดส่ง</h3>
                <p>หลักฐานที่ผู้ซื้อใช้ปล่อยสินค้าได้</p>
                <ul>
                  <li>ใบอนุญาต GACP การปล่อยผลิตภัณฑ์ตามมาตรฐาน EU-GMP และใบอนุญาตส่งออกและนำเข้า รวมอยู่ในบันทึกเดียว</li>
                  <li>ผลวิเคราะห์ (CoA) ได้รับการตรวจทานเทียบกับกฎของประเทศปลายทาง: Ph. Eur. สำหรับยุโรป และ TGO 93 สำหรับออสเตรเลีย</li>
                  <li>แจ้งเตือนการต่ออายุล่วงหน้า 120 วันก่อนหมดอายุ</li>
                  <li>ทุกรายการได้รับการอนุมัติโดยผู้ตรวจสอบที่ระบุชื่อ พร้อมวันที่</li>
                </ul>
              </div>
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">กระแสเงินสด</span>
                  <span className="status live">เปิดแล้ว</span>
                </div>
                <h3>เห็นช่องว่างก่อนที่จะเกิดปัญหา</h3>
                <p>วางแผนตั้งแต่เก็บเกี่ยวจนถึงรับชำระเงิน</p>
                <ul>
                  <li>รู้กำหนดชำระของผู้ซื้อแต่ละราย ทีละใบแจ้งหนี้</li>
                  <li>รู้ว่าต้องรอนานเท่าไร และต้องมีเงินเท่าไรระหว่างรอ</li>
                  <li>แจ้งเตือนก่อนเงินสดต่ำกว่าระดับขั้นต่ำของคุณ</li>
                  <li className="next">ขั้นต่อไป: เบิกเงินจากใบแจ้งหนี้ที่ผู้ซื้อตรวจรับแล้ว แทนการรอตามระยะเวลาชำระเงิน</li>
                </ul>
              </div>
              <div className="pillar">
                <div className="pillar-head">
                  <span className="pillar-name">เงินทุน</span>
                  <span className="status">เปิดเป็นลำดับถัดไป</span>
                </div>
                <h3>พร้อมสำหรับผู้ให้สินเชื่อ ไม่ใช่แค่พร้อมด้านเอกสาร</h3>
                <p>หลักฐานมาก่อนความเสี่ยง</p>
                <ul>
                  <li>ใบแจ้งหนี้ส่งออกที่ได้รับการอนุมัติจะแชร์กับพันธมิตรผู้ให้สินเชื่อ พร้อมหลักฐานด้านการปฏิบัติตามกฎระเบียบ</li>
                  <li>ตรวจสอบความซ้ำซ้อนของใบแจ้งหนี้ทุกฉบับก่อนแชร์</li>
                  <li>เงินทุนทยอยปล่อยเป็นขั้น ๆ โดยแต่ละขั้นผูกกับหลักฐานในบันทึกข้อมูล</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="dark product">
          <div className="wrap product-grid">
            <div>
              <p className="label">บันทึกข้อมูล</p>
              <h2>ทุกการตัดสินใจ อยู่ในบันทึก</h2>
              <p className="small">ตัวอย่างบันทึกของผู้ส่งออก: ทุกข้อกำหนดได้รับการอนุมัติหรือแจ้งเตือน แผนเงินสดที่แสดงช่องว่างก่อนผู้ซื้อชำระเงิน และใบแจ้งหนี้ที่เตรียมไว้สำหรับผู้ให้สินเชื่อหลังตรวจสอบความซ้ำซ้อน ทุกการตัดสินใจถูกบันทึกพร้อมชื่อและวันที่ ข้อมูลเพื่อการสาธิต</p>
            </div>
            <figure>
              {/* Silent product loop: plays automatically and repeats. */}
              <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/record-poster.jpg" aria-label="แพลตฟอร์ม 420 Street: บันทึกการปฏิบัติตามกฎระเบียบ แผนเงินสด และใบแจ้งหนี้ที่เตรียมไว้สำหรับผู้ให้สินเชื่อ">
                <source src="/assets/record-loop.mp4" type="video/mp4" />
              </AutoVideo>
            </figure>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="compare-head">
              <div>
                <p className="label">เปรียบเทียบกับทางเลือกอื่น</p>
                <h2>งานด้านกฎระเบียบส่วนใหญ่จบที่ใบรับรอง แต่ของเราต่อเนื่องไปจนถึงการรับชำระเงิน</h2>
              </div>
            </div>
            <div className="table-scroll">
              <table className="compare">
                <thead>
                  <tr>
                    <th></th>
                    <th>ที่ปรึกษาด้านกฎระเบียบ</th>
                    <th>สินเชื่อธนาคาร</th>
                    <th>ตลาดซื้อขายกลาง</th>
                    <th className="us">420 Street</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>บันทึกที่ตรวจสอบเทียบกับตลาดของผู้ซื้อแต่ละราย</td>
                    <td>ครั้งเดียว ตอนออกใบรับรอง</td>
                    <td>ไม่มี</td>
                    <td>บางส่วน</td>
                    <td className="us">มี และอัปเดตอยู่เสมอ</td>
                  </tr>
                  <tr>
                    <td>ใช้ผู้ซื้อและห้องแล็บของคุณเอง</td>
                    <td>ได้</td>
                    <td>ได้</td>
                    <td>มักผูกกับเครือข่ายของตน</td>
                    <td className="us">ได้</td>
                  </tr>
                  <tr>
                    <td>หักส่วนแบ่งจากทุกการซื้อขาย</td>
                    <td>ไม่</td>
                    <td>ไม่</td>
                    <td>มักจะหัก</td>
                    <td className="us">ไม่ ใช้แบบสมัครสมาชิก และมีค่าธรรมเนียมเมื่อคุณใช้เงินทุน</td>
                  </tr>
                  <tr>
                    <td>วางแผนเงินสดจนถึงการรับชำระ</td>
                    <td>ไม่</td>
                    <td>ไม่</td>
                    <td>ไม่</td>
                    <td className="us">มี</td>
                  </tr>
                  <tr>
                    <td>ผู้ให้สินเชื่อเห็นหลักฐาน</td>
                    <td>ไม่</td>
                    <td>คุณต้องรวบรวมเอง</td>
                    <td>ไม่</td>
                    <td className="us">มีในระบบ เปิดเป็นลำดับถัดไป</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">บริการเงินทุนและการรับเงินก่อนกำหนดจะเปิดให้บริการเมื่อได้รับการอนุมัติที่จำเป็นครบถ้วนแล้ว</p>
          </div>
        </section>

        <section className="why section" id="why-now" aria-labelledby="why-title">
          <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/farm-poster.jpg" aria-hidden="true">
            <source src="/assets/farm.mp4" type="video/mp4" />
          </AutoVideo>
          <div className="wrap">
            <p className="label">ทำไมต้องตอนนี้</p>
            <h2 id="why-title">ผู้ส่งออกที่ดีถูกปฏิเสธเพราะขาดหลักฐาน</h2>
            <div className="stats">
              <div>
                <div className="stat">17</div>
                <p>ไตรมาสติดต่อกันที่สินเชื่อธนาคารแก่ SME ไทยหดตัว จนถึงไตรมาส 3 ปี 2569</p>
                <a href="https://www.nationthailand.com/business/economy/40073619">The Nation</a>
              </div>
              <div>
                <div className="stat">60–70%</div>
                <p>ของคำขอสินเชื่อ SME ไทยถูกปฏิเสธ ตามที่ผู้ว่าการธนาคารแห่งประเทศไทยระบุ</p>
                <a href="https://theedgemalaysia.com/node/817429">The Edge</a>
              </div>
              <div>
                <div className="stat">$2.5tn</div>
                <p>ช่องว่างด้านสินเชื่อการค้าทั่วโลก (ดอลลาร์สหรัฐ) โดย SME ได้รับผลกระทบมากที่สุด</p>
                <a href="https://www.adb.org/what-we-do/trade-supply-chain-finance-program/tf">ธนาคารพัฒนาเอเชีย</a>
              </div>
            </div>
            <p className="why-foot">ธนาคารแห่งประเทศไทยระบุว่าการขาดข้อมูลเป็นอุปสรรคสำคัญต่อการปล่อยสินเชื่อ บันทึกข้อมูลที่ตรวจทานแล้วช่วยปิดช่องว่างนี้ได้</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <blockquote className="quote">“การซื้อบริการด้านการปฏิบัติตามกฎระเบียบไม่ใช่กลยุทธ์ แต่การดำเนินการตามกฎระเบียบอย่างเป็นขั้นตอนเพื่อให้เงินตามมาได้ต่างหากคือกลยุทธ์”</blockquote>
            <p className="quote-by"><span><strong>Gen Caird, CA</strong> <span className="muted">&nbsp;ผู้ก่อตั้ง · วิทยากรงาน AICEF 2026 กรุงเทพฯ</span></span></p>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap">
            <h2>บอกเราเกี่ยวกับคำสั่งซื้อถัดไปของคุณ</h2>
            <p>เราจะแสดงให้เห็นว่าการส่งออกครั้งนี้ต้องใช้อะไรบ้าง ส่งผลต่อเงินสดของคุณอย่างไร และจะเปิดโอกาสอะไรให้คุณได้</p>
            <div className="actions">
              <Link className="btn" href="/th/contact">ฉันเป็นผู้ส่งออก <span className="arrow" aria-hidden="true">→</span></Link>
              {" "}
              <Link className="btn" href="/th/contact">ฉันเป็นผู้นำเข้า <span className="arrow" aria-hidden="true">→</span></Link>
              {" "}
              <Link className="btn" href="/th/contact">ฉันเป็นผู้ให้สินเชื่อ <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="th" />
    </>
  );
}
