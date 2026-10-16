<script setup lang="ts">
import type { Product } from '~/data/products.ts'

const props = defineProps<{ product: Product }>()
const { add } = useCart()

const added = ref(false)
const onAdd = () => {
  add(props.product)
  added.value = true
  setTimeout(() => (added.value = false), 1200)
}
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/product/${product.id}`" class="card-link">
      <span class="cat">{{ product.category }}</span>
      <h3>{{ product.name }}</h3>
      <p class="desc">{{ product.description }}</p>
    </NuxtLink>
    <div class="row">
      <span class="price">{{ product.price.toLocaleString('ru-RU') }} ₽</span>
      <button class="btn" @click="onAdd">
        {{ added ? '✓ Добавлено' : 'В корзину' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.card-link {
  text-decoration: none;
  color: #111;
  flex: 1;
}
.cat {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.desc {
  font-size: 14px;
  color: #555;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-weight: 700;
}
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #e63946;
  color: #fff;
  cursor: pointer;
  font-size: 14px;
}
.btn:hover {
  background: #c92f3b;
}
</style>