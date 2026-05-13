<template>
  <Teleport to="body">
    <div v-if="visible" class="popup-overlay">
      <div class="popup-window">
        <!-- Сюда попадает всё, что передано между <Popup>...</Popup> -->
        <slot />

        <!-- Кнопка закрытия -->
        <button class="close-btn" @click="close">Закрыть ✕</button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['update:visible', 'close']);

const close = () => {
  emit('update:visible', false);
  emit('close');
};
</script>

<style scoped>
/* Затемнение фона (оверлей) */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* Полупрозрачный чёрный */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Поверх всего остального */
}

/* Само всплывающее окно */
.popup-window {
  background-color: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 90%;
  position: relative;
  max-height: 80vh;
  overflow-y: auto;
}

/* Кнопка закрытия */
.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: 1px solid #ccc;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.close-btn:hover {
  background-color: #f0f0f0;
}
</style>