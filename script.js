const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const clearAllBtn = document.getElementById('clearAllBtn');

// Load tasks
document.addEventListener('DOMContentLoaded', loadTasks);

// Add task
function addTask() {
  const taskText = taskInput.value.trim();
  if(!taskText) return alert("Please enter a task!");

  const task = { text: taskText, completed: false };

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));

  createTaskElement(task);
  taskInput.value = '';
}

// Create task li
function createTaskElement(task) {
  const li = document.createElement('li');
  li.textContent = task.text;
  if(task.completed) li.classList.add('completed');

  // Toggle complete
  li.addEventListener('click', (e) => {
    if(e.target.tagName !== 'BUTTON') {
      li.classList.toggle('completed');
      updateTaskStatus(task.text, li.classList.contains('completed'));
    }
  });

  // Edit button
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.classList.add('edit-btn');
  editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const newText = prompt("Edit your task:", task.text);
    if(newText && newText.trim() !== "") {
      updateTaskText(task.text, newText.trim());
      task.text = newText.trim();
      li.firstChild.textContent = newText.trim();
    }
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.style.animation = 'fadeOut 0.5s forwards';
    setTimeout(() => removeTask(task.text, li), 500);
  });

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// Load tasks
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTaskElement(task));
}

// Update status
function updateTaskStatus(taskText, completed) {
  let tasks = JSON.parse(localStorage.getItem('tasks'));
  tasks = tasks.map(t => t.text === taskText ? {...t, completed} : t);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update text
function updateTaskText(oldText, newText) {
  let tasks = JSON.parse(localStorage.getItem('tasks'));
  tasks = tasks.map(t => t.text === oldText ? {...t, text: newText} : t);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Remove task
function removeTask(taskText, li) {
  let tasks = JSON.parse(localStorage.getItem('tasks'));
  tasks = tasks.filter(t => t.text !== taskText);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  taskList.removeChild(li);
}

// Clear all
clearAllBtn.addEventListener('click', () => {
  if(confirm("Are you sure you want to clear all tasks?")) {
    localStorage.removeItem('tasks');
    taskList.innerHTML = '';
  }
});

// Event listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') addTask();
});
