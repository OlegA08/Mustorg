<script setup lang="ts">
import type { Category } from '~/data/categories'

const props = defineProps<{
  category: Category
  count: number
}>()

const countLabel = computed(
  () => `${props.count} ${plural(props.count, ['товар', 'товара', 'товаров'])}`
)
</script>

<template>
  <NuxtLink :to="`/catalog?category=${category.slug}`" class="cat-card">
    <div class="thumb" />
    <div class="body">
      <h3>{{ category.name }}</h3>
      <p>{{ countLabel }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.cat-card {
  display: block;
  border: 1px solid #eee;
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  color: #111;
  transition: border-color 0.15s, transform 0.15s;
}
.cat-card:hover {
  border-color: #e63946;
  transform: translateY(-2px);
}
.thumb {
  aspect-ratio: 4 / 3;
  background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
}
.body {
  padding: 12px 14px;
}
.body h3 {
  margin: 0 0 4px;
  font-size: 15px;
}
.body p {
  margin: 0;
  font-size: 13px;
  color: #888;
}
</style>