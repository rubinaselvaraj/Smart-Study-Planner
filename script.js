let tasks = [];

// Load tasks from localStorage
window.addEventListener("DOMContentLoaded", () => {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = storedTasks;
  displayTasks();
  updateProgress();
});

function addTask() {
  const title = document.getElementById("title").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  if (!title || !subject || !dueDate || !priority) {
    alert("Please fill all required fields!");
    return;
  }

  const task = { title, subject, dueDate, priority, completed: false };
  tasks.push(task);
  saveTasks();
  displayTasks();
  updateProgress();

  // Reset form
  document.getElementById("title").value = "";
  document.getElementById("subject").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").value = "";
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  const calendarList = document.getElementById("calendarList");
  taskList.innerHTML = "";
  calendarList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.classList.add("task-item");
    if (task.completed) div.classList.add("completed");

    div.innerHTML = `
      <div>
        <strong>${task.title}</strong> (${task.subject}) <br>
        Due: ${task.dueDate} | Priority: ${task.priority}
      </div>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(div);

    if (!task.completed) {
      const li = document.createElement("li");
      li.textContent = `${task.dueDate} - ${task.title} (${task.subject})`;
      calendarList.appendChild(li);
    }
  });
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
  updateProgress();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
  updateProgress();
}

function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").textContent = `${percent}% Completed`;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
