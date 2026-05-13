<template>
  <div>
    <h1>100 кликеров с обработчиком события</h1>
    <div v-for="n in 100" :key="n" style="margin-bottom: 10px;">
      <Clicker @button-clicked="() => handleClick(n)" />
    </div>
  </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue'

function handleClick(n) {
  alert(`Clicker ${n} clicked!`)
}
</script>