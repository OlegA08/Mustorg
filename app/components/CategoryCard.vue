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
  <NuxtLink v-if="category" :to="`/catalog?category=${category.slug}`" class="cat-card">
    <div class="thumb">
      <img v-if="category.image" :src="category.image" :alt="category.name" />
    </div>
    <div class="body">
      <h3>{{ category.name }}</h3>
      <p>{{ countLabel }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.cat-card {
  display: flex;
  flex-direction: column;
  height: 100%;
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
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #f5f5f5;
  flex-shrink: 0;
  overflow: hidden;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.body {
  padding: 12px 14px;
  flex-grow: 1;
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