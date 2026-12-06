// let hocSinh = [
//   { ten: 'An', tuoi: 15, lop: '10A1' },
//   { ten: 'Bình', tuoi: 16, lop: '11A2' },
//   { ten: 'Châu', tuoi: 15, lop: '10A1' },
// ];
// hocSinh.push({ ten: 'Dũng', tuoi: 17, lop: '11A3' });
// for (let i = 0; i < hocSinh.length; i++) {
//   console.log(`Tên: ${hocSinh[i].ten}, Tuổi: ${hocSinh[i].tuoi}, Lớp: ${hocSinh[i].lop}`);
// }
// hocSinh[1].tuoi = 17;
// hocSinh.splice(2, 1);
// console.log(hocSinh);


const tenlop = document.getElementById("ten lop")
tenlop.textContent = "JSA 22"

const text = document.getElementsByClassName("text")
text[0].textContent = "Duc"

const pragraghs = document.getElementsByTagName("p");
// pragraghs[0].style.color = "red";
pragraghs[1].style.color = "blue";

const firstText = document.querySelector(".text");
firstText.style.fontWeight = "bold";

// Thay đổi nội dung bằng innerHTML
const message = document.getElementById("message");
message.innerHTML = "<h1>Nội dung mới<h1/>"

// Thay đổi style
message.style.color = "blue"
message.style.fontSize = "40px"
