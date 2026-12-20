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
// let mode = "dark";
// let colour;
// if(mode === "dark") {
//   colour = "black";
// }
// if (mode === "light") {
//   colour = "white";
// }
// console.log("The colour is:", colour);  
 
//   let color;
// if (mode === "dark") {
//   color = "black";
// } else if (mode === "light") {
//   color = "white";
// }
// console.log("The colour is:", color);  
 
// let age = 25 
// if (age >= 18) {
//   console.log("You can vote.");
// } else {
//   console.log("You cannot vote.");
// }
// else always comes at the end of the if else statement

//odd or even number
//  let number = 7;
// if (number % 2 === 0) {
//   console.log(number + " is an even number.");
// } else {
//   console.log(number + " is an odd number.");
// } 

// else if statement says if the first condition is false then check the second condition and if that is also false then check the third condition and so on. If all conditions are false then execute the else block.
// let mode = "indigo";
// let color;

// if (mode === "dark") {
//   color = "black";
// } else if (mode === "blue") {
//   color = "blue";
// } else if (mode === "pink") {
//   color = "pink";
// }else{
//   color = "white";
// }
// console.log("The colour is:", color);
// Ternary Operator: condition ? expression1 : expression2 works like if else statement but in a single line with condition ? expression1 : expression2
// let age = 20;
//  let result = (age >= 18) ? "You can vote." : "You cannot vote.";
// console.log(result);
//simple if else statement
//MDn documentation switch statement: switch(expression) { case value1: // code to be executed if expression === value1 break; case value2: // code to be executed if expression === value2 break; default: // code to be executed if expression doesn't match any case }
//alert("Hello, kese ho!");// alert is a function that displays a message in a dialog box
//let name = prompt("Enter your name:"); // prompt is a function that displays a dialog box that prompts the user for input
//console.log("Hello, " + name + "!"); // console.log is a function that prints a message to the console
//let number = prompt("Enter a number:"); 
// check if the number is multiple of 5
//if (number % 5 === 0) {
 // console.log(number + " is a multiple of 5.");
//} else {
  //console.log(number + " is not a multiple of 5.");
//}
//practice qs2 - javascript program that takes a score as input and prints the corresponding grade based on the following criteria:
let score = prompt("Enter your score:");
if (score >= 90 && score <= 100) {
  console.log("Grade: A congartulations!");
} else if (score >= 70 && score < 89) {
  console.log("Grade: B");
} else if (score >= 60 && score < 69) {
  console.log("Grade: C");
} else if (score >= 50 && score < 59) { 
  console.log("Grade: D");
} else if (score >= 0 && score < 49) {
  console.log("Grade: F");
} else if (score < 0 || score > 100) {
  console.log("Invalid score. Please enter a score between 0 and 100.");
}

