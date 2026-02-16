let allTasks = [];
let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const editIdInput = document.getElementById("editId");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const clearCompletedBtn = document.getElementById("clearCompleted");
const filterButtons = document.querySelector(".filters");


init();

function init(){
  loadFromStorage();
  render();
}

/* ---------------- ADD / UPDATE ---------------- */

taskForm.addEventListener("submit", function(e){
  e.preventDefault();

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const priority = priorityInput.value;
  const dueDate = dueDateInput.value;
  const editId = editIdInput.value;

  if(title === ""){
    alert("Title required");
    return;
  }

  if(dueDate){
    const selected = new Date(dueDate);
    const today = new Date();
    today.setHours(0,0,0,0);
    if(selected < today){
      alert("Past date not allowed");
      return;
    }
  }

  if(editId){
    const task = allTasks.find(t => t.id === editId);
    task.title = title;
    task.description = description;
    task.priority = priority;
    task.dueDate = dueDate;
  }else{

    const task = {
      id: Date.now().toString(),
      title,
      description,
      priority,
      dueDate,
      completed:false,
      createdAt: new Date().toISOString()
    };

    allTasks.push(task);
  }

  taskForm.reset();
  editIdInput.value = "";

  saveToStorage();
  render();
});

/* ---------------- EVENT DELEGATION ---------------- */

taskList.addEventListener("click", function(e){

  const parentLi = e.target.closest("li");
  if(!parentLi) return;

  const id = parentLi.dataset.id;

  if(e.target.classList.contains("delete-btn")){
    deleteTask(id);
  }

  if(e.target.classList.contains("edit-btn")){
    startEdit(id);
  }

  if(e.target.classList.contains("toggle-btn")){
    toggleTask(id);
  }
});

/* ---------------- FILTER ---------------- */

filterButtons.addEventListener("click", function(e){
  if(e.target.tagName !== "BUTTON") return;
  currentFilter = e.target.dataset.filter;
  setActiveFilterButton();
  render();
});

/* ---------------- SEARCH & SORT ---------------- */

searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);

/* ---------------- CLEAR COMPLETED ---------------- */

clearCompletedBtn.addEventListener("click", function(){
  allTasks = allTasks.filter(t => !t.completed);
  saveToStorage();
  render();
});

/* ---------------- CORE FUNCTIONS ---------------- */

function deleteTask(id){
  allTasks = allTasks.filter(t => t.id !== id);
  saveToStorage();
  render();
}

function toggleTask(id){
  const task = allTasks.find(t => t.id === id);
  task.completed = !task.completed;
  saveToStorage();
  render();
}

function startEdit(id){
  const task = allTasks.find(t => t.id === id);

  titleInput.value = task.title;
  descInput.value = task.description;
  priorityInput.value = task.priority;
  dueDateInput.value = task.dueDate;
  editIdInput.value = task.id;
}

/* ---------------- RENDER PIPELINE ---------------- */

function render(){

  let tasks = [...allTasks];

  // filter
  if(currentFilter === "completed"){
    tasks = tasks.filter(t => t.completed);
  }

  if(currentFilter === "pending"){
    tasks = tasks.filter(t => !t.completed);
  }

  // search
  const search = searchInput.value.toLowerCase();
  if(search){
    tasks = tasks.filter(t =>
      t.title.toLowerCase().includes(search)
    );
  }

  // sort
  const sortBy = sortSelect.value;

  if(sortBy === "date"){
    tasks.sort((a,b)=>{
      return new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31");
    });
  }

  if(sortBy === "priority"){
    const order = { high:1, medium:2, low:3 };
    tasks.sort((a,b)=> order[a.priority] - order[b.priority]);
  }

  drawList(tasks);
  updateCounters();
}

function drawList(tasks){

  taskList.innerHTML = "";

  if(tasks.length === 0){
    const li = document.createElement("li");
    li.className = "empty-state";
    li.textContent = "No tasks found";
    taskList.appendChild(li);
    return;
  }

  tasks.forEach(task => {

    const li = document.createElement("li");
    li.dataset.id = task.id;

    if(task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-info">
        <h3 class="task-title">${task.title}</h3>
        <p class="task-meta">${task.description || "No description"}</p>
        <div class="badges">
          <span class="badge priority-${task.priority}">${capitalize(task.priority)} Priority</span>
          <span class="badge date">Due: ${task.dueDate || "-"}</span>
        </div>
      </div>

      <div class="actions">
        <button class="toggle-btn">
          ${task.completed ? "Undo" : "Done"}
        </button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function updateCounters(){

  const total = allTasks.length;
  const completed = allTasks.filter(t => t.completed).length;
  const pending = total - completed;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

/* ---------------- STORAGE ---------------- */

function saveToStorage(){
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function loadFromStorage(){
  const data = localStorage.getItem("tasks");
  if(data){
    allTasks = JSON.parse(data);
  }
}

function setActiveFilterButton(){
  const buttons = filterButtons.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });
}

function capitalize(text){
  return text.charAt(0).toUpperCase() + text.slice(1);
}

setActiveFilterButton();
