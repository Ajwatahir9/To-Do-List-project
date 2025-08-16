
const input = document.getElementById('taskinput');
const add = document.getElementById('addbtn');
const ulist = document.getElementById('tasklist');
const clear = document.getElementById('clear');


let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to create a task element
function createTask(taskText) {
    const list = document.createElement('li');


    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    list.appendChild(checkbox);


    const textNode = document.createTextNode(taskText);
    list.appendChild(textNode);


    checkbox.addEventListener('change', function() {
        if (this.checked) {
            list.remove();

            // Remove from array and save to localStorage
            const index = tasks.indexOf(taskText);
            if (index > -1) {
                tasks.splice(index, 1);
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }
        }
    });

    ulist.appendChild(list);
}

// Load tasks from LocalStorage on page load
for (let i = 0; i < tasks.length; i++) {
    createTask(tasks[i]);
}

// Add new task
add.addEventListener('click', function() {
    const taskText = input.value.trim();
    if (taskText === "") return; // Prevent empty tasks

    tasks.push(taskText);                               
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
    createTask(taskText);                               
    input.value = "";                                 
});

clear.addEventListener('click', function() {
    ulist.innerHTML = "";
    tasks = [];
    localStorage.setItem('tasks', JSON.stringify(tasks));
});
