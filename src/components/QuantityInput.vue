<script setup>
const quantity = defineModel()

function changeBy(amount) {
    quantity.value += amount;
}

</script>
<template>
  <button class="btn btn-primary" v-on:click="changeBy(-1)">
      <i class="fas fa-minus"></i>
  </button>
  <span class="mx-2">{{ quantity }}</span>
  <button class="btn btn-primary" @click="changeBy(1)">
      <i class="fas fa-plus"></i>
  </button>
</template>
