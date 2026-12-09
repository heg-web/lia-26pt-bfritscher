<script setup>
import { useRoute } from "vue-router";
import { state } from "@/services/state.js";

const route = useRoute();
const productId = route.params.id;
const product = state.products.find(p => p.id === productId);


import { ref } from "vue";

const data = ref(null);
const isLoading = ref(false);
const error = ref(null);

async function loadData() {
  isLoading.value = true;
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search", {
        headers: {
            'x-api-key': 'DEMO-API-KEY'
        }
    });
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    data.value = await response.json()
  } catch (e) {
    error.value = e.message;
  } finally {
    isLoading.value = false;
  }
}


</script>
<template>
  <h2>Product Details</h2>
  {{ product }}

  <button @click="loadData">Load Cat Image</button>
  <div v-if="isLoading">Loading...</div>
  <div v-else-if="error">Error: {{ error }}</div>
  <div v-if="data && data.length">
    <img v-for="(item, index) in data" :key="index" :src="item.url" alt="Cat Image" />
  </div>
</template>

