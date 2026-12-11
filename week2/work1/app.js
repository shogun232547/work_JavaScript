const number = [10, 20, 30, 40];

// ใช้ method push() เพื่อ เพิ่ม ค่า 100 ต่อท้าย numbers
number.push(100);
console.log(number);

// ใช้ method pop() เพื่อ ลบ สมาชิกตัวสุดท้ายของ numbers
number.pop();
console.log(number);

// ใช้ method `shift()` เพื่อ **ลบ** สมาชิกตัวแรกของ `numbers`
number.shift();
console.log(number);

// ใช้ method `unshift()` เพื่อ **เพิ่ม** ค่า `500` ไว้เป็นสมาชิกตัวแรกของ `numbers`
number.unshift(500);
console.log(number);

// ประกาศตัวแปร `firstNumbers` ด้วย `const` และกำหนดค่าเป็น `[10, 20, 30]`
// ประกาศตัวแปร `secondNumbers` ด้วย `const` และกำหนดค่าเป็น `[300, 500, 700]`
const firstNumbers = [10, 20, 30];
const secondNumbers = [300, 500, 700];

// ใช้ method `concat()` รวม `firstNumbers` กับ `secondNumbers` แล้วเก็บผลลัพธ์ไว้ในตัวแปรใหม่ชื่อ `totalNumbers`
const totalNumbers = firstNumbers.concat(secondNumbers);
console.log(totalNumbers);