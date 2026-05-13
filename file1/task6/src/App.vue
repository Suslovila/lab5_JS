<template>
  <div>
    <h1>100 кликеров с разным шагом</h1>
    <div v-for="n in 100" :key="n" style="margin-bottom: 10px;">
      <Clicker :amount="n" />
    </div>
  </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue'
</script>