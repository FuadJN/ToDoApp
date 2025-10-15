const todoInput = document.getElementById("inputId");
const todosElem = document.getElementById("todosElem");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editIndex = null;

function renderTodos() {
    todosElem.innerHTML = "";
    todos.forEach((todo, index) => {
        todosElem.innerHTML += `
            <li class="my-2 text-black flex justify-between items-center">
                <span>${todo}</span>
                <div>
                    <button onclick="editTodo(${index})" class="mr-2 bg-yellow-300 px-2 rounded">Edit</button>
                    <button onclick="deleteTodo(${index})" class="bg-red-500 px-2 rounded text-white">Delete</button>
                </div>
            </li>`;
    });
}

function addTodo() {
    const value = todoInput.value.trim();
    if (!value) return alert("Please enter a todo!");
    todos.push(value);
    localStorage.setItem("todos", JSON.stringify(todos));
    todoInput.value = "";
    renderTodos();
}

function editTodo(index) {
    todoInput.value = todos[index];
    editIndex = index;
    addBtn.disabled = true;
    saveBtn.disabled = false;
    todoInput.focus();
}

function saveTodo() {
    const value = todoInput.value.trim();
    if (!value) return alert("Xahis olunur ToDo əlavə edin!");
    todos[editIndex] = value;
    localStorage.setItem("todos", JSON.stringify(todos));
    editIndex = null;
    todoInput.value = "";
    addBtn.disabled = false;
    saveBtn.disabled = true;
    renderTodos();
}

function deleteTodo(index) {
    if (confirm("Todo-nu silməyə əminsiz ?")) {
        todos.splice(index, 1);
        localStorage.setItem("todos", JSON.stringify(todos));
        renderTodos();
    }
}

addBtn.addEventListener("click", addTodo);
saveBtn.addEventListener("click", saveTodo);

todoInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        if (editIndex === null) {
            addTodo();
        } else {
            saveTodo();
        }
    }
});

renderTodos();