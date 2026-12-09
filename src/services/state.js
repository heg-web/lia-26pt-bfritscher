import { reactive, computed, watch } from "vue";

const STORAGE_KEY = "vue-labo-products-key";

export function save(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function load() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

export const state = reactive({
    products: []
});


watch(state, () => {
    save(state.products);
});


export const totalQuanties = computed(() => {
  return state.products.reduce((total, product) => total + product.quantity, 0);
});


function initializeState() {
    const loadedProducts = load();
    // migration add isChecked property if missing
    for (const product of loadedProducts) {
        if (Object.prototype.hasOwnProperty.call(product, "isChecked") === false) {
            product.isChecked = false;
        }
    }
    state.products = loadedProducts;
}
initializeState();
