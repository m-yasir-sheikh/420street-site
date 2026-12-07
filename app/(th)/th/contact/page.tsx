import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("th", "/contact");

export default function ContactPage() {
  return (
    <>
      <Header lang="th" path="/contact" current="contact" />
      <main>
        <section className="dark page-head">
          <div className="wrap">
            <p className="label">เริ่มต้นใช้งาน</p>
            <h1>บอกเราว่าคุณเป็นใครและต้องการอะไร</h1>
            <p className="lede">ยินดีต้อนรับทั้งผู้ปลูก ผู้นำเข้า และผู้ให้สินเชื่อ เราจะตอบกลับคุณด้วยตนเอง</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap form-grid">
            {/* The form sends to FORM_ENDPOINT in public/assets/site.js. Field names are what arrive in the email. */}
            <ContactForm lang="th" />
            <div className="aside">
              <h2>ขั้นตอนถัดไป</h2>
              <ol>
                <li>พูดคุยทางโทรศัพท์สั้น ๆ เพื่อทำความเข้าใจผู้ซื้อ ตลาด และกรอบเวลาของคุณ</li>
                <li>เราวางแผนว่าบันทึกข้อมูลของคุณต้องมีอะไรบ้างตามลำดับขั้นตอนเพื่อให้เงินตามมาได้</li>
                <li>คุณเริ่มสร้างบันทึกข้อมูล โดยทุกรายการได้รับการตรวจสอบและรับรองโดยบุคคลที่ระบุชื่อ</li>
              </ol>
              <h2>หรือติดต่อเราโดยตรง</h2>
              <p><a className="text-link" href="mailto:gen@420street.com.au">gen@420street.com.au</a></p>
              <p style={{ marginTop: "8px" }}><a className="text-link" href="https://line.me/ti/p/~420street">LINE: 420street</a></p>
              <p style={{ marginTop: "8px" }}><a className="text-link" href="https://www.linkedin.com/in/gen-caird-CA">LinkedIn</a></p>
              <p className="small" style={{ marginTop: "14px" }}>ตั้งอยู่ในรัฐเวสเทิร์นออสเตรเลีย โดยเริ่มจากการจัดส่งสินค้าจากประเทศไทยไปยังออสเตรเลียและยุโรป</p>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="th" />
    </>
  );
}
