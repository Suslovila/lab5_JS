<template>
  <div class="todo-container">
    <h3 class="title">ToDo List</h3>

    <!-- Блок добавления задачи -->
    <div class="input-group">
      <input
          type="text"
          v-model="newTask"
          placeholder="New Task"
          @keyup.enter="addTask"
      />
      <button @click="addTask" class="add-btn">Add</button>
    </div>

    <!-- Список задач -->
    <div class="task-list">
      <div v-for="task in tasks" :key="task.id" class="task-item">

        <!-- Левая часть: Чекбокс и текст -->
        <div class="task-left">
          <input
              type="checkbox"
              :checked="task.completed"
              @change="toggleComplete(task)"
          />
          <span :class="{ 'completed': task.completed }">{{ task.text }}</span>
        </div>

        <!-- Кнопка удаления -->
        <button @click="deleteTask(task.id)" class="delete-btn">
          🗑️
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Реактивные переменные
const newTask = ref('');
const tasks = ref([
  { id: 1, text: 'First item', completed: true },
  { id: 2, text: 'Second item', completed: false },
  { id: 3, text: 'Third item', completed: false }
]);

// Функция добавления задачи
const addTask = () => {
  const trimmedTask = newTask.value.trim();
  if (!trimmedTask) return; // Если поле пустое, ничего не делаем

  tasks.value.push({
    id: Date.now(), // Генерируем уникальный ID
    text: trimmedTask,
    completed: false
  });

  newTask.value = ''; // Очищаем поле ввода
};

// Функция переключения статуса задачи (выполнено/не выполнено)
const toggleComplete = (task) => {
  task.completed = !task.completed;
};

// Функция удаления задачи
const deleteTask = (id) => {
  tasks.value = tasks.value.filter(task => task.id !== id);
};
</script>

<style scoped>
.todo-container {
  max-width: 600px;
  margin: 30px auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.title {
  font-weight: normal;
  margin-bottom: 15px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.input-group input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  outline: none;
}

.input-group input:focus {
  border-color: #80bdff;
}

.add-btn {
  background-color: #337ab7; /* Синий цвет как на скрине */
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;
}

.add-btn:hover {
  background-color: #286090;
}

.task-list {
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #eee;
}

.task-item:last-child {
  border-bottom: none;
}

.task-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-left input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.task-left span {
  font-size: 14px;
  color: #333;
}

/* Если задача выполнена, перечеркиваем текст */
.completed {
  text-decoration: line-through;
  color: #888;
}

.delete-btn {
  background: none;
  border: none;
  color: #d9534f; /* Красный цвет иконки */
  cursor: pointer;
  padding: 5px;
  transition: transform 0.2s;
}

.delete-btn:hover {
  transform: scale(1.1);
}
</style>