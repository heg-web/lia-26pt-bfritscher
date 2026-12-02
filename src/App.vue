<script setup>

import { ref, reactive } from "vue";

const quantity = ref(1);

const newProduct = reactive({
    name: "",
});
const products = reactive([]);

function changeBy(amount) {
    quantity.value += amount;
}

function addProduct() {
  products.push({
    id: crypto.randomUUID(),
    name: newProduct.name,
    quantity: quantity.value
  });
  newProduct.name = "";
  quantity.value = 1;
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

                <!-- <input type="text" v-bind:value="newProduct.name" v-on:input="newProduct.name = $event.target.value" /> -->
                <input type="text" v-model="newProduct.name" placeholder="Nom produit" />

                <button class="btn btn-primary" @click="addProduct">Ajouter</button>

                <ul>
                  <li v-for="el in products" :key="el.id">{{ el.quantity}} x {{ el.name }}</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
