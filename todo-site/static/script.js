const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

const CARD_W = 220;
const CARD_H = 100;

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function randomSpot() {
  const maxX = Math.max(20, window.innerWidth - CARD_W - 20);
  const maxY = Math.max(140, window.innerHeight - CARD_H - 20);
  return {
    x: 20 + Math.random() * (maxX - 20),
    y: 140 + Math.random() * (maxY - 140)
  };
}

function render() {
  list.innerHTML = "";
  tasks.forEach((task) => list.appendChild(makeCard(task)));
}

function makeCard(task) {
  const card = document.createElement("div");
  card.className = "task-card" + (task.done ? " done" : "");
  card.style.left = task.x + "px";
  card.style.top = task.y + "px";

  const check = document.createElement("input");
  check.type = "checkbox";
  check.className = "task-check";
  check.checked = task.done;
  check.addEventListener("change", () => {
    task.done = check.checked;
    card.classList.toggle("done", task.done);
    save();
  });

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = task.text;

  const del = document.createElement("button");
  del.className = "task-delete";
  del.textContent = "✕";
  del.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    save();
    card.remove();
  });

  card.appendChild(check);
  card.appendChild(span);
  card.appendChild(del);

  makeDraggable(card, task);
  return card;
}

function makeDraggable(card, task) {
  let startX, startY, origX, origY, dragging = false;

  card.addEventListener("pointerdown", (e) => {
    if (e.target.closest("input, button")) return; // don't drag from the checkbox or delete button
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = card.offsetLeft;
    origY = card.offsetTop;
    card.setPointerCapture(e.pointerId);
    card.style.zIndex = 5;
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    let x = origX + e.clientX - startX;
    let y = origY + e.clientY - startY;
    x = Math.min(Math.max(0, x), window.innerWidth - card.offsetWidth);
    y = Math.min(Math.max(0, y), window.innerHeight - card.offsetHeight);
    card.style.left = x + "px";
    card.style.top = y + "px";
  });

  card.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    task.x = card.offsetLeft;
    task.y = card.offsetTop;
    card.style.zIndex = "";
    save();
  });
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const spot = randomSpot();
  const task = {
    id: Date.now(),
    text: text,
    done: false,
    x: spot.x,
    y: spot.y
  };

  tasks.push(task);
  save();
  list.appendChild(makeCard(task));

  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

render();