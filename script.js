const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-button");
const list = document.getElementById("todo-list");

function createTodoElement(text) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const buttons = document.createElement("div");
  buttons.className = "todo-buttons";

  const doneBtn = document.createElement("button");
  doneBtn.className = "btn-done";
  doneBtn.textContent = "Fertig";
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "Löschen";
  deleteBtn.addEventListener("click", () => {
    list.removeChild(li);
  });

  buttons.appendChild(doneBtn);
  buttons.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttons);

  return li;
}

function addTodo() {
  const value = input.value.trim();
  if (!value) return;

  const todoEl = createTodoElement(value);
  list.appendChild(todoEl);
  input.value = "";
  input.focus();
}

addButton.addEventListener("click", addTodo);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});
