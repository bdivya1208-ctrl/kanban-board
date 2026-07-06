const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

let draggedTask = null;

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

const columns = document.querySelectorAll(".task-container");

columns.forEach(column => {

    column.addEventListener("dragover", e=>{
        e.preventDefault();
    });

    column.addEventListener("drop", function(){
        if(draggedTask){
            column.appendChild(draggedTask);
            saveTasks();
        }
    });

});

function addTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    createTask(text,"todo");

    taskInput.value = "";

    saveTasks();
}

function createTask(text,columnId){

    const task = document.createElement("div");

    task.classList.add("task");
    task.draggable = true;

    task.innerHTML = `
        <div class="task-text">${text}</div>
        <button class="delete-btn">Delete</button>
    `;

    task.addEventListener("dragstart", ()=>{
        draggedTask = task;
    });

    task.querySelector(".delete-btn").addEventListener("click", ()=>{
        task.remove();
        saveTasks();
    });

    document.getElementById(columnId).appendChild(task);
}

function saveTasks(){

    const data = {};

    columns.forEach(column=>{

        const tasks = [];

        column.querySelectorAll(".task-text").forEach(task=>{
            tasks.push(task.textContent);
        });

        data[column.id] = tasks;
    });

    localStorage.setItem("kanbanData",JSON.stringify(data));
}

function loadTasks(){

    const data =
    JSON.parse(localStorage.getItem("kanbanData")) || {};

    for(let columnId in data){

        data[columnId].forEach(taskText=>{
            createTask(taskText,columnId);
        });

    }
}

loadTasks();