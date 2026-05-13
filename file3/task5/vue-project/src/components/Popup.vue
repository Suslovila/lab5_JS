<template>
  <Teleport to="body">
    <div v-if="visible" class="popup-overlay">
      <div class="popup-window">
        <slot />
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

const emit = defineEmits(['update:visible']);

const close = () => {
  emit('update:visible', false);
};

// При необходимости можно добавить функционал закрытия кликом по оверлею, но в задании это не требуется
</script>

<style scoped>
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.popup-window {
  background-color: white;
  padding: 40px 30px 30px; /* Верхний отступ больше для иконки */
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  max-width: 450px;
  width: 90%;
  position: relative;
}
</style>