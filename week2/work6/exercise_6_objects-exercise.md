# Objects Exercise

> ในแบบฝึกหัดนี้ นักศึกษาจะได้ฝึกสร้าง Object ใน JavaScript เข้าถึงข้อมูลด้วย **Dot Notation** และ **Bracket Notation** แก้ไขค่า property เดิม และเพิ่ม property ใหม่เข้าไปใน Object

---

### Step 1: เตรียมไฟล์และสร้าง Object

1. สร้างไฟล์ `index.html` และไฟล์ `app.js` ไว้ในโฟลเดอร์เดียวกัน
2. ใน `index.html` เชื่อมไฟล์ JavaScript ด้วยแท็ก `<script src="app.js"></script>`
3. ใน `app.js` ประกาศตัวแปร `car` ด้วย `const` และกำหนดค่าเป็น Object ที่มี property ดังนี้:
   - `brand` มีค่าเป็น `"Toyota"` (String)
   - `year` มีค่าเป็น `2024` (Number)
   - `colors` มีค่าเป็น array `["White", "Black", "Silver"]` (Array)
   - `isElectric` มีค่าเป็น `false` (Boolean)
4. แสดงผล `car` ด้วย `console.log()`

---

### Step 2: เข้าถึงข้อมูลใน Object

1. ใช้ operator `typeof` **ตรวจสอบ** ชนิดข้อมูลของ `car`
   - แสดงผลด้วย `console.log()`
2. ใช้ **Dot Notation** เข้าถึง property `colors` แล้วดึง **สมาชิกตัวแรก** ของ array ออกมา
   - แสดงผลด้วย `console.log()`
3. ใช้ **Bracket Notation** เข้าถึง property `isElectric`
   - แสดงผลด้วย `console.log()`

> 💡 Bracket Notation ต้องเขียนชื่อ property เป็น String ไว้ในวงเล็บเหลี่ยม `[ ]`

---

### Step 3: แก้ไขค่า Property เดิม

1. แสดงผลค่า `brand` ปัจจุบันด้วย `console.log()`
2. **เปลี่ยน** ค่า `brand` เป็น `"Honda"` และแสดงผลภายในคำสั่ง `console.log()` เดียวกัน
   - ให้เขียนการกำหนดค่าไว้ในวงเล็บ `( )` ภายใน `console.log()`

---

### Step 4: เพิ่ม Property ใหม่

1. **เพิ่ม** property ใหม่ชื่อ `model` ให้กับ `car` โดยมีค่าเป็น `"Civic"`
2. แสดงผล `car` ด้วย `console.log()`
   - สังเกตว่า `brand` และ `model` เปลี่ยนไปจาก Step 1 อย่างไร

---

### Step 5: รันโปรแกรมและตรวจผลลัพธ์

1. เปิดไฟล์ `index.html` ใน browser
2. กด `F12` (หรือคลิกขวา → **Inspect**) แล้วเลือกแท็บ **Console**
3. นักศึกษาควรเห็นผลลัพธ์ 7 บรรทัดตามลำดับนี้:
   - แสดง `car` ครั้งแรก → `{brand: 'Toyota', year: 2024, colors: Array(3), isElectric: false}`
   - หลัง `typeof car` → `object`
   - หลังเข้าถึงสมาชิกตัวแรกของ `colors` → `White`
   - หลังเข้าถึง `isElectric` → `false`
   - แสดง `brand` ก่อนแก้ไข → `Toyota`
   - หลังเปลี่ยน `brand` → `Honda`
   - แสดง `car` หลังเพิ่ม `model` → `{brand: 'Honda', year: 2024, colors: Array(3), isElectric: false, model: 'Civic'}`

> 💡 `Array(3)` หมายถึง property นั้นเป็น array ที่มีสมาชิก 3 ตัว กดลูกศร ▶ เพื่อดูสมาชิกข้างในได้

---

### คำถามชวนคิด

1. `car` ประกาศด้วย `const` แต่ทำไมเรายังแก้ค่า `brand` และเพิ่ม `model` ได้?
2. ลองกดลูกศร ▶ เพื่อขยาย `car` ที่แสดงครั้งแรกใน Console จะเห็น `brand` เป็น `"Toyota"` หรือ `"Honda"`? เพราะอะไร?
3. ถ้ามีตัวแปร `let key = "year"` จะเข้าถึงค่า `year` ผ่านตัวแปร `key` ได้ด้วย notation แบบใด และทำไมอีกแบบใช้ไม่ได้?
4. ลอง `console.log(typeof car.colors)` ผลลัพธ์คืออะไร? แล้วจะตรวจสอบว่าเป็น Array จริงได้อย่างไร?
