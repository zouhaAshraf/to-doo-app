function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if(task === "") return;

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <div>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function editTask(btn) {
    let li = btn.parentElement.parentElement;
    let newTask = prompt("Edit Task", li.firstChild.textContent.trim());

    if(newTask){
        li.firstChild.textContent = newTask + " ";
    }
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}