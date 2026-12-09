<script setup>
import QuantityInput from './QuantityInput.vue';

defineProps(["item"]);
const emit = defineEmits(["toggle-checked", "change"])
</script>

<template>
    <li :class="{'completed': item.isChecked}">
        <label> <input type="checkbox" @input="emit('toggle-checked')" /> <quantity-input :modelValue="item.quantity" @update:modelValue="$emit('change', $event)"></quantity-input> x {{ item.name }} </label>
        <router-link :to="`/item/${item.id}`">Details</router-link>
    </li>
</template>

<style scoped>
.completed label {
    text-decoration: line-through;
}
</style>
