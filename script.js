let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks(){
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(){
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    let filteredTasks = tasks.filter(task => {
        if(currentFilter === 'active') return !task.completed;
        if(currentFilter === 'completed') return task.completed;
        return true;
    });

    filteredTasks.forEach((task,index) => {
        const li = document.createElement('li');

        if(task.completed){
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>

            <div class="task-buttons">
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask(){
    const input = document.getElementById('taskInput');

    if(input.value.trim() === '') return;

    tasks.push({
        text: input.value,
        completed:false
    });

    input.value = '';
    saveTasks();
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

function editTask(index){
    const updated = prompt('Edit Task', tasks[index].text);

    if(updated !== null){
        tasks[index].text = updated;
        saveTasks();
        renderTasks();
    }
}

function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function filterTasks(filter){
    currentFilter = filter;
    renderTasks();
}

renderTasks();
