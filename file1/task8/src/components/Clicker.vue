<template>
  <div>
    <p>Счёт: <strong>{{ count }}</strong></p>
    <button @click="increment">
      <slot>Кликни меня!</slot>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  amount: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['button-clicked'])

const count = ref(0)

function increment() {
  count.value += props.amount
  emit('button-clicked', count.value)
}
</script>