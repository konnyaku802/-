
const STORAGE_KEY = "class-todo-items-v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const dateInput = document.getElementById("todo-date");
const timeInput = document.getElementById("todo-time");
const list = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  list.innerHTML = "";

  emptyMessage.style.display = todos.length === 0 ? "block" : "none";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const details = document.createElement("div");
    details.className = "todo-details";

    const date = document.createElement("span");
    date.className = "todo-date";

    if (todo.date) {
      const [year, month, day] = todo.date.split("-");
      date.textContent = `${Number(month)}月${Number(day)}日`;
    }

    const time = document.createElement("span");
    time.className = "todo-time";
    time.textContent = todo.time || "";

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;
    if (todo.completed) {
      text.classList.add("completed");
    }

    details.append(date, time, text);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", () => {
      todos = todos.filter((item) => item.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    li.append(checkbox, details, deleteButton);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: crypto.randomUUID(),
    text,
    date: dateInput.value,
    time: timeInput.value,
    completed: false
  });

  saveTodos();
  renderTodos();

  input.value = "";
  dateInput.value = "";
  timeInput.value = "";
  input.focus();
});

renderTodos();
