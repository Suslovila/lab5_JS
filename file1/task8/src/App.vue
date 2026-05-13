<template>
  <div>
    <h1>Проверка события button-clicked</h1>
    <Clicker @button-clicked="onClickerClick" />
  </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue'

function onClickerClick(newCount) {
  console.log('Клик! Новый счёт:', newCount)
}
</script>