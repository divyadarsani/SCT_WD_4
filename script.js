// store all tasks in an array
var tasks = [];
var currentFilter = "all";

function addTask() {
    var input = document.getElementById("taskInput");
    var dateInput = document.getElementById("taskDateTime");

    var taskText = input.value.trim();

    if (taskText == "") {
        alert("Please enter a task!");
        return;
    }

    // create task object
    var task = {
        id: Date.now(),
        text: taskText,
        done: false,
        datetime: dateInput.value
    };

    tasks.push(task);

    // clear inputs
    input.value = "";
    dateInput.value = "";

    renderTasks();
}

function renderTasks() {
    var list = document.getElementById("taskList");
    list.innerHTML = "";

    // filter tasks based on current filter
    var filtered = [];

    for (var i = 0; i < tasks.length; i++) {
        if (currentFilter == "all") {
            filtered.push(tasks[i]);
        } else if (currentFilter == "pending" && tasks[i].done == false) {
            filtered.push(tasks[i]);
        } else if (currentFilter == "completed" && tasks[i].done == true) {
            filtered.push(tasks[i]);
        }
    }

    // show empty message if no tasks
    if (filtered.length == 0) {
        document.getElementById("emptyMsg").style.display = "block";
    } else {
        document.getElementById("emptyMsg").style.display = "none";
    }

    for (var j = 0; j < filtered.length; j++) {
        var task = filtered[j];

        var li = document.createElement("li");
        li.className = "task-item" + (task.done ? " done" : "");
        li.setAttribute("data-id", task.id);

        // format date if it exists
        var dateHTML = "";
        if (task.datetime != "") {
            var d = new Date(task.datetime);
            dateHTML = '<p class="task-datetime">📅 ' + d.toLocaleString() + '</p>';
        }

        li.innerHTML =
            '<div class="task-top">' +
                '<span class="task-name' + (task.done ? " strikethrough" : "") + '">' + task.text + '</span>' +
                '<div class="task-actions">' +
                    '<button class="btn-complete" onclick="toggleDone(' + task.id + ')">' + (task.done ? "Undo" : "Done") + '</button>' +
                    '<button class="btn-edit" onclick="editTask(' + task.id + ')">Edit</button>' +
                    '<button class="btn-delete" onclick="deleteTask(' + task.id + ')">Delete</button>' +
                '</div>' +
            '</div>' +
            dateHTML;

        list.appendChild(li);
    }
}

function toggleDone(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            tasks[i].done = !tasks[i].done;
            break;
        }
    }
    renderTasks();
}

function deleteTask(id) {
    var newTasks = [];
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id != id) {
            newTasks.push(tasks[i]);
        }
    }
    tasks = newTasks;
    renderTasks();
}

function editTask(id) {
    // find the task item in the DOM
    var li = document.querySelector('[data-id="' + id + '"]');
    var nameSpan = li.querySelector(".task-name");
    var currentText = nameSpan.textContent;

    // replace span with an input
    var editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = currentText;

    nameSpan.replaceWith(editInput);
    editInput.focus();

    // change edit button to save
    var editBtn = li.querySelector(".btn-edit");
    editBtn.textContent = "Save";
    editBtn.onclick = function() {
        saveTask(id, editInput.value);
    };
}

function saveTask(id, newText) {
    if (newText.trim() == "") {
        alert("Task cannot be empty!");
        return;
    }

    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            tasks[i].text = newText.trim();
            break;
        }
    }
    renderTasks();
}

function filterTasks(type) {
    currentFilter = type;

    // update active button
    document.getElementById("btn-all").classList.remove("active");
    document.getElementById("btn-pending").classList.remove("active");
    document.getElementById("btn-completed").classList.remove("active");
    document.getElementById("btn-" + type).classList.add("active");

    renderTasks();
}

// allow pressing enter to add task
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key == "Enter") {
        addTask();
    }
});