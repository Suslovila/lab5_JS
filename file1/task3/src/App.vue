<template>
  <div>
    <h2>Кликер</h2>
    <p>Счёт: <strong>{{ count }}</strong></p>
    <button @click="increment">Кликни меня!</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value += 1
}
</script>