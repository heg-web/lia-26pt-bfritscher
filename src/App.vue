<script setup>

import { ref, reactive, watch, onMounted } from "vue";

const STORAGE_KEY = 'vue-labo-products-key';

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.products));
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch(e) {
    return [];
  }
}


const quantity = ref(1);

const newProduct = reactive({
    name: "",
});
const state = reactive({
  products: []
});

onMounted(() => {
  state.products = load();
  // state.products.push(...load())
})

watch(() => state.products, () => {
  save();
},
)

function changeBy(amount) {
    quantity.value += amount;
}

function addProduct() {
  state.products.push({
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

                <button class="btn btn-primary" @click="addProduct" :disabled="newProduct.name === ''  || quantity <= 0">Ajouter</button>

                  <div v-if="state.products.length === 0" class="card text-center mt-3">
                    <div class="card-body py-4">
                      <i class="fas fa-box-open fa-3x text-secondary mb-3"></i>
                      <h5 class="card-title">Aucun article</h5>
                      <p class="card-text text-secondary mb-0">Ajoutez un article pour commencer votre liste.</p>
                    </div>
                  </div>
                <ul>
                  <li v-for="el in state.products" :key="el.id">{{ el.quantity}} x {{ el.name }}</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
