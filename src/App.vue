<script setup>


</script>

<template>
  <nav>
    <RouterLink to="/">Liste</RouterLink> -
    <RouterLink to="/apropos">À propos</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>

<style lang="css">
.fade-enter-active, .fade-leave-active {
  transition: opacity 1s
}
.fade-enter-from, .fade-leave-to {
  opacity: 0
}
.flip-list-move, .flip-list-enter-active, .flip-list-leave-active {
  transition: transform 1s;
}
.flip-list-enter-from, .flip-list-leave-to {
  transform: scale(0);
}
</style>
