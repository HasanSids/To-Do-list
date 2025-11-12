// ✅ Get elements
const input = document.getElementById("todo-input");
const button = document.getElementById("todo-btn");
const list = document.getElementById("todo-list");

// ✅ Load saved todos
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

// ✅ Save to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ✅ Create single todo item
function createTodoNode(todo, index) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    saveTodos();
    render();
  });

  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  if (todo.completed) textSpan.style.textDecoration = "line-through";

  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo:", todo.text);
    if (newText && newText.trim() !== "") {
      todo.text = newText.trim();
      saveTodos();
      render();
    }
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    saveTodos();
    render();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);

  return li;
}

// ✅ Render all todos
function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

// ✅ Add new todo
function addTodos() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, completed: false });
  input.value = "";
  saveTodos();
  render();
}

// ✅ Button click
button.addEventListener("click", addTodos);

// ✅ First render
render();
