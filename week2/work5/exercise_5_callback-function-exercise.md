# Callback Function Exercise

> ในแบบฝึกหัดนี้ นักศึกษาจะได้ฝึกสร้าง Function ที่รับ **Function อีกตัวหนึ่งเป็น parameter** (เรียกว่า **Callback Function**) แล้วเรียกใช้ Callback นั้นจากภายใน พร้อมส่งค่ากลับเข้าไปให้

---

### Step 1: เตรียมไฟล์

1. สร้างไฟล์ `index.html` และไฟล์ `app.js` ไว้ในโฟลเดอร์เดียวกัน
2. ใน `index.html` เชื่อมไฟล์ JavaScript ด้วยแท็ก `<script src="app.js"></script>`

---

### Step 2: สร้าง Function หลักที่รับ Callback

1. ใน `app.js` ประกาศ Function ด้วยคำสั่ง `function` ชื่อ `processOrder`
2. ให้ Function รับ parameter 1 ตัว ชื่อ `callback`
3. ภายใน Function ให้ทำดังนี้:
   - ประกาศตัวแปร `orderStatus` ด้วย `const` และกำหนดค่าเป็น `"จัดส่งสำเร็จแล้ว"`
   - **เรียกใช้** `callback` โดยส่ง `orderStatus` เข้าไปเป็น argument

> 💡 `callback` เป็นเพียงชื่อ parameter ที่จะรับ Function เข้ามา จึงเรียกใช้ได้เหมือน Function ทั่วไป โดยใส่วงเล็บ `( )` ต่อท้าย

---

### Step 3: เรียกใช้ Function หลักพร้อมส่ง Callback เข้าไป

1. **เรียกใช้** `processOrder` โดยส่ง argument เป็น **Function ที่ไม่มีชื่อ** (anonymous function)
2. Function ที่ส่งเข้าไปให้รับ parameter 1 ตัว ชื่อ `status`
3. ภายใน Function นั้นให้ใช้ `console.log()` **แสดงข้อความ** `สถานะสินค้าของคุณ: <status>`
   - ใช้ **Template Literal** (เครื่องหมาย backtick `` ` ``) และแทรกค่า `status` ด้วย `${ }`

---

### Step 4: รันโปรแกรมและตรวจผลลัพธ์

1. เปิดไฟล์ `index.html` ใน browser
2. กด `F12` (หรือคลิกขวา → **Inspect**) แล้วเลือกแท็บ **Console**
3. นักศึกษาควรเห็นผลลัพธ์ 1 บรรทัด:
   - หลังเรียก `processOrder(...)` → `สถานะสินค้าของคุณ: จัดส่งสำเร็จแล้ว`

---

### คำถามชวนคิด

1. ค่า `"จัดส่งสำเร็จแล้ว"` เดินทางจากตัวแปร `orderStatus` ไปถึง parameter `status` ได้อย่างไร? ลองอธิบายเป็นลำดับขั้น
2. ถ้าลบบรรทัด `callback(orderStatus)` ออกจาก `processOrder` แล้วรันใหม่ จะเห็นอะไรใน Console? เพราะอะไร?
3. ลองสร้าง Function ที่มีชื่อ เช่น `showStatus` แยกไว้ข้างนอก แล้วส่งเข้าไปใน `processOrder` แทน anonymous function ต้องเขียน `processOrder(showStatus)` หรือ `processOrder(showStatus())`? ต่างกันอย่างไร?
4. ลองเขียน Callback ใน Step 3 ใหม่ให้เป็น **Arrow Function** ผลลัพธ์ยังเหมือนเดิมหรือไม่?
