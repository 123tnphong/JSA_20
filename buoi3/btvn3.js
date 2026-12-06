// let n;

// while (true) {
//     const input = prompt("Nhập một số nguyên dương n:");
//     n = Number(input);

//     if (input !== null && input.trim() !== "" && Number.isInteger(n) && n > 0) {
//         break;
//     }

//     alert("Giá trị không hợp lệ. Vui lòng nhập một số nguyên dương.");
// }

// let tongChan = 0;
// let tongLe = 0;

// for (let i = 1; i <= n; i++) {
//     if (i % 2 === 0) {
//         tongChan += i;
//     } else {
//         tongLe += i; 
//     }
// }

// console.log(`Tổng các số chẵn từ 1 đến ${n}: ${tongChan}`);
// console.log(`Tổng các số lẻ từ 1 đến ${n}: ${tongLe}`);

// Bài 2: In tam giác số
let soHang;

while (true) {
    const input = prompt("Nhập số hàng của tam giác:");
    soHang = Number(input);

    if (input !== null && input.trim() !== "" && Number.isInteger(soHang) && soHang > 0) {
        break;
    }

    alert("Giá trị không hợp lệ. Vui lòng nhập một số nguyên dương.");
}

for (let i = 1; i <= soHang; i++) {
    let dong = "";

    for (let j = 1; j <= i; j++) {
        dong += j;
    }

    console.log(dong);
}

// In chuỗi đối xứng
const chuoi = prompt("Nhập một chuỗi:");
let chuoiDaoNguoc = "";

for (let i = chuoi.length - 1; i >= 0; i--) {
    chuoiDaoNguoc += chuoi[i];
}

console.log(chuoi + chuoiDaoNguoc);
