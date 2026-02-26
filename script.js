const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");

function updateCounter() {
  const total = taskList.children.length;
  taskCounter.textContent = `Total Tasks: ${total}`;
}

function addTask() {
  const value = taskInput.value.trim();

  // Validation: do not allow empty tasks
  if (value.length === 0) return;

  // Create elements (required)
  const li = document.createElement("li");
  li.classList.add("item");

  const taskSpan = document.createElement("span");
  taskSpan.classList.add("task");
  taskSpan.textContent = value;

  taskSpan.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.classList.add("btn", "btn-remove");
  removeBtn.textContent = "Remove";

  removeBtn.addEventListener("click", () => {
    li.remove();
    updateCounter();
  });

  li.appendChild(taskSpan);
  li.appendChild(removeBtn);
  taskList.appendChild(li);

  // Cleanup: clear input immediately
  taskInput.value = "";
  taskInput.focus();

  updateCounter();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

updateCounter();
