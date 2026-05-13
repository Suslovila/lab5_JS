<template>
  <div class="todo-container">
    <h3 class="title">ToDo List</h3>

    <div class="input-group">
      <input
          type="text"
          v-model="newTask"
          placeholder="New Task"
          @keyup.enter="addTask"
      />
      <button @click="addTask" class="add-btn">Add</button>
    </div>

    <div class="task-list">
      <div v-for="task in tasks" :key="task.id" class="task-item">
        <div class="task-left">
          <input
              type="checkbox"
              :checked="task.completed"
              @change="toggleComplete(task)"
          />
          <span :class="{ 'completed': task.completed }">{{ task.text }}</span>
        </div>
        <button @click="openDeletePopup(task.id)" class="delete-btn">🗑️</button>
      </div>
    </div>

    <!-- Компонент Popup для подтверждения удаления -->
    <Popup v-model:visible="showDeletePopup">
      <div class="popup-content">
        <!-- Иконка предупреждения -->
        <div class="warning-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#f0ad4e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        </div>

        <h2 class="popup-title">Delete?</h2>
        <p class="popup-text">Please ensure and then confirm!</p>

        <div class="popup-actions">
          <button class="btn-cancel" @click="closeDeletePopup">No, cancel!</button>
          <button class="btn-delete" @click="confirmDelete">Yes, delete it!</button>
        </div>
      </div>
    </Popup>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import Popup from './components/Popup.vue';

// --- State ---
const newTask = ref('');
const tasks = ref([]);
const showDeletePopup = ref(false); // Управляет видимостью попапа
const taskIdToDelete = ref(null); // Хранит ID задачи для удаления

// --- Инициализация данных (LocalStorage) ---
const savedTasks = localStorage.getItem('tasks');
if (savedTasks) {
  try {
    tasks.value = JSON.parse(savedTasks);
  } catch (_) {
    tasks.value = [
      { id: 1, text: 'First item', completed: true },
      { id: 2, text: 'Second item', completed: false },
      { id: 3, text: 'Third item', completed: false }
    ];
  }
} else {
  tasks.value = [
    { id: 1, text: 'First item', completed: true },
    { id: 2, text: 'Second item', completed: false },
    { id: 3, text: 'Third item', completed: false }
  ];
}

// Сохранение в LocalStorage при изменениях
watch(tasks, () => {
  localStorage.setItem('tasks', JSON.stringify(tasks.value));
}, { deep: true });

// --- Actions ---

const addTask = () => {
  const trimmed = newTask.value.trim();
  if (!trimmed) return;
  tasks.value.push({
    id: Date.now(),
    text: trimmed,
    completed: false
  });
  newTask.value = '';
};

const toggleComplete = (task) => {
  task.completed = !task.completed;
};

// --- Логика подтверждения удаления ---

// 1. Открыть попап и запомнить ID задачи
const openDeletePopup = (id) => {
  taskIdToDelete.value = id;
  showDeletePopup.value = true;
};

// 2. Закрыть попап (если нажали "Cancel")
const closeDeletePopup = () => {
  taskIdToDelete.value = null;
  showDeletePopup.value = false;
};

// 3. Удалить задачу (если нажали "Confirm")
const confirmDelete = () => {
  if (taskIdToDelete.value !== null) {
    tasks.value = tasks.value.filter(task => task.id !== taskIdToDelete.value);
    // Закрыть попап и сбросить ID
    taskIdToDelete.value = null;
    showDeletePopup.value = false;
  }
};
</script>

<style scoped>
/* Основные стили */
.todo-container { max-width: 600px; margin: 30px auto; font-family: sans-serif; }
.title { font-weight: normal; margin-bottom: 15px; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 10px; border: 1px solid #ced4da; border-radius: 4px; outline: none; }
.add-btn { background-color: #337ab7; color: white; border: none; padding: 0 20px; border-radius: 4px; cursor: pointer; }
.task-list { border: 1px solid #ddd; border-radius: 4px; overflow: hidden; }
.task-item { display: flex; justify-content: space-between; padding: 15px; border-bottom: 1px solid #eee; }
.task-item:last-child { border-bottom: none; }
.task-left { display: flex; align-items: center; gap: 12px; }
.task-left input { width: 18px; height: 18px; cursor: pointer; }
.task-left span { font-size: 14px; color: #333; }
.completed { text-decoration: line-through; color: #888; }
.delete-btn { background: none; border: none; color: #d9534f; cursor: pointer; font-size: 20px; transition: transform 0.2s; }
.delete-btn:hover { transform: scale(1.1); }

/* === Стили содержимого POPUP (точь-в-точь как на скриншоте) === */
.popup-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.warning-icon {
  margin-bottom: 15px;
}

.popup-title {
  color: #555;
  font-size: 24px;
  margin: 0 0 10px 0;
}

.popup-text {
  color: #777;
  margin: 0 0 25px 0;
  font-size: 16px;
}

.popup-actions {
  display: flex;
  gap: 15px;
  width: 100%;
  justify-content: center;
}

.btn-cancel {
  background-color: #b0b0b0; /* Серый цвет */
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;
}

.btn-cancel:hover {
  background-color: #999;
}

.btn-delete {
  background-color: #337ab7; /* Синий цвет */
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.2s;
}

.btn-delete:hover {
  background-color: #286090;
}
</style>