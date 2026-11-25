<script setup>

import { ref } from "vue";

const quantity = ref(0);

function changeBy(amount) {
    quantity.value += amount;
}
</script>

<template>
    <div class="container">
        <div class="row">
            <div class="col-md-6 offset-md-3">
                <h1>LIA</h1>
                <button class="btn btn-primary" v-on:click="changeBy(-1)">
                  <i class="fas fa-minus"></i>
                </button>
                <span class="mx-2">{{ quantity }}</span>
                <button class="btn btn-primary" @click="changeBy(1)">
                  <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
