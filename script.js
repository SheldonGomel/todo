let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', loadTasks);

function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasksToStorage(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = getTasksFromStorage();
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    // Пропускаем задачи, не подпадающие под фильтр
    if (currentFilter === 'active' && task.completed) return;
    if (currentFilter === 'completed' && !task.completed) return;

    const li = document.createElement('li');
    li.draggable = true;
    li.dataset.index = index;

    if (task.completed) {
      li.classList.add('completed');
    }

    li.innerHTML = `
      <div class="task-content">
        <span class="drag-handle">⋮⋮</span>
        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
        <span class="task-text">${escapeHtml(task.text)}</span>
      </div>
      <button class="btn-delete" onclick="deleteTask(${index})" title="Удалить">&times;</button>
    `;

    addDragEvents(li);
    taskList.appendChild(li);
  });

  updateCounter();
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

  if (text !== '') {
    const tasks = getTasksFromStorage();
    tasks.push({ text: text, completed: false });
    saveTasksToStorage(tasks);
    input.value = '';
    loadTasks();
  }
}

function toggleTask(index) {
  const tasks = getTasksFromStorage();
  tasks[index].completed = !tasks[index].completed;
  saveTasksToStorage(tasks);
  loadTasks();
}

function deleteTask(index) {
  const tasks = getTasksFromStorage();
  tasks.splice(index, 1);
  saveTasksToStorage(tasks);
  loadTasks();
}

function setFilter(filter, button) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  loadTasks();
}

function updateCounter() {
  const tasks = getTasksFromStorage();
  const activeCount = tasks.filter(t => !t.completed).length;
  document.getElementById('taskCounter').textContent = `Осталось: ${activeCount}`;
}

function resetAllTasks() {
  const tasks = getTasksFromStorage();
  tasks.forEach(task => { task.completed = false; });
  saveTasksToStorage(tasks);
  loadTasks();
}

function toggleResetButton() {
  document.getElementById('resetBtn').classList.toggle('hidden');
}

function toggleFaq() {
  document.getElementById('faqOverlay').classList.toggle('hidden');
}

function closeFaqOnOverlay(event) {
  if (event.target === event.currentTarget) {
    toggleFaq();
  }
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    addTask();
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* Логика Drag-and-Drop */
let draggedIndex = null;

function addDragEvents(li) {
  li.addEventListener('dragstart', (e) => {
    draggedIndex = Number(li.dataset.index);
    li.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });

  li.addEventListener('dragend', () => {
    li.classList.remove('dragging');
  });

  li.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  });

  li.addEventListener('drop', (e) => {
    e.preventDefault();
    const targetIndex = Number(li.dataset.index);

    if (draggedIndex !== null && draggedIndex !== targetIndex) {
      const tasks = getTasksFromStorage();
      const [movedTask] = tasks.splice(draggedIndex, 1);
      tasks.splice(targetIndex, 0, movedTask);
      saveTasksToStorage(tasks);
      loadTasks();
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  window.resizeTo(450, 1000);
});
