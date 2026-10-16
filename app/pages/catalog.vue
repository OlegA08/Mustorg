<script setup lang="ts">
import { products } from '~/data/products'
</script>

<template>
  <section>
    <h1>Каталог</h1>
    <ul class="grid">
      <li v-for="p in products" :key="p.id">
        <ProductCard :product="p" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  list-style: none;
  padding: 0;
}
</style>