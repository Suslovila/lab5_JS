<template>
  <div class="container">
    <h1>ToDo List (пример с Popup)</h1>

    <button @click="showPopup = true">Открыть всплывающее окно</button>

    <Popup v-model:visible="showPopup">
      <h2>Заголовок окна</h2>
      <p>Это содержимое передано внутрь компонента через слот.</p>
      <p>Можно вставить любые элементы, например, список задач:</p>
      <ul>
        <li v-for="task in tasks" :key="task.id">{{ task.text }}</li>
      </ul>
    </Popup>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Popup from './components/Popup.vue';

const showPopup = ref(false);

const tasks = ref([
  { id: 1, text: 'First item' },
  { id: 2, text: 'Second item' },
  { id: 3, text: 'Third item' }
]);
</script>

<style>
.container {
  padding: 20px;
  text-align: center;
  font-family: sans-serif;
}
button {
  padding: 10px 20px;
  background-color: #337ab7;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>