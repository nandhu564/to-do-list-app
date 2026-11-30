function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    if (taskFilter.value === "active" && task.done) {
      return;
    }

    if (taskFilter.value === "completed" && !task.done) {
      return;
    }

    const taskItem = document.createElement("li");
    const taskName = document.createElement("span");
    const doneButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    taskName.textContent = task.text;

    if (task.done) {
      taskName.style.textDecoration = "line-through";
    }

    doneButton.textContent = "Done";
    deleteButton.textContent = "Delete";

    doneButton.addEventListener("click", function () {
      tasks[index].done = !tasks[index].done;
      saveAndShowTasks();
    });

    deleteButton.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveAndShowTasks();
    });

    taskItem.append(taskName, " ", doneButton, " ", deleteButton);
    taskList.appendChild(taskItem);
  });
}

taskFilter.addEventListener("change", showTasks);