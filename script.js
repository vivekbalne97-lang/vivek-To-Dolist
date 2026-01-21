// ===== ELEMENT REFERENCES =====
const totalCountEl = document.getElementById("totalCount");
const doneCountEl = document.getElementById("doneCount");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const fireContainer = document.getElementById("fire-container");

// ===== COUNTERS =====
let total = 0;
let done = 0;

// ===== UPDATE COUNTS =====
function updateCounts() {
  totalCountEl.textContent = `Total tasks: ${total}`;
  doneCountEl.textContent = `Completed: ${done}`;
}

// ===== FIRE EFFECT FUNCTION 🔥 =====
function createFire() {
  for (let i = 0; i < 8; i++) {
    const fire = document.createElement("div");
    fire.className = "fire";

    fire.style.left = `${Math.random() * 60 - 30}px`;
    fire.style.animationDuration = `${1 + Math.random()}s`;

    fireContainer.appendChild(fire);

    setTimeout(() => {
      fire.remove();
    }, 1500);
  }
}

// ===== ADD TASK =====
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;

  // 🔥 Fire animation
  createFire();

  total++;

  const li = document.createElement("li");
  li.className = "task-item";

  // Task text
  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = text;

  // Button group
  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";

  // Done button
  const doneBtn = document.createElement("button");
  doneBtn.className = "btn done";
  doneBtn.textContent = "Done";
  doneBtn.addEventListener("click", () => {
    if (!li.classList.contains("completed")) {
      li.classList.add("completed");
      done++;
      updateCounts();
    }
  });

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.className = "btn remove";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    if (li.classList.contains("completed")) {
      done--;
    }
    total--;
    li.remove();
    updateCounts();
  });

  // Append buttons
  btnGroup.appendChild(doneBtn);
  btnGroup.appendChild(removeBtn);

  // Append elements
  li.appendChild(taskText);
  li.appendChild(btnGroup);
  taskList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();
  updateCounts();
});

// ===== ENTER KEY SUPPORT =====
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});
