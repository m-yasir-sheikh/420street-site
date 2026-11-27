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
            <div className="hero-grid">
              <div>
                <p className="label">การปฏิบัติตามกฎระเบียบ เงินทุน และกระแสเงินสด</p>
                <h1>บันทึกข้อมูลที่ช่วยให้ธุรกิจกัญชา<em style={{ whiteSpace: "nowrap" }}>เข้าถึงเงินทุน</em></h1>
                <p className="hero-sub">พัฒนาขึ้นเพื่อธุรกิจกัญชาทางการแพทย์ พร้อมขยายสู่ตลาดสินค้าควบคุมอื่น ๆ</p>
                <p className="lede">420 Street ช่วยให้ผู้ปลูกกัญชาทางการแพทย์ได้รับใบอนุญาตและแสดงหลักฐานยืนยันคุณภาพสินค้าแก่ผู้ซื้อในต่างประเทศ โดยมีการตรวจสอบทุกข้อกำหนดเทียบกับหลักฐานและอัปเดตข้อมูลให้เป็นปัจจุบันอยู่เสมอ ดังนั้น ผู้ให้สินเชื่อจึงสามารถเชื่อถือบันทึกข้อมูลชุดเดียวกันนี้ได้</p>
                <div className="actions">
                  <Link className="btn btn-copper" href="/th/contact">เริ่มต้นใช้งาน</Link>
                  {" "}
                  <Link className="text-link" href="/th/how-it-works">วิธีการทำงาน</Link>
                </div>
                <p className="hero-note">เปิดรับผู้ปลูกและผู้ส่งออกในประเทศไทย รวมถึงผู้นำเข้าและพันธมิตรผู้ให้สินเชื่อแล้ววันนี้<br />นำเสนอในงาน AICEF 2026 กรุงเทพฯ</p>
              </div>
              {/* FILM: plays automatically (muted, as browsers require). To update it, replace public/assets/420street-promo.mp4 and public/assets/promo-poster.jpg, keeping the names. */}
              <HeroFilm lang="th" />
            </div>
          </div>
        </section>

        <section className="section" id="film">
          <div className="wrap">
            <div className="film-head" style={{ marginBottom: "0" }}>
              <h2>ที่อื่นจัดเก็บเอกสารให้คุณ แต่เราทำให้เอกสารเหล่านั้น<em>มีคุณค่า</em></h2>
              <p className="muted">การจัดเก็บเอกสารเป็นเรื่องง่าย แต่ที่ 420 Street เราตรวจสอบทุกข้อกำหนดเทียบกับหลักฐาน พร้อมทั้งอัปเดตข้อมูลให้เป็นปัจจุบันอยู่เสมอ และจัดทำเป็นบันทึกข้อมูลที่ผู้นำเข้าสามารถเชื่อถือได้และผู้ให้สินเชื่อสามารถตรวจสอบได้</p>
            </div>
          </div>
        </section>

        <section className="section" id="who" style={{ paddingTop: "0" }}>
          <div className="wrap split">
            <div>
              <p className="label">เหมาะสำหรับใคร</p>
              <h2>เริ่มต้นจากขั้นตอนที่อยู่ตรงหน้าคุณ</h2>
              <p className="muted" style={{ marginTop: "18px" }}>สิ่งที่คุณพิสูจน์ไว้ในแต่ละขั้นตอนจะยังคงอยู่ในบันทึกข้อมูล ขั้นตอนถัดไปจึงต่อยอดจากหลักฐานที่คุณมีอยู่แล้วได้</p>
            </div>
            <ul className="rows">
              <li><h3>การขอใบอนุญาต</h3><p>ระบุทุกข้อกำหนดพร้อมหลักฐานประกอบแต่ละข้อ และแสดงให้เห็นชัดเจนว่ายังขาดอะไรบ้าง</p><span className="status live">อยู่ในช่วงนำร่อง</span></li>
              <li><h3>การส่งออก</h3><p>ใบรับรอง ผลการทดสอบ และบันทึกข้อมูลล็อตการผลิตที่ผู้นำเข้าตรวจสอบได้ก่อนปล่อยสินค้า พร้อมแจ้งเตือนวันหมดอายุล่วงหน้า</p><span className="status live">อยู่ในช่วงนำร่อง</span></li>
              <li><h3>การระดมทุน</h3><p>เข้าถึงเงินทุนได้เมื่อทุกข้อกำหนดได้รับการตรวจสอบยืนยันและข้อมูลเป็นปัจจุบัน ผู้ให้สินเชื่อเห็นหลักฐานก่อนตัดสินใจให้เงินทุน</p><span className="status">อยู่ระหว่างพัฒนา</span></li>
              <li><h3>การติดตามกระแสเงินสด</h3><p>ติดตามทุกธุรกรรมตั้งแต่ใบแจ้งหนี้จนถึงการชำระเงิน พร้อมทางเลือกรับเงินเมื่อผู้ซื้อตรวจรับสินค้าแล้ว</p><span className="status">อยู่ระหว่างพัฒนา</span></li>
            </ul>
          </div>
        </section>

        <section className="section" id="paths" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <p className="label">สองฝ่ายในการขนส่งสินค้าแต่ละครั้ง</p>
            <div className="paths">
              <div className="path">
                <h2>สำหรับผู้ปลูกและผู้ส่งออก</h2>
                <p className="muted">เตรียมความพร้อมสำหรับการส่งออกอยู่เสมอ</p>
                <ul className="checks">
                  <li>รวบรวมใบอนุญาต ใบรับรอง และผลการทดสอบทั้งหมดไว้ในบันทึกข้อมูลเดียว โดยตรวจสอบตามข้อกำหนดของตลาดปลายทางของผู้ซื้อ</li>
                  <li>แจ้งเตือนวันหมดอายุล่วงหน้าเพื่อป้องกันความล่าช้าในการขนส่ง</li>
                  <li>บันทึกข้อมูลที่ผู้ซื้อตรวจสอบได้ และผู้ให้สินเชื่อจะใช้ประกอบการให้เงินทุนได้เมื่อได้รับการอนุมัติแล้ว</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-dark" href="/th/contact">เริ่มสร้างบันทึกข้อมูลของคุณ</Link>
                </div>
              </div>
              <div className="path">
                <h2>สำหรับผู้นำเข้า</h2>
                <p className="muted">รู้ว่ากำลังซื้ออะไร ก่อนสินค้าจะถูกจัดส่ง</p>
                <ul className="checks">
                  <li>ใบอนุญาตของผู้จัดหา ใบรับรอง GACP และผลการทดสอบที่ได้รับการตรวจสอบตามข้อกำหนดของตลาดคุณ</li>
                  <li>ทุกรายการได้รับการรับรองพร้อมระบุชื่อผู้รับรองและวันที่กำกับไว้</li>
                  <li>แจ้งเตือนวันหมดอายุของข้อมูลที่เกี่ยวข้องกับผู้จัดหาที่คุณใช้อยู่</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-dark" href="/th/contact">คุยกับเรา</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dark section product">
          <div className="wrap">
            <p className="label">บันทึกข้อมูล</p>
            <figure>
              {/* Silent product loop: plays automatically and repeats. */}
              <AutoVideo autoPlay muted loop playsInline preload="auto" poster="/assets/record-poster.jpg" aria-label="แพลตฟอร์ม 420 Street: บันทึกการปฏิบัติตามกฎระเบียบ การตรวจหลักฐาน และการแจ้งเตือนวันหมดอายุ">
                <source src="/assets/record-loop.mp4" type="video/mp4" />
              </AutoVideo>
              <figcaption className="small">ตัวอย่างบันทึกของผู้ปลูก: สิ่งที่ต้องมี หลักฐานประกอบแต่ละรายการ และการแจ้งเตือนวันหมดอายุล่วงหน้า ผู้ตรวจสอบจะยืนยัน ขอให้แก้ไข หรือปฏิเสธรายการ โดยทุกการตัดสินใจจะถูกบันทึกไว้พร้อมชื่อผู้ตรวจสอบและวันที่ดำเนินการ</figcaption>
            </figure>
          </div>
        </section>

        <section className="band" aria-labelledby="farm">
          <AutoVideo autoPlay muted loop playsInline preload="metadata" poster="/assets/farm-poster.jpg" aria-hidden="true">
            <source src="/assets/farm.mp4" type="video/mp4" />
          </AutoVideo>
          <div className="wrap">
            <h2 id="farm">บันทึกข้อมูลเริ่ม<em>ตั้งแต่ที่ฟาร์ม</em></h2>
            <p>ใบอนุญาต ใบรับรอง GACP และผลการทดสอบถูกบันทึกทันทีที่ออก ไม่ใช่รอจนผู้ซื้อขอดู</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="label">จากฟาร์มถึงการชำระเงิน</p>
            <h2 style={{ fontSize: "clamp(30px,3.4vw,42px)", maxWidth: "18em" }}>บันทึกข้อมูลชุดเดียวติดตามล็อตการผลิตตั้งแต่ต้นจนถึงการชำระเงินของผู้ซื้อ</h2>
            <ol className="steps">
              <li><h3>ปลูก</h3><p>ในฟาร์มที่ได้รับการรับรองมาตรฐาน GACP จากกรมการแพทย์แผนไทยฯ (DTAM)</p></li>
              <li><h3>ทดสอบ</h3><p>ผลตรงตามข้อกำหนดของผู้ซื้อ</p></li>
              <li><h3>จัดส่ง</h3><p>ภายใต้ใบอนุญาตส่งออกและนำเข้าสำหรับการขนส่งสินค้าแต่ละครั้ง</p></li>
              <li><h3>ปล่อยสินค้า</h3><p>ผู้นำเข้าตรวจสอบบันทึกข้อมูลและปล่อยล็อตการผลิต</p></li>
              <li><h3>รับเงิน</h3><p>เมื่อผู้ซื้อตรวจรับสินค้าแล้ว</p></li>
            </ol>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <p className="label">เปรียบเทียบกับทางเลือกอื่น</p>
            <h2 style={{ fontSize: "clamp(28px,3vw,38px)", maxWidth: "20em" }}>งานด้านการปฏิบัติตามกฎระเบียบส่วนใหญ่จบลงที่การได้รับใบรับรอง แต่สำหรับเรา งานยังคงดำเนินต่อไปจนถึงการจัดหาเงินทุนและการชำระเงิน</h2>
            <div className="table-scroll">
              <table className="compare">
                <thead>
                  <tr>
                    <th></th>
                    <th>ที่ปรึกษาด้านกฎระเบียบ</th>
                    <th>สินเชื่อธนาคาร</th>
                    <th>รอผู้ซื้อชำระเงิน</th>
                    <th className="us">420 Street</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>บันทึกข้อมูลที่พร้อมสำหรับการส่งออก</td>
                    <td>มี</td>
                    <td>ไม่มี</td>
                    <td>ไม่มี</td>
                    <td className="us">มี (ช่วงนำร่อง)</td>
                  </tr>
                  <tr>
                    <td>ให้เงินทุนสำหรับล็อตการผลิต</td>
                    <td>ไม่มี</td>
                    <td>มักต้องมีหลักประกัน</td>
                    <td>ไม่มี</td>
                    <td className="us">อยู่ระหว่างพัฒนา</td>
                  </tr>
                  <tr>
                    <td>รับชำระเงินเมื่อส่งมอบ</td>
                    <td>ไม่มี</td>
                    <td>ไม่มี</td>
                    <td>เมื่อถึงกำหนดชำระเงินตามใบแจ้งหนี้</td>
                    <td className="us">อยู่ระหว่างพัฒนา</td>
                  </tr>
                  <tr>
                    <td>บันทึกข้อมูลชุดเดียวสำหรับผู้ซื้อและผู้ให้สินเชื่อ</td>
                    <td>ไม่มี</td>
                    <td>ไม่มี</td>
                    <td>ไม่มี</td>
                    <td className="us">มี (ช่วงนำร่อง)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="note">แพลตฟอร์มด้านการปฏิบัติตามกฎระเบียบอยู่ในช่วงนำร่อง ส่วนบริการเงินทุนและกระแสเงินสดอยู่ระหว่างพัฒนาและต้องได้รับการอนุมัติก่อน</p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <blockquote className="quote">“การซื้อบริการด้านการปฏิบัติตามกฎระเบียบไม่ใช่กลยุทธ์ แต่การดำเนินการตามกฎระเบียบอย่างเป็นขั้นตอนเพื่อให้เงินตามมาได้ต่างหากคือกลยุทธ์”</blockquote>
            <p className="quote-by"><strong>Gen Caird, CA</strong> <span className="muted">&nbsp;ผู้ก่อตั้ง · วิทยากรงาน AICEF 2026 กรุงเทพฯ</span></p>
          </div>
        </section>

        <section className="dark section tight">
          <div className="wrap closing">
            <h2>เล่าให้เราฟังเกี่ยวกับ<em>คำสั่งซื้อถัดไป</em>ของคุณ</h2>
            <Link className="btn btn-copper" href="/th/contact">เริ่มต้นใช้งาน</Link>
          </div>
        </section>
      </main>
      <Footer lang="th" />
    </>
  );
}
