let todos = [];

function render() {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  todos.forEach((item, index) => {
    let li = document.createElement("li");
    li.className = "todo-item " + (item.completed ? "completed" : "");

    li.innerHTML = `
                <input type="checkbox" ${item.completed ? "checked" : ""} onchange="toggle(${index})">
                <span class="todo-text">${item.text}</span>
                <div class="btn-group">
                    <button class="btn-edit" onclick="editMode(${index})">Sửa</button>
                    <button class="btn-delete" onclick="del(${index})">Xóa</button>
                </div>
            `;
    list.appendChild(li);
  });
  updateFooter();
}

function addTodo() {
  const input = document.getElementById("todo-input");
  let val = input.value.trim();

  if (val === "") {
    alert("Tên công việc không được để trống!");
    input.focus();
    return;
  }

  todos.push({ text: val, completed: false });
  input.value = "";
  input.focus();
  render();
}

document.getElementById("todo-input").onkeydown = (e) => {
  if (e.key === "Enter") addTodo();
};

function toggle(index) {
  todos[index].completed = !todos[index].completed;
  render();
}

function del(index) {
  if (confirm("Bạn có chắc chắn muốn xóa công việc này?")) {
    todos.splice(index, 1);
    render();
  }
}

function editMode(index) {
  const li = document.getElementById("todo-list").children[index];
  const oldText = todos[index].text;

  li.innerHTML = `
            <input type="text" class="edit-input" id="edit-input-${index}" value="${oldText}">
            <div class="btn-group">
                <button class="btn-save" onclick="saveEdit(${index})">Lưu</button>
                <button class="btn-cancel" onclick="render()">Hủy</button>
            </div>
        `;

  const inp = document.getElementById(`edit-input-${index}`);
  inp.focus();
  inp.onkeydown = (e) => {
    if (e.key === "Enter") saveEdit(index);
    if (e.key === "Escape") render();
  };
}

function saveEdit(index) {
  const inp = document.getElementById(`edit-input-${index}`);
  let newVal = inp.value.trim();

  if (newVal === "") {
    alert("Nội dung không được để trống!");
    return;
  }

  todos[index].text = newVal;
  render();
}

function updateFooter() {
  let total = todos.length;
  let done = todos.filter((t) => t.completed).length;
  document.getElementById("todo-count").innerText =
    `${done}/${total} công việc hoàn thành`;

  const badge = document.getElementById("all-done-badge");
  if (total > 0 && done === total) {
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

render();
