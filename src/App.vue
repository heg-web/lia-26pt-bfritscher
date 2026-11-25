<script setup>
function handleClick() {
    alert("Button clicked!");
}
</script>

<template>
    <div class="container">
        <div class="row">
            <div class="col-md-6 offset-md-3">
                <h1>LIA</h1>
                <button class="btn btn-primary" @click="handleClick">
                    Click me <i class="fas fa-cake-candles"></i>
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
