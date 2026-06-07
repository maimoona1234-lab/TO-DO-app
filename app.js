const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <div class="actions">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");
    const taskSpan = li.querySelector("span");


    deleteBtn.addEventListener("click", () => {
        li.remove();
    });


    editBtn.addEventListener("click", () => {
        if (editBtn.textContent === "Edit") {
            const currentText = taskSpan.textContent;

            taskSpan.innerHTML = `
                <input type="text" class="edit-input" value="${currentText}">
            `;

            editBtn.textContent = "Save";
        } else {
            const input = taskSpan.querySelector(".edit-input");

            if (input.value.trim() !== "") {
                taskSpan.textContent = input.value;
                editBtn.textContent = "Edit";
            }
        }
    });

    taskList.appendChild(li);
    taskInput.value = "";
}