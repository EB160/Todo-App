const todoForm = document.querySelector("form");
const todoInput = document.getElementById("todo-input");

const todoListUl = document.getElementById("todo-list");

let allTodos = JSON.parse(localStorage.getItem("todoList")) || [];

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo();
  todoForm.reset();
});

function addTodo() {
  const todoText = todoInput.value.trim();
  if (todoText === "") return;
  allTodos.push({
    text: todoText,
    completed: false,
  });
  saveTodo();
  updateTodoList();
}

function updateTodoList() {
  todoListUl.innerHTML = "";
  allTodos.forEach((todoObj, todoId) => {
    const todoItem = createTodoItem(todoObj, todoId);
    todoListUl.appendChild(todoItem);
  });
}

function createTodoItem(todoObj, index) {
  const todoLi = document.createElement("li");
  todoLi.classList.add("todo");
  const todoId = `todo-${index}`;
  todoLi.innerHTML = `
          <input type="checkbox" id="${todoId}" />
          <label for="${todoId}" class="custom-checkbox">
            <svg
              fill="transparent"
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
            </svg>
          </label>
          <label class="todo-text" for="${todoId}">
            ${todoObj.text}
          </label>
          <button class="delete-button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path
                d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
              />
            </svg>
          </button>
  `;

  const todoButton = todoLi.querySelector(".delete-button");
  todoButton.addEventListener("click", () => {
    deleteTodoItem(index);
  });

  const checkbox = todoLi.querySelector("input");
  checkbox.addEventListener("change", () => {
    allTodos[index].completed = checkbox.checked;
    saveTodo();
  });

  checkbox.checked = todoObj.completed;

  return todoLi;
}

function deleteTodoItem(index) {
  allTodos = allTodos.filter((_, i) => {
    return i !== index;
  });
  saveTodo();
  updateTodoList();
}

updateTodoList();

function saveTodo() {
  localStorage.setItem("todoList", JSON.stringify(allTodos));
}
