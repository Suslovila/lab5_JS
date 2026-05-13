<template>
  <div>
    <h1>100 кликеров</h1>
    <div v-for="i in 100" :key="i" style="margin-bottom: 10px;">
      <Clicker />
    </div>
  </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue'
</script>
