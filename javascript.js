/* ================= LOCAL STORAGE ================= */

function getprojects() {
    try {
        return JSON.parse(localStorage.getItem("projects")) || [];
    } catch {
        return [];
    } finally {
        console.log("This is finally block");
    }
}

function saveprojects(projects) {
    localStorage.setItem("projects", JSON.stringify(projects));
}

/* ================= GLOBAL STATE ================= */

let activeprojectindex = null;

/* ================= DATE & TIME ================= */

const d = new Date();
document.getElementById("date").innerText =
    `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;

document.getElementById("time").innerText =
    `${d.getHours()}:${d.getMinutes()}`;

/* ================= GLOBAL CLICK HANDLER ================= */

document.addEventListener("click", () => {
    closeAllMenus();
    document.querySelectorAll(".project-list").forEach(item =>
        item.classList.remove("active")
    );
});

document
    .querySelector(".project-list-wrapper")
    ?.addEventListener("scroll", closeAllMenus);

/* ================= INPUT CREATION ================= */

function createtag(placeholderText) {
    if (document.getElementById("newproject")) return;

    const inputbox = document.createElement("input");
    inputbox.type = "text";
    inputbox.id = "newproject";
    inputbox.placeholder = placeholderText;

    // ✅ Removed inline CSS
    inputbox.classList.add("dynamic-input");

    document.getElementById("addition-task").appendChild(inputbox);
    inputbox.focus();

    setTimeout(() => {
        document.addEventListener("click", outsideClick);
    }, 0);

    function outsideClick(e) {
        if (!inputbox.contains(e.target)) {
            inputbox.remove();
            document.removeEventListener("click", outsideClick);
        }
    }

    return inputbox;
}

/* ================= PROJECT CRUD ================= */

function createProject() {
    const inputbox = createtag("Enter New Project name..");

    inputbox.addEventListener("keydown", e => {
        if (e.key === "Enter" && inputbox.value.trim() !== "") {
            const name = inputbox.value.trim();

            if (isprojectExist(name)) {
                alert("Project already exists!");
                inputbox.remove();
                return;
            }

            addProject(name);
            inputbox.remove();
            renderProjects();
        }
    });
}

function addProject(name) {
    const projects = getprojects();

    projects.push({
        name: name.trim(),
        completed: false,
        notes: "",
        tasks: []
    });

    saveprojects(projects);
    openProjectDetails(projects.length - 1);
}

function deleteName(index) {
    const projects = getprojects();
    projects.splice(index, 1);
    saveprojects(projects);

    if (activeprojectindex === index) {
        clearproject();
    } else if (activeprojectindex > index) {
        activeprojectindex--;
    }

    renderProjects();
}

function editName(index) {
    const li = document.querySelectorAll(".project-list")[index];
    const span = li.querySelector(".project-name");
    const oldText = span.textContent;

    const input = document.createElement("input");
    input.type = "text";
    input.value = oldText;
    input.className = "project-edit-input";

    span.replaceWith(input);
    input.focus();

    function saveEdit() {
        const newText = input.value.trim();

        if (!newText) {
            input.replaceWith(span);
            return;
        }

        const projects = getprojects();

        if (
            newText.toLowerCase() !== oldText.toLowerCase() &&
            isprojectExist(newText)
        ) {
            alert("Project name already exists...");
            input.focus();
            return;
        }

        projects[index].name = newText;
        saveprojects(projects);
        renderProjects();
    }

    input.addEventListener("keydown", e => {
        if (e.key === "Enter") saveEdit();
    });

    input.addEventListener("blur", saveEdit);
}

function markComplete(index) {
    const projects = getprojects();
    projects[index].completed = !projects[index].completed;
    saveprojects(projects);
    renderProjects();
}

function clearproject() {
    activeprojectindex = null;

    document.getElementById("project-title").innerText =
        "Select a project";

    document.getElementById("project-notes").value = "";
    document.getElementById("project-notes").disabled = true;

    document
        .getElementById("project-details")
        .classList.add("empty");
}

function isprojectExist(name) {
    name = name.toLowerCase().trim();

    return getprojects().some(project =>
        project.name.toLowerCase() === name
    );
}

/* ================= RENDER PROJECTS ================= */

function renderProjects(data = getprojects()) {
    const list = document.getElementById("project-list");
    list.innerHTML = "";

    data.forEach((project, index) => {
        const li = document.createElement("li");
        li.classList.add("project-list");

        const row = document.createElement("div");
        row.classList.add("project-row");

        const name = document.createElement("span");
        name.classList.add("project-name");
        name.textContent = project.name;

        if (project.completed)
            name.style.textDecoration = "line-through";

        const btn = document.createElement("button");
        btn.classList.add("menu-btn");
        btn.textContent = "⋮";

        const menu = document.createElement("div");
        menu.classList.add("task-menu");

        btn.addEventListener("click", e => {
            e.stopPropagation();
            closeAllMenus();
            menu.classList.toggle("show");
        });

        ["edit", "del", "complete"].forEach(action => {
            const item = document.createElement("span");
            item.textContent = action;

            item.onclick = e => {
                e.stopPropagation();
                menu.classList.remove("show");

                if (action === "edit") editName(index);
                if (action === "del") deleteName(index);
                if (action === "complete") markComplete(index);
            };

            menu.appendChild(item);
        });

        row.addEventListener("click", e => {
            e.stopPropagation();

            document
                .querySelectorAll(".project-list")
                .forEach(item =>
                    item.classList.remove("active")
                );

            li.classList.add("active");
            closeAllMenus();
            openProjectDetails(index);
        });

        row.append(name, btn);
        li.append(row, menu);
        list.appendChild(li);
    });
}

/* ================= MENU CONTROL ================= */

function closeAllMenus() {
    document
        .querySelectorAll(".task-menu")
        .forEach(menu =>
            menu.classList.remove("show")
        );
}

/* ================= SEARCH ================= */

function searchProject() {
    const inputbox = createtag("Enter Project to search..");

    inputbox.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            const name = inputbox.value.toLowerCase().trim();
            inputbox.remove();

            if (!name) {
                renderProjects();
                return;
            }

            const filtered = getprojects().filter(project =>
                project.name.toLowerCase().includes(name)
            );

            if (!filtered.length) {
                alert("Project Not Exists!");
                return;
            }

            renderProjects(filtered);
        }
    });
}

/* ================= PROJECT DETAILS ================= */

function openProjectDetails(index) {
    const projects = getprojects();
    activeprojectindex = index;

    const project = projects[index];

    const title = document.getElementById("project-title");
    const notes = document.getElementById("project-notes");
    const details = document.getElementById("project-details");

    details.classList.remove("empty");

    title.innerText = project.name;
    notes.disabled = false;
    notes.value = project.notes || "";

    renderTasks();
}

document
    .getElementById("project-notes")
    .addEventListener("input", e => {
        if (activeprojectindex === null) return;

        const projects = getprojects();
        projects[activeprojectindex].notes = e.target.value;
        saveprojects(projects);
    });

/* ================= TASK SYSTEM ================= */

function addTask() {
    if (activeprojectindex === null) {
        alert("Select a project first");
        return;
    }

    const input = document.getElementById("new-task");
    const text = input.value.trim();
    if (!text) return;

    const projects = getprojects();
    projects[activeprojectindex].tasks.push({
        text,
        done: false
    });

    saveprojects(projects);
    input.value = "";
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("task-list");
    list.innerHTML = "";

    if (activeprojectindex === null) return;

    const projects = getprojects();
    const tasks = projects[activeprojectindex].tasks;

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // LEFT SIDE (checkbox + text)
        const leftDiv = document.createElement("div");
        leftDiv.classList.add("task-left");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.done) span.classList.add("done");

        checkbox.addEventListener("change", () => {
            task.done = !task.done;
            saveprojects(projects);
            renderTasks();
        });

        leftDiv.append(checkbox, span);

        // RIGHT SIDE (delete button)
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveprojects(projects);
            renderTasks();
        });

        li.append(leftDiv, deleteBtn);
        list.appendChild(li);
    });
}



/* ================= INITIAL LOAD ================= */

renderProjects();
