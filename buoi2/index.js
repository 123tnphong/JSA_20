// const diem = 10
// console.log(diem)


// Có 3 kiểu biến trong JavaScript: var, let, const.
// var: có thể khai báo lại và gán lại giá trị.
// let: có thể gán lại giá trị nhưng không thể khai báo lại.
// const: không thể gán lại giá trị và không thể khai báo lại.


// Quy tắc đặt tên biến trong JavaScript:
// Nên đặt theo quy tắc camelCase.

let firstName = "phong";
let lastName = "nam";
let email = "123tnphonglq@gmail.com";
let createdAt = "2026-08-11";
let updatedAt = "2026-08-11";

console.log(firstName,lastName,email,createdAt,updatedAt)

//Cộng chuỗi
let fullName = firstName + " " + lastName;
console.log(fullName);

//Tìm số ký tự trong chuỗi
// Đếm từ 1
console.log(fullName.length);

// Phân tách chuỗi
let data = "điện thoại, máy tính, đồng hồ";
let subdata = data.split("");
console.log(subdata);

let data1 = "điện thoại";
let upperCase = data1.toUpperCase(); //Viết hoa toàn bộ các chữ cái
console.log(upperCase);
let lowerCase = data1.toLowerCase(); // Viết thường toàn bộ chữ cái
console.log(lowerCase);

let test = "  Hello World  ";
let trimmedText = test.trim(); //Loại bỏ khoảng trắng hai bên string
console.log(trimmedText);

// Bai 1: Viet hoa ky tu dau tien cua moi tu trong chuoi
let sentenceForTitleCase = "javascript la ngon ngu lap trinh";
let titleCaseSentence = sentenceForTitleCase
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
console.log(titleCaseSentence);

// Bai 2: Noi va in ra hai chuoi
let firstString = "Xin chao";
let secondString = "cac ban";
let combinedString = firstString + " " + secondString;
console.log(combinedString);
