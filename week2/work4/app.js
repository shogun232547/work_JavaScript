// ใน `app.js` ประกาศ Function ด้วยคำสั่ง `function` ชื่อ `calculateTotal`
//ภายใน Function ให้ใช้ `console.log()` **แสดงข้อความ** `Total price: <price> THB`
function calculateTotal(price) {
  console.log(`Total price: $${price} THB`);
}

// **เรียกใช้** `calculateTotal` โดยส่ง argument เป็น `500`
calculateTotal(500);

// ประกาศตัวแปร `applyDiscount` ด้วย `const`
//กำหนดค่าให้ `applyDiscount` เป็น Function ที่ **ไม่มีชื่อ** (anonymous function) และรับ parameter 1 ตัว ชื่อ `discount`
const applyDiscount = function(anonymous) {
  console.log(`You saved: ${discount} THB`);
}
applyDiscount(50);