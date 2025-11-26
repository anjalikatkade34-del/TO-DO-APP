let taskList = document.getElementById("taskList");

// Load tasks from localStorage when page loads
window.onload = () => {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTaskElement(task.text, task.completed));
};

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();
    if (taskText === "") return;

    createTaskElement(taskText, false);

    saveTasks(); // Save to localStorage

    input.value = "";
}

function createTaskElement(text, completed) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = text;
    if (completed) span.classList.add("completed");

    span.onclick = () => {
        span.classList.toggle("completed");
        saveTasks();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => {
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        let text = li.querySelector("span").innerText;
        let completed = li.querySelector("span").classList.contains("completed");
        tasks.push({ text, completed });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
