<script setup>
import {  state , totalQuanties } from "@/services/state.js";
// charger depuis le localStorage
// ou accéder a un état global si disponible

</script>
<template>
    <div>
        <h1>À propos</h1>
        <p>Informations sur l'application.</p>
        <p>Il y a {{ state.products.length }} article(s) dans la liste de courses.</p>
        <p>Quantité totale : {{ totalQuanties }}</p>
    </div>
</template>
