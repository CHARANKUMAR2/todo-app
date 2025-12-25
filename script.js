// ================================
// Select DOM elements first
// ================================

const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-button");
const list = document.getElementById("todo-list");


// ================================
// Load todos from localStorage
// If data exists, parse it
// Otherwise, start with empty array
// ================================

const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];


// ================================
// Save current todos array to localStorage
// ================================

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


// ================================
// Create a DOM node for a single todo object
// This function handles ONLY ONE todo item
// ================================

function createTodoNode(todo, index) {

  // Create list item
  const li = document.createElement("li");

  // ----------------
  // Checkbox to toggle completion
  // ----------------
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  checkbox.addEventListener("change", () => {
    // Update state (not DOM)
    todo.completed = checkbox.checked;

    // Save + re-render
    saveTodos();
    render();
  });

  // ----------------
  // Text span for todo text
  // ----------------
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8px";

  // Visual feedback when completed
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
    textSpan.style.opacity = "0.5";
  }

  // ----------------
  // Double-click to edit todo
  // ----------------
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo", todo.text);

    if (newText && newText.trim()) {
      todo.text = newText.trim();
      saveTodos();
      render();
    }
  });

  // ----------------
  // Delete todo button
  // ----------------
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", () => {
    // Remove todo from array
    todos.splice(index, 1);

    saveTodos();
    render();
  });

  // ----------------
  // Append all elements to li
  // ----------------
  li.append(checkbox, textSpan, delBtn);

  // Return the complete todo node
  return li;
}


// ================================
// Render the todo task list from todos array
// ================================

function render() {
  // Clear existing UI
  list.innerHTML = "";

  // Recreate each todo item
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.append(node);
  });
}


// ================================
// Add new todo
// ================================

function addTodo() {
  const text = input.value.trim();

  // If input is empty, do nothing
  if (!text) return;

  // Push new todo object into array
  todos.push({
    text: text,
    completed: false
  });

  // Clear input
  input.value = "";

  // Save + re-render
  saveTodos();
  render();
}


// ================================
// Add button click action
// ================================

addBtn.addEventListener("click", addTodo);


// ================================
// Initial render on page load
// ================================

render();
