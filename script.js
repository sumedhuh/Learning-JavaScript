// This is a code that prints "Hello, World!" to the console
/*this fhkgjkgkg*/
console.log("Helwwlo, World!");
//This is a comment 
/* opreators in javascript
1. Arithmetic Operators: +, -, *, /, %, ++, --
2. Assignment Operators: =, +=, -=, *=, /=, %= */

// console.log("a + b = " + (a + b)); // Addition
// console.log("a - b = " + (a - b)); // Subtraction
// console.log("a * b = " + (a * b)); // Multiplication
// console.log("a / b = " + (a / b)); // Division
// console.log("a % b = " + (a % b)); // Modulus  remainder
// console.log("a ** b = " + (a ** b)); // Exponentiation 
// unary operator
// let a=5;
// let b = 2;

// console.log("a =", a, "b =", b);
//a = a + 1; // Increment a by 1
// a++; // Increment a by 1 post
// ++a; // Increment a by 1 pre
// console.log(a); // Output: 6
// console.log("a++ = ", a++); // Output: 6 (post-increment)
// console.log("a = ", a); // Output: 7 (after post-increment)
// console.log("--a = ", --a); // Output: 6 (pre-decrement)
// console.log("a = ", a); // Output: 6 (after pre-decrement)
/* Assignment Operators:
= : Assigns a value to a variable.
+= : Adds a value to a variable and assigns the result to that variable.   */
// let a = 5;
// let b = 2;

// a += 4; // a=a+4 => a=5+4 => a=9
// console.log("a =", a); // Output: 9

// a -= 4; // a=a-4 => a=9-4 => a=5
// console.log("a =", a); // Output: 5
//  a **= 4; // a=a**4 => a=5**4 => a=625
// console.log("a =", a); // Output: 625
//Comparison Operators: ==, ===, !=, !==, >, <, >=, <=
// equal to operator, ==, equal and type, ===, not equal to operator, !=, not equal and type, !==, greater than operator, >, less than operator, <, greater than or equal to operator, >=, less than or equal to operator, <=
// let a = 5; // number

// let b = "5"; // string
 
// console.log("a == b:", a == b); // true (values are equal)
// console.log("a === b:", a === b); // false (values are equal but types are different) strict equality operator
// console.log("a != b:", a != b); // false (values are equal)
// console.log("a !== b:", a !== b); // true (values are equal but types are different) strict inequality operator
// console.log("a > b:", a > b); // false (5 is not greater than 5)
// console.log("a < b:", a < b); // false (5 is not less than 5)
// console.log("a >= b:", a >= b); // true (5 is equal to 5)
// console.log("a <= b:", a <= b); // true (5 is equal to 5)

// Logical Operators: &&, ||, !

// logical AND operator, &&, logical OR operator, ||, logical NOT operator, !
let a = 6;
 let b = 5;

  let cond1 = a > b; // true
  let cond2 = a === 5; // false
/*  cond1 cond2 result
 logical AND (&&) true true true if we want to check if both conditions are true

 logical or (||) true false true if we want to check if at least one condition is true
 logical not (!) false true  */
 
//conditional statements  to implement some condition in the code
//If statements: if, else if, else
// let age = 18;
let mode = "dark";
let colour;
if(mode === "dark") {
  colour = "black";
}
if (mode === "light") {
  colour = "white";
}
console.log("The colour is:", colour);  
// if (age >= 18) {
//   console.log("You can vote.");
// }
// if(age < 18) {
//   console.log("you cannot vote.");  
// }

