# 📈 DCA Compound Interest Calculator (Web Application)

เว็บแอปพลิเคชันคำนวณการลงทุนแบบถัวเฉลี่ยต้นทุน (DCA - Dollar-Cost Averaging) พร้อมคำนวณดอกเบี้ยทบต้น (Compound Interest) แบบรายเดือน

---

## ✨ ฟีเจอร์เด่น (Key Features)

1. **ปรับแต่งเงื่อนไขการลงทุนได้อิสระ**:
   - เงินลงทุนก้อนแรก (Initial Investment)
   - เงินลงทุน DCA รายเดือน (Monthly Contribution)
   - ผลตอบแทนคาดหวังต่อปี (Expected Annual Return %)
   - ระยะเวลาลงทุน (Investment Period: 1 - 50 ปี)
   - เลือกจังหวะเวลาลงทุน: **ต้นเดือน (Beginning of month)** หรือ **ปลายเดือน (End of month)**
2. **ตัวเลือกขั้นสูง (Advanced Options)**:
   - **Step-up DCA**: เพิ่มเงินลงทุนต่อปีแบบอัตโนมัติ (เช่น ตามเงินเดือนที่เพิ่มขึ้น 5% ทุกปี)
   - **เป้าหมายทางการเงิน (Target Goal)**: คำนวณเดือนและปีที่จะบรรลุเป้าหมาย
   - **คิดอัตราเงินเฟ้อ (Inflation-adjusted)**: ดูมูลค่าที่แท้จริง (Real Value) ในอนาคต
3. **พอร์ตจำลองยอดนิยม (Presets)**:
   - S&P 500 / หุ้นโลก (10% ต่อปี)
   - พอร์ตหุ้นเติบโต (8% ต่อปี)
   - กองทุนผสม / หุ้นปันผล (5% ต่อปี)
   - ตราสารหนี้ / พันธบัตร (3% ต่อปี)
4. **รายงานตารางรายเดือน แบบทบต้น (Monthly Compound Table)**:
   - แสดงแจกแจงแยก: งวดที่, ปี/เดือน, เงินฝากงวดนี้, เงินต้นสะสม, ผลตอบแทนงวดนี้, กำไรสะสม, มูลค่าพอร์ตปลายงวด
   - สลับมุมมอง **"รายเดือน (Detail)"** และ **"สรุปรายปี (Yearly Summary)"**
   - ตัวกรองเลือกดูเฉพาะปีที่ต้องการ
   - Mini Ratio Bar แสดงสัดส่วน เงินต้น vs กำไร ในแต่ละแถว
   - รองรับการ Export เป็นไฟล์ **CSV (Excel UTF-8)**
5. **กราฟิกและดีไซน์**:
   - กราฟเส้นและพื้นที่สะสม (Stacked Growth Chart) ด้วย Chart.js
   - สรุปเปรียบเทียบ DCA กับการเก็บเงินสดธรรมดา (DCA Advantage)
   - Wealth Milestones Timeline (1 แสน, 5 แสน, 1 ล้าน, 5 ล้าน, 10 ล้าน)
   - รองรับ Dark Mode และ Light Mode
   - Responsive รองรับมือถือและแท็บเล็ต

---

## 🐳 วิธีรันด้วย Docker Compose

แอปพลิเคชันถูกแพ็กร่วมกับ Nginx (Alpine Linux) รองรับการเปิดใช้งานได้ทันที:

### 1. รัน Container
```bash
docker compose up -d
```

### 2. เข้าใช้งานผ่าน Web Browser
เปิดเบราว์เซอร์ไปที่:
👉 **[http://localhost:8080](http://localhost:8080)**

### 3. คำสั่งอื่นๆ ที่เป็นประโยชน์
- ดูสถานะคอนเทนเนอร์:
  ```bash
  docker compose ps
  ```
- ดู Log การทำงาน:
  ```bash
  docker compose logs -f
  ```
- หยุดการทำงาน:
  ```bash
  docker compose down
  ```
- บิลด์ใหม่เมื่อมีการแก้ไข:
  ```bash
  docker compose up -d --build
  ```

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
├── index.html           # โครงสร้างหน้าเว็บและฟอร์มคำนวณ
├── styles.css           # สไตล์ชีท UI Fintech Theme (รองรับ Light / Dark Mode)
├── app.js               # ตรรกะคำนวณดอกเบี้ยทบต้น, กราฟ Chart.js, ตาราง และ Export CSV
├── Dockerfile           # Docker image image (Nginx Alpine)
├── docker-compose.yml   # คอนฟิก Docker Compose (Port 8080:80)
├── nginx.conf           # การตั้งค่า Nginx (Gzip compression, Cache headers)
├── .dockerignore        # กำหนดไฟล์ที่ไม่ต้องส่งเข้า Docker build
└── README.md            # คู่มือการใช้งาน
```
