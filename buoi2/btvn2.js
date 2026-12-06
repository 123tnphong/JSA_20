// Câu 1: Khai báo biến và kiểu dữ liệu cơ bản trong JavaScript

var city = "Hà Nội";
let age = 25;
const PI = 3.14;

let temperature = 28;
let greeting = "Hello, everyone!";
let isJavaScriptFun = true;
let nothing = null;
let notDefined = undefined;
let uniqueID = Symbol("id");
let numbers = [1, 2, 3, 4, 5];
let person = {
  name: "An",
  age: 25,
  city: "Hà Nội",
};

let greetingUppercase = greeting.toUpperCase();
let greetingReplaced = greeting.replace("Hello", "Good afternoon");

console.log(city, age, PI);
console.log(temperature, greeting, isJavaScriptFun);
console.log(nothing, notDefined, uniqueID, numbers, person);
console.log(greetingUppercase, greetingReplaced);

// Câu 2: Thao tác với chuỗi và nhập dữ liệu


let firstPart = "JavaScript";
let secondPart = "cơ bản";
let combinedString = firstPart + " " + secondPart;
let substring = combinedString.substring(0, 10);
let combinedStringLength = combinedString.length;

console.log("Chuỗi sau khi nối:", combinedString);
console.log("Chuỗi sau khi cắt:", substring);
console.log("Độ dài chuỗi:", combinedStringLength);

// Nhập một chuỗi và in ra dạng chữ hoa.
let userInput = prompt("Nhập một chuỗi:");
console.log("Chuỗi in hoa:", userInput.toUpperCase());

// Nhập tên và tuổi, sau đó in thông báo.
let userName = prompt("Nhập tên của bạn:");
let userAge = Number(prompt("Nhập tuổi của bạn:"));
console.log(`Tên bạn là ${userName} và bạn ${userAge} tuổi.`);

// Nhập một câu và in ra số ký tự trong câu.
let sentence = prompt("Nhập một câu:");
console.log("Độ dài câu:", sentence.length);
