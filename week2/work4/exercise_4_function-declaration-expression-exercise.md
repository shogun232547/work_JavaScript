# Function Declaration vs Function Expression Exercise

> ในแบบฝึกหัดนี้ นักศึกษาจะได้ฝึกสร้าง Function 2 รูปแบบ คือ **Function Declaration** (ประกาศฟังก์ชันแบบปกติ) และ **Function Expression** (เก็บฟังก์ชันไว้ในตัวแปร) พร้อมใช้ **Template Literal** แสดงข้อความที่มีค่าตัวแปรอยู่ข้างใน

---

### Step 1: เตรียมไฟล์

1. สร้างไฟล์ `index.html` และไฟล์ `app.js` ไว้ในโฟลเดอร์เดียวกัน
2. ใน `index.html` เชื่อมไฟล์ JavaScript ด้วยแท็ก `<script src="app.js"></script>`

---

### Step 2: สร้าง Function แบบ Function Declaration

1. ใน `app.js` ประกาศ Function ด้วยคำสั่ง `function` ชื่อ `calculateTotal`
2. ให้ Function รับ parameter 1 ตัว ชื่อ `price`
3. ภายใน Function ให้ใช้ `console.log()` **แสดงข้อความ** `Total price: <price> THB`
   - ใช้ **Template Literal** (เครื่องหมาย backtick `` ` ``) และแทรกค่า `price` ด้วย `${ }`
4. **เรียกใช้** `calculateTotal` โดยส่ง argument เป็น `500`

---

### Step 3: สร้าง Function แบบ Function Expression

1. ประกาศตัวแปร `applyDiscount` ด้วย `const`
2. กำหนดค่าให้ `applyDiscount` เป็น Function ที่ **ไม่มีชื่อ** (anonymous function) และรับ parameter 1 ตัว ชื่อ `discount`
3. ภายใน Function ให้ใช้ `console.log()` **แสดงข้อความ** `You saved: <discount> THB` ด้วย Template Literal
4. **เรียกใช้** `applyDiscount` โดยส่ง argument เป็น `50`

> 💡 Function Expression ต้องปิดท้ายด้วยเครื่องหมาย `;` หลังวงเล็บปีกกา `}` เพราะเป็นคำสั่งกำหนดค่าให้ตัวแปร

---

### Step 4: รันโปรแกรมและตรวจผลลัพธ์

1. เปิดไฟล์ `index.html` ใน browser
2. กด `F12` (หรือคลิกขวา → **Inspect**) แล้วเลือกแท็บ **Console**
3. นักศึกษาควรเห็นผลลัพธ์ 2 บรรทัดตามลำดับนี้:
   - หลังเรียก `calculateTotal(500)` → `Total price: 500 THB`
   - หลังเรียก `applyDiscount(50)` → `You saved: 50 THB`

---

### คำถามชวนคิด

1. ลองย้ายบรรทัด `calculateTotal(500)` ขึ้นไปไว้ **ก่อน** การประกาศ Function แล้วรันใหม่ ยังทำงานได้หรือไม่?
2. ทำแบบเดียวกันกับ `applyDiscount(50)` (ย้ายไปไว้ก่อนการประกาศ) ผลลัพธ์ใน Console เป็นอย่างไร? ต่างจากข้อ 1 เพราะอะไร?
3. ถ้าเปลี่ยน backtick `` ` `` เป็นเครื่องหมายคำพูด `" "` ข้อความที่แสดงจะเปลี่ยนไปอย่างไร?
4. Function ทั้งสองตัวในใบงานนี้ไม่มี `return` ถ้าเขียน `let result = calculateTotal(500);` แล้ว `console.log(result)` จะได้ค่าอะไร?
