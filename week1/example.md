# 0. Setup

1. create index.html
2. create app.js

# 1. JavaScript Begginers

## 1.1 console and Comment

```javaScript
// console
console.log("Hello world");
console.log();
console.log(console);

console.error("This is an ERROR");
console.warn("Waring");

console.table({
    name: "Sitthikorn",
    age: 400,
    location: ["THAILAND"]
});

// Comment
// This is one line comment  : Short cut: CTRL + ฝ

console.log("Hi");

/*
    This is
    multi-line
    comment
*/

/** Unorder comment
 * bla
 * bla
 * bla
 * เขียนอธิบายฟังก์ชัน
 */


```

## 1.2 variable let const var

```javaScript
// variable  let const  var(ไม่นิยม)
let variable;
// console.log(variable);  // undefined

let name = "Tum teacher"
console.log(name);


const firstName = "Sitthikorn Science"
console.log(firstName);

name = "Tum teacher2"
console.log(name);

// firstName = "new name"

let total = 0; // ต้องบวกเพิ่มเรื่อย ๆ จึงใช้let
total = total + 10; // ทําได้
// name = 'Tum Sitthikorn';
//  พังทันที: TypeError: Assignment to constant variable

```

## 1.3 Ariithematic Operators

```javaScript
// Number
const randomNumber = 10200;
const favNumber = 21;
let num = 2;

//basci math
console.log(2 + 2);
console.log(2 - 2);
console.log(2 * 2);
console.log(2 / 2);
console.log(2 % 2);
console.log(2 ** 2);

console.log(num);
console.log("++ แสดงของเดิม 'ก่อนบวก' ");
console.log(num++);
console.log("-- แสดงของเดิม 'ก่อนลบ' ");
console.log(num--);


```

## 1.4 Boolean

```javaScript
const a = true,
b = false

const c = 4

// 1. Logical AND &&
console.log(a && a);
console.log(a && b);

console.log( c > 2 && c < 2);

// 2. Logical OR ||

console.log(a || b);
console.log(b || b);
console.log( c > 2 || c < 2);

// 3. Logical NOT !
console.log(!a);
console.log(!b);

let password = "sitthikorn-tum"
if (password.length >= 8 && password.includes("tum")) {
    console.log("Valid Password ");
} else {
    console.log("Invalid password");
}
```

## 1.5 Comparision Operators

```javaScript
// Comparison Operators  // true  false

// Relational Operators  > < >= <=

console.log(10 > 10);   // false
console.log(10 < 10);   // false
console.log(10 >= 10);  // true
console.log(10 <= 10);  // true

// Equality operators
// ===  !==  == !=

console.log(10 === 10);     // true
console.log(10 !== 10);     // false
console.log(10 == 10);      // true
console.log(10 != 10);      // false

```

## 1.5 Special Data Type

```javaScript
let nickName;  //Undifined
let isLoggedIn = NaN;
let number = 10;
console.log(number + undefined); //NAN
console.log(null + 10); //  10
console.log(undefined + 10); //  NAN

```

## 1.6 Strings Value

```javaScript
    // String
let firstName = "sitthikorn";
let lastName = "mangkala";
// let fullName = firstName + lastName
// console.log(fullname);

// 1. concatenation
// let fullName = firstName + " " + lastName
let fullName = firstName.concat(lastName);
console.log(fullName);

// 2.append
// firstName += " something else";
// console.log(firstName);

// 3. Length
console.log(firstName.length);

// 4. CASES
console.log(firstName.toUpperCase());
console.log(firstName.toLowerCase());

// 5.SLICE

console.log(fullName.slice(0, 3));

// 6.SPLIT and JOIN

console.log(fullName.split(""));
console.log(fullName.split("").join("-"));

// 7. INCLUDES
console.log(fullName.includes("Tum")); // false
console.log(fullName.includes("rnm")); // ftrue

// 8. trim
console.log(fullName.trim());


```

## 1.7 Conditional

```javaScript
    // if  else  if

/* === syntax ===
if (condition) {
    // code
} else {
   // code
}
*/

let a = 20,
  b = 30;

if (a > b) {
  console.log("a is greater than b");
} else if (a < b) {
  console.log("a is less than b");
} else {
  console.log("a is equal to b");
}

// a = 40, b = 30   // a = 20, b = 30 // a = 30, b = 30

let time = 9;
let greeting;

if (time < 12) {
  greeting = "Good morning";
} else if (time < 18) {
  greeting = "Good afternoon";
} else {
  greeting = "Good evening";
}

console.log(greeting);

let password;

if (password === 8) {
  console.log("Welcome");
} else if (password <= 8) {
  console.log("Password is too short");
} else if (password >= 8) {
  console.log("Too long  password");
  console.log("Password should be 8 characters");
} else {
  console.log("Please provide a password");
}

// let password2; // undefined

// if (password2.length === 8) {
//   console.log("Welcome");
// } else if (password2.length <= 8) {
//   console.log("password is too short");
// } else if (password2.length >= 8) {
//   console.log("Too long  password");
//   console.log("password should be 8 characters");
// } else {
//   console.log("Please provide a password");
// }



// try {
//   if (password2.length === 8) {
//     console.log("Welcome");
//   } else if (password2.length <= 8) {
//     console.log("password is too short");
//   } else if (password2.length >= 8) {
//     console.log("Too long  password");
//     console.log("password should be 8 characters");
//   } else {
//     console.log("Please provide a password");
//   }
// } catch (error) {
//   console.log("Please provide a password from try catch");
// }
```

## 1.8 For loop

```javaScript

for (let i =0; i <= 5; i++) {
    console.log("Hello world");
}

for (let i = 0; i < 5; i++) {
    console.log(i);
}

```


## 1.9 While loop 

```javaScript 
// while loop 
let i = 1
while (i <= 5 ) {
    console.log("JavaScript", i);
    i++;
}
```