<template>
  <div>
    <h1>Кликеры с кастомными кнопками</h1>
    <div v-for="n in 100" :key="n" style="margin-bottom: 10px;">
      <Clicker :amount="n">
        <span v-if="n % 2 === 0"> Жми сюда (+{{ n }})</span>
      </Clicker>
    </div>
  </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue'
</script>