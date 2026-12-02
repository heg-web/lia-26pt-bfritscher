<script setup>
defineProps(["item"]);
const emit = defineEmits(["toggle-checked"])
</script>

<template>
    <li :class="{'completed': item.isChecked}">
        <label> <input type="checkbox" @input="emit('toggle-checked')" /> {{ item.quantity }} x {{ item.name }} </label>
    </li>
</template>

<style scoped>
.completed label {
    text-decoration: line-through;
}
</style>
