import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("th", "/about");

export default function AboutPage() {
  return (
    <>
      <Header lang="th" path="/about" current="about" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">เกี่ยวกับเรา</p>
            <h1>เรากำลังสร้างบันทึกข้อมูลที่ช่วยให้กัญชาสามารถซื้อขายได้เช่นเดียวกับสินค้าส่งออกอื่น ๆ</h1>
            <p className="lede">อุตสาหกรรมอื่นเรียนรู้มานานแล้วว่าต้องหาผู้ซื้อให้ได้ก่อนลงทุนผลิตและชำระเงินตามเอกสาร เรากำลังนำหลักการนี้มาสู่กัญชาทางการแพทย์ โดยเริ่มจากการปฏิบัติตามกฎระเบียบ</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div>
              <p className="label">ผู้ก่อตั้ง</p>
              <h2>Gen Caird, CA</h2>
              <p className="muted" style={{ marginTop: "10px" }}>ผู้ก่อตั้ง 420 Street · นักบัญชีวิชาชีพ (Chartered Accountant)</p>
            </div>
            <div className="prose">
              <p>Gen เป็นนักบัญชีวิชาชีพ (Chartered Accountant) ผู้ก่อตั้ง 420 Street เพื่อนำหลักการทางการเงินมาสู่การค้าส่งออกกัญชา: พิสูจน์ก่อน แล้วจึงให้เงินทุน</p>
              <blockquote className="quote" style={{ fontSize: "26px", marginTop: "28px" }}>“การซื้อบริการด้านการปฏิบัติตามกฎระเบียบไม่ใช่กลยุทธ์ แต่การดำเนินการตามกฎระเบียบอย่างเป็นขั้นตอนเพื่อให้เงินตามมาได้ต่างหากคือกลยุทธ์”</blockquote>
              <p style={{ marginTop: "28px" }}>วิทยากรในงาน AICEF 2026, Strategic Forum V กรุงเทพฯ หัวข้อ “The Strategy behind Compliance”</p>
              <p><a className="text-link" href="https://www.linkedin.com/in/gen-caird-CA">LinkedIn</a> &nbsp;·&nbsp; <a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a></p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">วิธีการทำงานของเรา</p>
              <h2>หลักสี่ข้อที่เรายึดถือ</h2>
            </div>
            <ol className="steps" style={{ gridTemplateColumns: "1fr 1fr", marginTop: "0" }}>
              <li><h3>ดำเนินการเมื่อมีหลักฐานเท่านั้น</h3><p>ไม่ดำเนินการใด ๆ ที่ไม่สามารถย้อนกลับได้จนกว่าจะมีหลักฐานอยู่ในบันทึกข้อมูล</p></li>
              <li><h3>มีคนรับรองทุกรายการ</h3><p>ซอฟต์แวร์ตรวจสอบและแจ้งเตือน บุคคลที่ระบุชื่อรับรองทุกรายการ</p></li>
              <li><h3>คุณเป็นเจ้าของบันทึกข้อมูล</h3><p>เราแบ่งปันเฉพาะกับผู้ซื้อและผู้ให้สินเชื่อที่คุณอนุมัติ</p></li>
              <li><h3>ดำเนินการตามลำดับเพื่อให้เงินตามมาได้</h3><p>เริ่มจากผู้ซื้อ ตามด้วยใบอนุญาต ล็อตการผลิต และเงินทุนตามลำดับ</p></li>
            </ol>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">ความคืบหน้า</p>
              <h2>สิ่งที่พร้อมแล้วและสิ่งที่กำลังจะตามมา</h2>
            </div>
            <div className="prose">
              <ul className="facts">
                <li><span>บันทึกข้อมูลด้านการปฏิบัติตามกฎระเบียบ</span><span>เปิดให้บริการแล้ว</span></li>
                <li><span>การวางแผนเงินสด</span><span>เปิดให้บริการแล้ว</span></li>
                <li><span>เงินทุนที่ปล่อยเป็นงวด</span><span>เปิดให้บริการเป็นลำดับถัดไป</span></li>
                <li><span>รับเงินก่อนกำหนดจากใบแจ้งหนี้ที่ผู้ซื้อยอมรับแล้ว</span><span>เปิดให้บริการเป็นลำดับถัดไป</span></li>
              </ul>
              <p className="note">เราจะเปิดให้บริการด้านเงินทุนและการรับเงินก่อนกำหนดเมื่อได้รับการอนุมัติที่จำเป็นครบถ้วนแล้ว เพื่อให้คุณวางใจได้ว่าจะสามารถใช้งานได้ตั้งแต่วันแรก</p>
            </div>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>นำคำสั่งซื้อถัดไปของคุณมาคุยกับเรา</h2>
            <Link className="btn btn-copper" href="/th/contact">ติดต่อเรา</Link>
          </div>
        </section>
      </main>
      <Footer lang="th" />
    </>
  );
}
