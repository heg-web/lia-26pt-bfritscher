<script setup>
import { useRoute } from "vue-router";
import { state } from "@/services/state.js";

const route = useRoute();
const productId = route.params.id;
const product = state.products.find(p => p.id === productId);

</script>
<template>
  <h2>Product Details</h2>
  {{ product }}
</template>

