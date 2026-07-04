let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
const modeBtn = document.getElementById("modeBtn");

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counter
function updateCounter() {
    counter.textContent = tasks.length;
}

// Render tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
        <div>
            <strong style="
                text-decoration:
                ${task.completed ? "line-through" : "none"};
            ">
                ${task.text}
            </strong>
            <br>
            <small>📅 ${task.date || "No Due Date"}</small>
        </div>

        <div>
            <button onclick="toggleComplete(${index})">
                ${task.completed ? "✅" : "☑️"}
            </button>

            <button onclick="editTask(${index})">
                ✏️
            </button>

            <button onclick="deleteTask(${index})">
                🗑️
            </button>
        </div>
        `;

        taskList.appendChild(li);
    });

    updateCounter();
    saveTasks();
}

// Add task
function addTask() {

    if (taskInput.value.trim() === "") return;

    tasks.push({
        text: taskInput.value,
        date: dueDate.value,
        completed: false
    });

    taskInput.value = "";
    dueDate.value = "";

    renderTasks();
}

// Delete task
function deleteTask(index) {

    tasks.splice(index, 1);

    renderTasks();
}

// Edit task
function editTask(index) {

    let newTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index].text = newTask;

        renderTasks();
    }
}

// Complete task
function toggleComplete(index) {

    tasks[index].completed =
    !tasks[index].completed;

    renderTasks();
}

// Search task
search.addEventListener("keyup", () => {

    let filter =
    search.value.toLowerCase();

    let li =
    document.querySelectorAll("#taskList li");

    li.forEach(task => {

        let text =
        task.innerText.toLowerCase();

        task.style.display =
        text.includes(filter)
        ? "flex"
        : "none";
    });
});

// Dark / Light Mode
modeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        modeBtn.innerHTML = "☀️";
    }
    else{
        modeBtn.innerHTML = "🌙";
    }
});

// Initial render
renderTasks();