<template>
  <iframe title="Web Component 演示" :src="`${baseUrl}webComponent.html`"></iframe>
</template>
<script setup lang="ts">
const baseUrl = import.meta.env.BASE_URL
</script>
<style scoped>
iframe {
  border: none;
  display: block;
  width: min(640px, 100%);
  background: #fff;
  border-radius: 9px;
  height: 400px;
}
</style>
