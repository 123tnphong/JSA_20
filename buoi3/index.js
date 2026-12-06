// // các kiểu dữ liệu trong js
// 1. Number : gồm số thực và số nguyên
// 2. string : dữ liệu cho chuỗi ký tự
// 3. boolen : dữ liệu dạng true / false 
// 4. undefined : kiểu dữ liệu chưa gán giá trị
// 5. Null : dữ liện rỗng / chưa có giá trị

//// Các toán tử số học của js
// + - * / // % **
// Chia lấy dư %: Ví dụ 8/3 = 2 dư 2 => 8%3 =2 (lấy dư)

//// Toán tử gán
// cú pháp let <variable> = value
let str = "Hello MindX";


// Toán tử gán cộng:
let a = 10;
a += 4; // tương đương a = a + 4
console.log(a); // Output 14

// Toán tử gán trừ:
a -= 4; // tương đương a = a - 4
console.log(a); // Output 6

// Toán tử gán nhân:
a *= 4; // tương đương a = a * 4
console.log(a); // Output 40

// Toán tử gán chia:
a /= 4; // tương đương a = a / 4
console.log(a); // Output 2.5

//// Toán tử so sánh
// == so sánh bằng
// != so sánh khác
// === so sánh cả giá trị và kiểu dữ liệu của hai biến
// !== kiểm tra xem giá trị và kiểu dữ liệu của hai biến có khác nhau k ?
// > lớn hơn
// < nhỏ hơn
// >= lớn hơn hoặc bằng
// <= nhỏ hơn hoặc bằng

//// Toán tử so sánh
// && and (và)
// || or (hoặc)
// ! (khác)
// Mức độ ưu tiên từ lơns đền bé: !, and, or

// Câu điều kiện
if (hocsinh == "ngoan") {
    console.log("Ngon luôn");
}
else if (hocsinh == "hơi ngoan") {
    console.log("Cũng được");
}
else {
    console.log("Học lại");
}

// bai 1

function kiemtratinhtrangkem(scoop) {
    if (scoop >= 5) {
        console.log(" Ăn nhanh lên")
    }
    else if (scoop == 3) {
        console.log(" Kem sắp hết!")
    }
    else if (scoop == 2) {
        console.log(" Lần một!")
    }
    else if (scoop == 1) {
        console.log(" Lần hai!")
    }
    else if (scoop == 0) {
        console.log(" Hết rồi")
    }
    else {
        console.log("vẫn còn nhiều kem , ăn nhanh m lên !!!")
    }
}
kiemtratinhtrangkem(prompt("nhập số muỗng kem mà bạn có "))


//// Các vòng lặp trong js: for loop, while loop, do while loop
// 1. for loop
for(let i = 1; i <= 50; i++){
    console.log(i)
}
// Vòng lặp này sẽ bắt đầu từ i = 1 đến i <= 50,
// mỗi vòng lặp i sẽ tăng lên 1 đơn vị

// 2. while (condition){
//}
// Vòng lặp while sẽ kiểm tra điều kiện mỗi lần lặp,
// nếu điều kiện đúng(true), khối mã sẽ thực thị
// nếu điều kiện sai(false), khối lệnh sẽ kêst thúc
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// vòng lặp do while:
// Giống với while , tuy nhiên vòng lặp này sẽ đảm bảo khối mã bên
//  trong sẽ chạy ít nhất 1 lần trước khi điều kiện được kiểm tra

i = 1;
do {
    console.log(i);
    i++;
} while (i <= 50);

// Bài 2:
let so1 = 5;
let so2 = 8;

if (so1 > so2) {
    console.log(so1);
} else if (so2 > so1) {
    console.log(so2);
} else {
    console.log("Hai số bằng nhau");
}

// Bai 3:
let x = 3;
let y = -7;
let z = 2;

let tich = x * y * z;

if (tich > 0) {
    alert("Dấu là +") // alert : là hiện thị thông báo ra màn hình cho người dùng
    console.log("Dấu là +")
} else if (tich < 0) {
    alert("Dấu là -")
    console.log("Dấu là -")
} else {
    alert("Tích bằng 0 (không có dấu)")
    console.log("Tích bằng 0 (không có dấu)")
}
// Output: Hiển thị hộp thoại thông báo "Dấu là -"

//Bai 4:
for (let i = 0; i <= 15; i++) {
    if (i % 2 === 0) {
        console.log(i + " là chẵn");
    } else {
        console.log(i + " là lẻ");
    }
}










