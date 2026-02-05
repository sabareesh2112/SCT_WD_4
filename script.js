let taskList = document.getElementById("taskList");

window.onload = loadTasks;

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let dateTime = document.getElementById("dateTimeInput");

  if (taskInput.value === "") {
    alert("Please enter task!");
    return;
  }

  let task = {
    text: taskInput.value,
    time: dateTime.value,
    completed: false,
  };

  saveTask(task);
  displayTask(task);

  taskInput.value = "";
  dateTime.value = "";
}

function displayTask(task) {
  let li = document.createElement("li");

  let info = document.createElement("div");
  info.className = "task-info";
  info.innerHTML = `<b>${task.text}</b><br><small>${task.time}</small>`;

  if (task.completed) li.classList.add("completed");

  info.onclick = () => {
    li.classList.toggle("completed");
    task.completed = !task.completed;
    updateStorage();
  };

  let actions = document.createElement("div");
  actions.className = "actions";

  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = () => {
    let newTask = prompt("Edit Task", task.text);
    if (newTask) {
      task.text = newTask;
      updateStorage();
      location.reload();
    }
  };

  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = () => {
    li.remove();
    removeTask(task);
  };

  actions.append(editBtn, delBtn);
  li.append(info, actions);
  taskList.appendChild(li);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(displayTask);
}

function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks = tasks.filter((t) => t.text !== task.text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
  let tasks = [];
  document.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.querySelector("b").innerText,
      time: li.querySelector("small").innerText,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
