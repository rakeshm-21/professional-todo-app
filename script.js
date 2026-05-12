const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const priorityInput = document.getElementById('priorityInput');
const dateInput = document.getElementById('dateInput');
const themeToggle = document.getElementById('themeToggle');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

let currentFilter = 'all';

renderTasks();

addTaskBtn.addEventListener('click', () => {

    const text = taskInput.value.trim();

    const priority = priorityInput.value;

    const dueDate = dateInput.value;

    if (text === '') {

        alert('Please enter a task');

        return;
    }

    const task = {

        id: Date.now(),

        text: text,

        priority: priority,

        dueDate: dueDate,

        completed: false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = '';

    dateInput.value = '';
});

function renderTasks() {

    taskList.innerHTML = '';

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === 'completed') {
            return task.completed;
        }

        if (currentFilter === 'pending') {
            return !task.completed;
        }

        return true;
    });

    const searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    filteredTasks.forEach(task => {

        const li = document.createElement('li');

        li.classList.add('task');

        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
        
            <div class="task-left">

                <span class="task-text">${task.text}</span>

                <small>
                    ${task.dueDate || 'No due date'}
                </small>

                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>

            </div>

            <div class="task-actions">

                <button class="complete-btn">
                    ✔
                </button>

                <button class="edit-btn">
                    ✏
                </button>

                <button class="delete-btn">
                    🗑
                </button>

            </div>
        `;

        const completeBtn = li.querySelector('.complete-btn');

        const editBtn = li.querySelector('.edit-btn');

        const deleteBtn = li.querySelector('.delete-btn');

        completeBtn.addEventListener('click', () => {

            task.completed = !task.completed;

            saveTasks();

            renderTasks();
        });

        editBtn.addEventListener('click', () => {

            const updatedText = prompt('Edit task', task.text);

            if (updatedText !== null) {

                task.text = updatedText;

                saveTasks();

                renderTasks();
            }
        });

        deleteBtn.addEventListener('click', () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            renderTasks();
        });

        taskList.appendChild(li);
    });
}

function saveTasks() {

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

searchInput.addEventListener('input', renderTasks);

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {

        themeToggle.innerHTML = '☀';

    } else {

        themeToggle.innerHTML = '🌙';
    }
});