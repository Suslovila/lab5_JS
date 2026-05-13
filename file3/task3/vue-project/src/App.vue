<template>
  <div class="todo-container">
    <h3 class="title">ToDo List</h3>

    <div v-if="errorMessage" class="error-msg">{{ errorMessage }}</div>

    <div class="input-group">
      <input
          type="text"
          v-model="newTask"
          placeholder="New Task"
          @keyup.enter="addTask"
          :disabled="isLoading.add"
      />
      <button @click="addTask" class="add-btn" :disabled="isLoading.add">
        {{ isLoading.add ? 'Saving...' : 'Add' }}
      </button>
    </div>

    <div v-if="isLoading.fetch && tasks.length === 0" class="loading-text">
      Loading tasks from API...
    </div>

    <div class="task-list">
      <div v-for="task in tasks" :key="task.id" class="task-item">
        <div class="task-left">
          <input
              type="checkbox"
              :checked="task.completed"
              @change="toggleComplete(task)"
              :disabled="isLoading[task.id]"
          />
          <span :class="{ 'completed': task.completed }">{{ task.text }}</span>
        </div>
        <button
            @click="deleteTask(task.id)"
            class="delete-btn"
            :disabled="isLoading[task.id]"
        >
          {{ isLoading[task.id] ? '...' : '🗑️' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const newTask = ref('');
const tasks = ref([]);
const errorMessage = ref('');
const isLoading = ref({
  fetch: false,
  add: false,
});

// === Настройка API (Ваш локальный сервер) ===
const BASE_URL = 'http://localhost:3000/todos';

// === Загрузка данных с API ===
const fetchTasks = async () => {
  isLoading.value.fetch = true;
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Ошибка загрузки');
    tasks.value = await res.json();
  } catch (err) {
    errorMessage.value = 'Не удалось загрузить задачи с сервера.';
    console.error(err);
  } finally {
    isLoading.value.fetch = false;
  }
};

// === Действия ===
const addTask = async () => {
  const trimmed = newTask.value.trim();
  if (!trimmed) return;

  isLoading.value.add = true;
  try {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: trimmed,
        completed: false
      })
    });
    if (!res.ok) throw new Error('Ошибка добавления');
    const createdTask = await res.json();

    tasks.value.push(createdTask);
    newTask.value = '';
  } catch (err) {
    errorMessage.value = 'Ошибка при добавлении задачи.';
    console.error(err);
  } finally {
    isLoading.value.add = false;
  }
};

const toggleComplete = async (task) => {
  const taskId = task.id;
  const newStatus = !task.completed;

  // Блокируем кнопку только этой задачи
  isLoading.value[taskId] = true;
  const prevStatus = task.completed;

  try {
    const res = await fetch(`${BASE_URL}/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: newStatus })
    });
    if (!res.ok) throw new Error('Ошибка обновления');

    task.completed = newStatus;
  } catch (err) {
    task.completed = prevStatus;
    errorMessage.value = 'Не удалось обновить статус.';
    console.error(err);
  } finally {
    isLoading.value[taskId] = false;
  }
};

const deleteTask = async (taskId) => {
  isLoading.value[taskId] = true;
  try {
    const res = await fetch(`${BASE_URL}/${taskId}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Ошибка удаления');

    tasks.value = tasks.value.filter(t => t.id !== taskId);
  } catch (err) {
    errorMessage.value = 'Ошибка при удалении задачи.';
    console.error(err);
  } finally {
    isLoading.value[taskId] = false;
  }
};

// === Старт ===
onMounted(fetchTasks);
</script>

<style scoped>
.todo-container { max-width: 600px; margin: 30px auto; font-family: sans-serif; }
.title { font-weight: normal; margin-bottom: 15px; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 10px; border: 1px solid #ced4da; border-radius: 4px; outline: none; }
.add-btn { background-color: #337ab7; color: white; border: none; padding: 0 20px; border-radius: 4px; cursor: pointer; }
.add-btn:disabled { background-color: #ccc; cursor: not-allowed; }
.task-list { border: 1px solid #ddd; border-radius: 4px; overflow: hidden; }
.task-item { display: flex; justify-content: space-between; padding: 15px; border-bottom: 1px solid #eee; }
.task-left { display: flex; align-items: center; gap: 12px; }
.task-left input { width: 18px; height: 18px; cursor: pointer; }
.task-left input:disabled { cursor: not-allowed; }
.task-left span { font-size: 14px; color: #333; }
.completed { text-decoration: line-through; color: #888; }
.delete-btn { background: none; border: none; color: #d9534f; cursor: pointer; font-size: 20px; transition: transform 0.2s; }
.delete-btn:disabled { color: #ccc; cursor: not-allowed; }
.error-msg { background-color: #ffdddd; color: #d8000c; padding: 10px; margin-bottom: 15px; border-radius: 4px; border: 1px solid #d8000c; }
.loading-text { color: #666; margin-bottom: 10px; font-style: italic; }
</style>