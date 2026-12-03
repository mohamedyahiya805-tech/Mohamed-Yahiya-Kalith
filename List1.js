let Tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "All";
let currentPage = 1;
let tasksPerPage = 6;

const T_input = document.getElementById("taskInput");
const T_catagory = document.getElementById("category");
const T_date = document.getElementById("taskDate");

const T_btn = document.getElementById("addBtn");
const T_list = document.getElementById("taskList");
const T_search = document.getElementById("searchInput");
const T_filter = document.getElementById("filterSelect");
const T_pagination = document.getElementById("pagination");

function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(Tasks));

}

function addTask() {
   let task_name = T_input.value.trim();
    if (task_name === "") {
        alert("please enter task name");
        return;
    }
    if (taskDate.value === "") {
        alert("please choose the date");
        return;

    }

    let n_task = {
        id: Date.now(),
        name: task_name,
        category: T_catagory.value,
        date: T_date.value,
        completed: false
    };

    Tasks.push(n_task);
    saveTask();
    currentPage = 1;
    displayTasks();
    // T_input.value = "";
    // T_date.value = "";

}
function getFilteredTasks() {
     let T_value = T_search.value.toLowerCase().trim();

    return Tasks.filter(function (task) {
        let T_match = task.name.toLowerCase().includes(T_value);

        let F_match = currentFilter === "All" || (currentFilter === "completed" && task.completed) || (currentFilter === "pending" && !task.completed);
        return T_match && F_match;
    });
}

function displayTasks() {
    T_list.innerHTML = "";
    let F_task = getFilteredTasks();
    document.getElementById("totalCount").textContent = Tasks.length;
    document.getElementById("pendingCount").textContent = Tasks.filter(task => !task.completed).length;
    document.getElementById("completedCount").textContent = Tasks.filter(task => task.completed).length;


      let totalPages = Math.ceil(F_task.length / tasksPerPage);

    if (totalPages === 0) {
        currentPage = 1;
    } else if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    let start = (currentPage - 1) * tasksPerPage;
    let end = start + tasksPerPage;
    let p_task = F_task.slice(start, end);

    if (p_task.length === 0) {
        let msg = document.createElement("p");
        msg.className = "text-center text-muted mt-4";
        msg.textContent = "Not found the Tasks";
        T_list.appendChild(msg);
    }

    p_task.forEach(function (task) {
        let c = document.createElement("div");
        c.className = "col-md-6 col-lg-4";
        let card = document.createElement("div");
        card.className = "card shadow-sm h-100";
        let c_body = document.createElement("div");
        c_body.className = "card-body";

        let title = document.createElement("h5");
        title.className = "task-title";
        title.textContent = task.name;
        if (task.completed) {
            title.classList.add("task-completed");
        }

        let c_Text = document.createElement("p");
        c_Text.className = "text-muted mb-2";
        c_Text.textContent = "Category : " + task.category;

        let D_text = document.createElement("p");
        D_text.textContent = "Date : " + task.date;

        let c_d = document.createElement("div");
        c_d.className = "form-check mb-3";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            saveTask();

            displayTasks();
        });


        let c_label = document.createElement("label");
        c_label.className = "form-check-label";
        c_label.textContent = "completed";
        c_d.append(checkbox, c_label);

        let E_button = document.createElement("button");
        E_button.className = "btn btn-dark btn-sm me-2";
        E_button.textContent = "Edit";
        E_button.addEventListener("click", function () {
            let Update = prompt("Edit the task name :", task.name);
            if (Update !== null && Update.trim() !== "") {
                task.name = Update.trim();
                saveTask();
                displayTasks();
            }
        });

        let D_button = document.createElement("button");
        D_button.className = "btn btn-danger btn-sm";
        D_button.addEventListener("click", function () {
            if (confirm("if you want delete?")) {
                Tasks = Tasks.filter(function (item) {
                    return item.id !== task.id;
                });
                saveTask();
                displayTasks();
            }

        });

        c_body.append(

            title, c_Text, D_text, c_d, E_button, D_button);

        card.appendChild(c_body);
        c.appendChild(card);
        T_list.appendChild(c);

    });


    displayPagination(totalPages);

}

function displayPagination(totalPages) {
    pagination.innerHTML = "";
    function createPageButton(label, page, disabled, active) {
        let li = document.createElement("li");
        li.className = "page-item";
        if (disabled) li.classList.add("disabled");
        if (active) li.classList.add("active");
        let button1 = document.createElement("button");
        button1.className = "page-link";
        button1.textContent = label;
        button1.disabled = disabled;
        button1.addEventListener("click", function () {
            currentPage = page;
            displayTasks();
        });
        li.appendChild(button1);
        pagination.appendChild(li);
    }
    createPageButton("previous", currentPage - 1, currentPage === 1, false);
    for (let i = 1; i <= totalPages; i++) {
        createPageButton(i, i, false, currentPage === i);
    }
    createPageButton("Next", currentPage + 1,
        currentPage === totalPages || totalPages === 0, false
    );
}

addBtn.addEventListener("click", addTask);
T_input.addEventListener("keydown", function (a_tasks) {
    if (a_tasks.key === "Enter") {
        addTask();
    }
});

T_input.addEventListener("input", function () {
    currentPage = 1;
    displayTasks();
});

filterSelect.addEventListener("change", function () {
    currentFilter = filterSelect.value;
    currentPage = 1;
    displayTasks();
});

displayTasks();






