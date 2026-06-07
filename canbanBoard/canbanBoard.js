const input = document.querySelector("#panel-input");
const createBtn = document.querySelector("#create-btn");
const doneTasksList = document.querySelector("#doneTasks");
const todoTasksList = document.querySelector("#todoTasks");
const deniedTasksList = document.querySelector("#deniedTasks");
const inProgressTasksList = document.querySelector("#inProgressTasks");
const counterDone = document.querySelector("#doneTasks-counter");
const counterTodo = document.querySelector("#todoTasks-counter");
const counterDenied = document.querySelector("#deniedTasks-counter");
const counterInProgress = document.querySelector("#inProgressTasks-counter");
const tasksLists = document.querySelector(".tasks");
const lists = {
        done: doneTasksList,
        todo: todoTasksList,
        denied: deniedTasksList,
        inProgress: inProgressTasksList
    };

let tasks = [];
let draggedId = null;

const saved = localStorage.getItem("tasks");

if (saved) {
    tasks = JSON.parse(saved);
}

renderTasks(tasks);

createBtn.addEventListener("click", () => {
    const value = input.value;
    if (!value) return;

    const task = {
        id: Date.now(),
        text: value,
        status: "todo",
        time: Date.now(),
        importance: 0
    };

    tasks.push(task);
    updateTask();
    input.value = "";
});

function createTask(task) {
    const li = document.createElement("li");
    const taskInfo = document.createElement("div");
    const taskText = document.createElement("h4");
    const taskImportance = document.createElement("h4");
    const taskDate = document.createElement("h4");
    const importancePanel = document.createElement("div");
    const importancePanelBtns = document.createElement("div");
    const importanceUpBtn = document.createElement("button");
    const importanceDownBtn = document.createElement("button");
    const switchStatusBtns = document.createElement("div");
    const switchStatusDone = document.createElement("button");
    const switchStatusTodo = document.createElement("button");
    const switchStatusDenied = document.createElement("button");
    const switchStatusInProgress = document.createElement("button");
    const deleteBtn = document.createElement("button");

    taskText.textContent = task.text;
    taskDate.textContent = "Date: " + new Date(task.time).toLocaleDateString();
    taskImportance.textContent = task.importance === 0 ? "Не важно" : "⭐".repeat(task.importance);
    importanceDownBtn.textContent = "↓";
    importanceUpBtn.textContent = "↑";
    switchStatusDone.textContent = "Done";
    switchStatusTodo.textContent = "Todo";
    switchStatusInProgress.textContent = "In Progress";
    switchStatusDenied.textContent = "Denied";
    deleteBtn.textContent = "❌";
    
    importanceDownBtn.dataset.action = "importanceDown";
    importanceUpBtn.dataset.action = "importanceUp";
    deleteBtn.dataset.action = "delete";
    switchStatusDone.dataset.status = "done";
    switchStatusTodo.dataset.status = "todo";
    switchStatusInProgress.dataset.status = "inProgress";
    switchStatusDenied.dataset.status = "denied";

    li.dataset.id = task.id; 
    li.draggable = true;

    li.addEventListener("dragstart", () => {
        draggedId = Number(li.dataset.id);
    });

    taskImportance.classList.add("importance-text");
    taskDate.classList.add("taskDate");
    taskInfo.classList.add("taskInfo");
    importancePanelBtns.classList.add("importance-btns__panel")
    importancePanel.classList.add("importance__panel");
    importanceDownBtn.classList.add("importanceDown-btn");
    importanceUpBtn.classList.add("importanceUp-btn");
    switchStatusBtns.classList.add("switchStatus__panel");
    deleteBtn.classList.add("delete-btn")

    taskInfo.appendChild(taskText);
    taskInfo.appendChild(taskDate);
    importancePanel.appendChild(taskImportance);
    importancePanel.appendChild(importancePanelBtns);
    importancePanelBtns.appendChild(importanceUpBtn);
    importancePanelBtns.appendChild(importanceDownBtn);
    switchStatusBtns.appendChild(switchStatusDone);
    switchStatusBtns.appendChild(switchStatusTodo);
    switchStatusBtns.appendChild(switchStatusDenied);
    switchStatusBtns.appendChild(switchStatusInProgress);

    li.appendChild(taskInfo);
    li.appendChild(importancePanel);
    li.appendChild(switchStatusBtns);
    li.appendChild(deleteBtn);

    lists[task.status].appendChild(li);
};

tasksLists.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);
    const task = tasks.find(t => t.id === id);
    
    const status = e.target.dataset.status;
    const action = e.target.dataset.action;
    console.log(action);

    if (status) {
        task.status = status;
        refresh();
        return;
    }

    if (action === "importanceUp") {
        if (task.importance < 5) {
            task.importance++;
            refresh();
        };
        return;
    }

    if (action === "importanceDown") {
        if (task.importance > 0) {
            task.importance--;
            refresh();
        };
        return;
    }

    if (action === "delete") {
        tasks = tasks.filter(t => t.id !== id);
        refresh();
        return;
    }
});

function renderTasks(tasks) {
    doneTasksList.innerHTML = "";
    todoTasksList.innerHTML = "";
    deniedTasksList.innerHTML = "";
    inProgressTasksList.innerHTML = "";
    for (let task of tasks) {
        createTask(task);
    };
    updateCounter();
};

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

function updateCounter() {
    counterDone.textContent = "• " + doneTasksList.children.length;
    counterTodo.textContent = "• " + todoTasksList.children.length;
    counterDenied.textContent = "• " + deniedTasksList.children.length;
    counterInProgress.textContent = "• " + inProgressTasksList.children.length;
};

function updateTask() {
    saveTasks();
    renderTasks(tasks);
};

function refresh() {
    updateTask();
    updateCounter();
};

Object.values(lists).forEach(column => {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", () => {
        const task = tasks.find(t => t.id === draggedId);

        if (!task) return;
        
        task.status = column.dataset.status;

        updateTask();
    });
});