// Tạo mảng user objects, mỗi user có id và tên.
const users = [
  { id: 1, ten: "An" },
  { id: 2, ten: "Bình" },
  { id: 3, ten: "Chi" },
];

// Thêm một user mới vào mảng.
users.push({ id: 4, ten: "Dũng" });

// Cập nhật tên user dựa trên id.
const userCanCapNhat = users.find((user) => user.id === 2);
if (userCanCapNhat) {
  userCanCapNhat.ten = "Bình mới";
}

// Xóa user dựa trên id.
const idCanXoa = 3;
const viTriUserCanXoa = users.findIndex((user) => user.id === idCanXoa);
if (viTriUserCanXoa !== -1) {
  users.splice(viTriUserCanXoa, 1);
}

// Tạo object đại diện cho một người, thêm email và xóa thuộc tính tuổi.
const nguoi = {
  ten: "Minh",
  tuoi: 20,
  thanhPho: "Hà Nội",
};

nguoi.email = "minh@example.com";
delete nguoi.tuoi;

console.log("Danh sách users:", users);
console.log("Thông tin người:", nguoi);

// Bai 2: Task Tracker
const tasks = [
  { id: 1, tieuDe: "Ôn bài JavaScript", hoanThanh: false },
  { id: 2, tieuDe: "Làm bài tập", hoanThanh: true },
];

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

function hienThiTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "Chưa có công việc nào. Hãy thêm task mới!";
    taskList.append(emptyMessage);
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.hoanThanh;
    checkbox.setAttribute("aria-label", `Đánh dấu ${task.tieuDe} đã hoàn thành`);
    checkbox.addEventListener("change", () => {
      task.hoanThanh = checkbox.checked;
      hienThiTasks();
    });

    const title = document.createElement("span");
    title.className = task.hoanThanh ? "task-title completed" : "task-title";
    title.textContent = task.tieuDe;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "Sửa";
    editButton.addEventListener("click", () => {
      const newTitle = prompt("Nhập tên mới cho công việc:", task.tieuDe);
      if (newTitle !== null && newTitle.trim() !== "") {
        task.tieuDe = newTitle.trim();
        hienThiTasks();
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Xóa";
    deleteButton.addEventListener("click", () => {
      const taskIndex = tasks.findIndex((itemTask) => itemTask.id === task.id);
      if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        hienThiTasks();
      }
    });

    item.append(checkbox, title, editButton, deleteButton);
    taskList.append(item);
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const tieuDe = taskInput.value.trim();
  if (tieuDe === "") return;

  tasks.push({ id: Date.now(), tieuDe, hoanThanh: false });
  taskInput.value = "";
  hienThiTasks();
  taskInput.focus();
});

hienThiTasks();
