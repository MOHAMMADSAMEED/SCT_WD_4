// Wait until page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addBtn");
  addBtn.addEventListener("click", addTask);
});

function addTask() {
  const taskText = document.getElementById("taskText").value;
  const taskDate = document.getElementById("taskDate").value;

  if (taskText.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText} <small>(${taskDate || "No date"})</small></span>
    <div class="task-actions">
      <button class="complete" onclick="completeTask(this)">✔</button>
      <button class="edit" onclick="editTask(this)">✏</button>
      <button class="delete" onclick="deleteTask(this)">🗑</button>
    </div>
  `;

  document.getElementById("taskList").appendChild(li);

  // Clear inputs
  document.getElementById("taskText").value = "";
  document.getElementById("taskDate").value = "";
}

function completeTask(btn) {
  btn.closest("li").classList.toggle("completed");
}

function deleteTask(btn) {
  btn.closest("li").remove();
}

function editTask(btn) {
  const li = btn.closest("li");
  const text = li.querySelector("span").innerText.split("(")[0].trim();
  const date = li.querySelector("small").innerText.replace(/[()]/g, "");

  document.getElementById("taskText").value = text;
  document.getElementById("taskDate").value = date === "No date" ? "" : date;

  li.remove();
}
