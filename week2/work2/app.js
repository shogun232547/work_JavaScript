// ใน `app.js` ประกาศตัวแปร `fruits` ด้วย `let` และกำหนดค่าเป็น array ที่มีสมาชิกตามลำดับดังนี้:
//    - `"มะม่วง"`, `"ทุเรียน"`, `"มังคุด"`, `"เงาะ"`
let fruits = ["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"];
console.log(fruits);

// ใช้ method `includes()` **ตรวจสอบ** ว่าใน `fruits` มี `"ทุเรียน"` หรือไม่
console.log(fruits.includes("ทุเรียน"));

// ใช้ method `includes()` **ตรวจสอบ** ว่าใน `fruits` มี `"ส้ม"` หรือไม่
console.log(fruits.includes("ส้ม"));

// ใช้ method `join()` **ต่อ** สมาชิกทั้งหมดใน `fruits` เป็น String โดยใช้ตัวคั่น `" / "`
console.log(fruits.join(" / "));

// ใช้ method `reverse()` **สลับ** ลำดับสมาชิกใน `fruits` จากหลังมาหน้า
console.log(fruits.reverse());

// ใช้ method `slice()` **ตัด** สมาชิกตั้งแต่ index `0` ถึงก่อน index `2` ออกมา
console.log(fruits.slice(0, 2));

// ใช้ method `slice()` **ตัด** สมาชิกตั้งแต่ index `1` ถึงก่อน index `4` ออกมา
console.log(fruits.slice(1, 4));

// ประกาศตัวแปร `prices` ด้วย `let` และกำหนดค่าเป็น array `[250, 45, 1200, 80, 300]`
let prices = [250, 45, 1200, 80, 300];

// ใช้ method `sort()` กับ `prices` **โดยไม่ใส่** argument ใด ๆ แล้วเก็บผลไว้ในตัวแปร `sortDefault`
let sortDefault = prices.sort();
console.log(sortDefault);

// ใช้ method `sort()` กับ `prices` **โดยใส่** argument เป็น function `(a, b) => a - b` แล้วเก็บผลไว้ในตัวแปร `sortAsc`
let sortAsc = prices.sort((a, b) => a - b);
console.log(sortAsc);

// ใช้ method `sort()` กับ `prices` **โดยใส่** argument เป็น function `(a, b) => b - a` แล้วเก็บผลไว้ในตัวแปร `sortDesc`
let sortDesc = prices.sort((a, b) => b - a);
console.log(sortDesc); 