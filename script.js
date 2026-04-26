/**
 * TaskFlow - Modern To-Do Application
 * Modular JavaScript with localStorage persistence
 */

// ============================================
// State Management
// ============================================

let tasks = [];
let currentFilter = 'all';
let editingTaskId = null;

// ============================================
// DOM Element References
// ============================================

const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const addTaskBtn = document.getElementById('addTaskBtn');
const inputError = document.getElementById('inputError');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');

// Modal elements
const editModal = document.getElementById('editModal');
const editTaskInput = document.getElementById('editTaskInput');
const editTaskDateTime = document.getElementById('editTaskDateTime');
const editError = document.getElementById('editError');
const saveEditBtn = document.getElementById('saveEdit');
const cancelEditBtn = document.getElementById('cancelEdit');
const closeModalBtn = document.getElementById('closeModal');

// Count elements
const countAll = document.getElementById('countAll');
const countPending = document.getElementById('countPending');
const countCompleted = document.getElementById('countCompleted');

// ============================================
// Utility Functions
// ============================================

/**
 * Generate a unique ID for each task
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

/**
 * Format date and time for display
 * @param {string} dateTimeStr - ISO date-time string
 * @returns {string} Formatted date and time
 */
function formatDateTime(dateTimeStr) {
    if (!dateTimeStr) return '';
    
    const date = new Date(dateTimeStr);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    const timeStr = date.toLocaleTimeString('en-US', timeOptions);
    
    if (isToday) {
        return `Today at ${timeStr}`;
    }
    
    const dateOptions = { month: 'short', day: 'numeric' };
    const dateStr = date.toLocaleDateString('en-US', dateOptions);
    
    return `${dateStr} at ${timeStr}`;
}

/**
 * Show error message with animation
 * @param {HTMLElement} element - Error message element
 * @param {string} message - Error text
 */
function showError(element, message) {
    element.textContent = message;
    element.classList.add('visible');
    
    setTimeout(() => {
        element.classList.remove('visible');
        element.textContent = '';
    }, 3000);
}

/**
 * Clear input fields
 */
function clearInputs() {
    taskInput.value = '';
    taskDateTime.value = '';
    taskInput.focus();
}

// ============================================
// localStorage Functions
// ============================================

/**
 * Save tasks to localStorage
 */
function saveToLocalStorage() {
    try {
        localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/**
 * Load tasks from localStorage
 */
function loadFromLocalStorage() {
    try {
        const stored = localStorage.getItem('taskflow_tasks');
        if (stored) {
            tasks = JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        tasks = [];
    }
}

// ============================================
// Task CRUD Operations
// ============================================

/**
 * Add a new task
 */
function addTask() {
    const name = taskInput.value.trim();
    const dateTime = taskDateTime.value;
    
    // Validation
    if (!name) {
        showError(inputError, 'Please enter a task name');
        taskInput.focus();
        return;
    }
    
    // Create task object
    const task = {
        id: generateId(),
        name: name,
        dateTime: dateTime,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to beginning of array
    tasks.unshift(task);
    
    // Save and render
    saveToLocalStorage();
    renderTasks();
    updateCounts();
    clearInputs();
}

/**
 * Delete a task by ID
 * @param {string} id - Task ID
 */
function deleteTask(id) {
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    
    if (taskElement) {
        // Add removal animation
        taskElement.classList.add('removing');
        
        // Wait for animation before removing from data
        setTimeout(() => {
            tasks = tasks.filter(task => task.id !== id);
            saveToLocalStorage();
            renderTasks();
            updateCounts();
        }, 280);
    }
}

/**
 * Toggle task completion status
 * @param {string} id - Task ID
 */
function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    
    if (task) {
        task.completed = !task.completed;
        saveToLocalStorage();
        renderTasks();
        updateCounts();
    }
}

/**
 * Open edit modal for a task
 * @param {string} id - Task ID
 */
function openEditModal(id) {
    const task = tasks.find(t => t.id === id);
    
    if (!task) return;
    
    editingTaskId = id;
    editTaskInput.value = task.name;
    editTaskDateTime.value = task.dateTime;
    editError.textContent = '';
    editError.classList.remove('visible');
    
    editModal.classList.add('visible');
    editTaskInput.focus();
}

/**
 * Close edit modal
 */
function closeEditModal() {
    editModal.classList.remove('visible');
    editingTaskId = null;
    editTaskInput.value = '';
    editTaskDateTime.value = '';
    editError.textContent = '';
}

/**
 * Save edited task
 */
function saveEdit() {
    const name = editTaskInput.value.trim();
    const dateTime = editTaskDateTime.value;
    
    // Validation
    if (!name) {
        showError(editError, 'Task name cannot be empty');
        editTaskInput.focus();
        return;
    }
    
    const task = tasks.find(t => t.id === editingTaskId);
    
    if (task) {
        task.name = name;
        task.dateTime = dateTime;
        saveToLocalStorage();
        renderTasks();
        closeEditModal();
    }
}

// ============================================
// Rendering Functions
// ============================================

/**
 * Create HTML for a single task item
 * @param {Object} task - Task object
 * @returns {HTMLElement} Task list item element
 */
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-id', task.id);
    
    li.innerHTML = `
        <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''}
            aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
        >
        <div class="task-content">
            <div class="task-name">${escapeHtml(task.name)}</div>
            ${task.dateTime ? `
                <div class="task-meta">
                    <i class="far fa-clock"></i>
                    <span>${formatDateTime(task.dateTime)}</span>
                </div>
            ` : ''}
        </div>
        <div class="task-actions">
            <button class="task-btn btn-edit" aria-label="Edit task">
                <i class="fas fa-pen"></i>
            </button>
            <button class="task-btn btn-complete" aria-label="${task.completed ? 'Mark incomplete' : 'Mark complete'}">
                <i class="fas ${task.completed ? 'fa-undo' : 'fa-check'}"></i>
            </button>
            <button class="task-btn btn-delete" aria-label="Delete task">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `;
    
    return li;
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Raw text
 * @returns {string} Escaped HTML
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Render all tasks based on current filter
 */
function renderTasks() {
    // Filter tasks
    let filteredTasks = tasks;
    
    if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    
    // Clear list
    taskList.innerHTML = '';
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        emptyState.classList.add('visible');
        
        // Customize empty state message based on filter
        const emptyText = emptyState.querySelector('p');
        if (currentFilter === 'completed') {
            emptyText.textContent = 'No completed tasks yet. Finish some tasks to see them here!';
        } else if (currentFilter === 'pending') {
            emptyText.textContent = 'No pending tasks! You\'re all caught up.';
        } else {
            emptyText.textContent = 'No tasks yet. Add one above to get started!';
        }
    } else {
        emptyState.classList.remove('visible');
        
        // Render each task
        filteredTasks.forEach(task => {
            taskList.appendChild(createTaskElement(task));
        });
    }
}

/**
 * Update task counts for filter tabs
 */
function updateCounts() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    countAll.textContent = total;
    countPending.textContent = pending;
    countCompleted.textContent = completed;
}

// ============================================
// Event Handlers
// ============================================

/**
 * Handle add task button click
 */
addTaskBtn.addEventListener('click', addTask);

/**
 * Handle Enter key in task input
 */
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

/**
 * Handle filter button clicks
 */
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update filter and render
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

/**
 * Handle task list interactions using event delegation
 */
taskList.addEventListener('click', (e) => {
    const taskItem = e.target.closest('.task-item');
    if (!taskItem) return;
    
    const taskId = taskItem.getAttribute('data-id');
    
    // Handle checkbox click
    if (e.target.classList.contains('task-checkbox')) {
        toggleComplete(taskId);
        return;
    }
    
    // Handle edit button click
    if (e.target.closest('.btn-edit')) {
        openEditModal(taskId);
        return;
    }
    
    // Handle complete button click
    if (e.target.closest('.btn-complete')) {
        toggleComplete(taskId);
        return;
    }
    
    // Handle delete button click
    if (e.target.closest('.btn-delete')) {
        deleteTask(taskId);
        return;
    }
});

/**
 * Handle checkbox change (for accessibility)
 */
taskList.addEventListener('change', (e) => {
    if (e.target.classList.contains('task-checkbox')) {
        const taskItem = e.target.closest('.task-item');
        const taskId = taskItem.getAttribute('data-id');
        toggleComplete(taskId);
    }
});

// ============================================
// Modal Event Handlers
// ============================================

saveEditBtn.addEventListener('click', saveEdit);

cancelEditBtn.addEventListener('click', closeEditModal);

closeModalBtn.addEventListener('click', closeEditModal);

editTaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEdit();
    }
});

editModal.addEventListener('click', (e) => {
    // Close modal when clicking outside content
    if (e.target === editModal) {
        closeEditModal();
    }
});

document.addEventListener('keydown', (e) => {
    // Close modal on Escape key
    if (e.key === 'Escape' && editModal.classList.contains('visible')) {
        closeEditModal();
    }
});

// ============================================
// Clipboard Paste Handler
// ============================================

document.addEventListener('paste', (e) => {
    // If modal is not open and task input is not focused, focus it
    if (!editModal.classList.contains('visible') && document.activeElement !== taskInput) {
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        if (pastedText && pastedText.trim()) {
            taskInput.focus();
        }
    }
});

// ============================================
// Initialization
// ============================================

/**
 * Initialize the application
 */
function init() {
    loadFromLocalStorage();
    renderTasks();
    updateCounts();
    
    // Focus input on load
    taskInput.focus();
    
    console.log('TaskFlow initialized successfully');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

