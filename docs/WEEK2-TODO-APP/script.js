
var input1 = document.getElementById("input1");
var btn1 = document.getElementById("btn1");
var btn2 = document.getElementById("btn2");
var btn3 = document.getElementById("btn3");
var btn4 = document.getElementById("btn4");
var list = document.getElementById("list");

var currentFilter = "all";

// Load saved tasks
var tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    list.innerHTML = "";

    tasks.forEach(function(task, index) {

        var li = document.createElement("li");

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        var taskText = document.createElement("span");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        // Complete task
        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Delete button
        var deletebtn = document.createElement("button");
        deletebtn.textContent = "Delete";

        deletebtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(deletebtn);

        // Apply filters
        if (currentFilter === "all" ||
            (currentFilter === "pending" && !task.completed) ||
            (currentFilter === "completed" && task.completed)) {

            list.appendChild(li);
        }
    });
}

// Add task
btn1.addEventListener("click", function() {

    var task = input1.value.trim();

    if (task === "") {
        alert("Enter A Task");
    }
    else {
        tasks.push({
            name: task,
            completed: false
        });

        saveTasks();
        displayTasks();

        input1.value = "";
    }
});

// All filter
btn2.addEventListener("click", function() {
    currentFilter = "all";
    displayTasks();
});

// Pending filter
btn3.addEventListener("click", function() {
    currentFilter = "pending";
    displayTasks();
});

// Completed filter
btn4.addEventListener("click", function() {
    currentFilter = "completed";
    displayTasks();
});

// Display saved tasks when page opens
displayTasks();
