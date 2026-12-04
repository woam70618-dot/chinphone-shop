# Chinphone — ชุดโค้ดล่าสุด (Paper & Ink)

เว็บสแตติก ไม่ต้อง build ไม่ต้องติดตั้งอะไร เปิด `index.html` ได้เลย
หรือรันเซิร์ฟเวอร์ท้องถิ่น: `python -m http.server 8080`

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | โครงหน้าเดียว ทุกส่วนของเว็บ (ร้าน, มือสอง, ซ่อม, ติดตามคิว, ติดต่อ, แอดมิน) |
| `styles.css` | ธีม Paper & Ink, layout, responsive, drawer มือถือ, reduced-motion |
| `i18n-data.js` | พจนานุกรมคำแปล 10 ภาษา (th, en, zh, zhTW, ja, fr, ru, vi, ko, de) — ~695 KB |
| `app.js` | ตรรกะทั้งหมด: ตะกร้า/เช็กเอาต์, จองซ่อม, คิว, แอดมิน, ล็อกอิน, ฟอร์มแจ้งปัญหา, ตัวแปลภาษา |
| `PRODUCT.md` / `DESIGN.md` / `.impeccable/design.json` | สเปกสินค้าและระบบดีไซน์ ใช้อ้างอิงตอนแก้ต่อ |

ลำดับสคริปต์ใน `index.html` ต้องเป็น `i18n-data.js` ก่อน `app.js` เสมอ

## จุดต่อที่สำคัญใน app.js

- `applyLang(code)` — เปลี่ยนข้อความทุก `[data-i18n]`, `data-i18n-placeholder`, `data-i18n-aria`, ตั้ง `document.documentElement.lang` และเก็บค่าที่ `localStorage`
- `state` — ข้อมูลร้าน/ตะกร้า/คิว เก็บใน `localStorage`
- ฟังก์ชัน render: `renderProducts`, `renderUsed`, `renderCart`, `renderQueue`, `renderAdmin`
- ราคาเป็นข้อมูลตัวอย่าง, PIN แอดมิน `1234` (เดโม)

## ข้อจำกัดที่ยังเป็นเดโม

- ไม่มี backend/ฐานข้อมูลจริง ข้อมูลอยู่ใน `localStorage` ของเครื่องผู้ใช้
- ไม่มีการชำระเงินจริง (ไม่มี Payment Gateway)
- ไม่มีระบบแจ้งเตือน LINE/SMS จริง (เป็นลิงก์ deep link)
- รูปสินค้าเป็น SVG วาดในโค้ด ไม่ใช่รูปถ่ายจริง
