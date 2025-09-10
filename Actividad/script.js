//estructura base HTML, CSS y JS para gestor de tareas
const form = document.getElementById('task-form');
const feedback = document.getElementById('feedback');

const todoContainer = document.getElementById('todo-tasks');
const inProgressContainer = document.getElementById('inprogress-tasks');
const doneContainer = document.getElementById('done-tasks');

//guardar y recuperar tareas usando localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

//mostrar mensajes de éxito al agregar o eliminar tareas
function showFeedback(message) {
  feedback.textContent = message;
  feedback.style.display = 'block';
  setTimeout(() => {
    feedback.style.display = 'none';
  }, 2000);
}

//mostrar tareas en secciones por estado (por hacer, en proceso, completadas)
function renderTasks() {
  todoContainer.innerHTML = '';
  inProgressContainer.innerHTML = '';
  doneContainer.innerHTML = '';

  tasks.forEach((task, index) => {
    const div = document.createElement('div');
    div.className = 'task';

    div.innerHTML = `
      <div class="task-header">
        <span>${task.text}</span>
        <span>${task.status}</span>
      </div>
      <p class="comment">${task.comment || ''}</p>
      <div class="task-actions">
        <button onclick="editTask(${index})">Editar</button>
        <button onclick="confirmDelete(${index})">Eliminar</button>
      </div>
    `;

    if (task.status === 'por hacer') {
      todoContainer.appendChild(div);
    } else if (task.status === 'en proceso') {
      inProgressContainer.appendChild(div);
    } else if (task.status === 'completadas') {
      doneContainer.appendChild(div);
    }
  });
}

//editar tareas y confirmar antes de eliminar
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = document.getElementById('task-input').value.trim();
  const status = document.getElementById('status-select').value;
  const comment = document.getElementById('comment-input').value.trim();

  if (text) {
    tasks.push({ text, status, comment });
    saveTasks();
    renderTasks();
    form.reset();
    showFeedback('Tarea agregada correctamente');
  }
});

function confirmDelete(index) {
  const confirmed = confirm('¿Estás seguro de que deseas eliminar esta tarea?');
  if (confirmed) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    showFeedback('Tarea eliminada correctamente');
  }
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById('task-input').value = task.text;
  document.getElementById('status-select').value = task.status;
  document.getElementById('comment-input').value = task.comment;

  tasks.splice(index, 1); // Eliminar temporalmente para reinsertar
  saveTasks();
  renderTasks();
}

// Inicializar vista
renderTasks();
