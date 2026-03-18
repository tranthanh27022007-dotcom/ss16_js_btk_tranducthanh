let tasks = ["Quét nhà", "Giặt quần áo"];

let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

function renderTasks() {
  list.innerHTML = ""; 

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i];
    list.appendChild(li);
  }
}

function addTask() {
  let value = input.value.trim();

  if (value === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }

  tasks.push(value);

  renderTasks();

  input.value = "";
}

button.onclick = addTask;

renderTasks();