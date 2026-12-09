
<script setup>
import ShoppingListItem from "@/components/ShoppingListItem.vue";
import QuantityInput from "@/components/QuantityInput.vue";

import { ref, reactive, watch, onMounted, computed } from "vue";

const STORAGE_KEY = "vue-labo-products-key";

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.products));
}

function load() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
        return [];
    }
}

const quantity = ref(1);

const newProduct = reactive({
    name: ""
});
const state = reactive({
    products: []
});

const completedProducts = computed(() => state.products.filter((p) => p.isChecked));
const activeProducts = computed(() => state.products.filter((p) => !p.isChecked));

onMounted(() => {
    const loadedProducts = load();
    for (const product of loadedProducts) {
        if (Object.prototype.hasOwnProperty.call(product, "isChecked") === false) {
            product.isChecked = false;
        }
    }
    state.products = loadedProducts;
    // state.products.push(...load())
});

watch(state, () => {
    save();
});

function addProduct() {
    state.products.push({
        id: crypto.randomUUID(),
        name: newProduct.name,
        quantity: quantity.value,
        isChecked: false
    });
    newProduct.name = "";
    quantity.value = 1;
}

function handleQuantityChange(item , value) {
  if (value <= 0) {
    const index = state.products.findIndex((el) => el.id === item.id);
    if (index !== -1) {
      state.products.splice(index, 1);
    }
  }
  item.quantity = value;
}

</script>
<template>
    <div class="container">
        <div class="row">
            <div class="col-md-6 offset-md-3">
                <h1>LIA</h1>
                <quantity-input v-model="quantity" :quanity="quantity"></quantity-input>
                <!-- <input type="text" v-bind:value="newProduct.name" v-on:input="newProduct.name = $event.target.value" /> -->
                <input type="text" v-model="newProduct.name" placeholder="Nom produit" />

                <button class="btn btn-primary" @click="addProduct" :disabled="newProduct.name === '' || quantity <= 0">
                    Ajouter
                </button>

                <div v-if="state.products.length === 0" class="card text-center mt-3">
                    <div class="card-body py-4">
                        <i class="fas fa-box-open fa-3x text-secondary mb-3"></i>
                        <h5 class="card-title">Aucun article</h5>
                        <p class="card-text text-secondary mb-0">Ajoutez un article pour commencer votre liste.</p>
                    </div>
                </div>

                <transition-group name="flip-list" tag="ul">
                    <shopping-list-item
                        v-for="el in activeProducts"
                        :key="el.id"
                        :item="el"
                        @toggle-checked="el.isChecked = !el.isChecked"
                        @change="handleQuantityChange(el, $event)"
                    ></shopping-list-item>
                </transition-group>

                <transition-group name="flip-list" tag="ul">
                    <shopping-list-item
                        v-for="el in completedProducts"
                        :key="el.id"
                        :item="el"
                        @toggle-checked="el.isChecked = !el.isChecked"
                        @change="handleQuantityChange(el, $event)"
                    ></shopping-list-item>
                </transition-group>
            </div>
        </div>
    </div>
</template>
