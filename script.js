
let tasks = [];


const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");


function handleSubmission(event) {
    event.preventDefault();

    const taskName = document.getElementById('taskName').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDeadline = document.getElementById('taskDeadline').value;

    if (!taskName || !taskDeadline) {
        alert('Task name and deadline are required!');
        return;
    }

    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
    render();
}


function render() {
    taskTable.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td><button onclick="markTaskComplete(this)">Complete</button></td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
    `).join('');
}


function init() {
    taskTable.innerHTML = '';
    tasks = [];
    render();
}

taskForm.addEventListener('submit', handleSubmission);

// 7. Call init
init();
