<script setup lang="ts">
import { products } from '~/data/products'

const route = useRoute()
const id = Number(route.params.id)
const product = products.find((p) => p.id === id)

const { add } = useCart()
const added = ref(false)

const onAdd = () => {
  if (!product) return
  add(product)
  added.value = true
  setTimeout(() => (added.value = false), 1200)
}
</script>

<template>
  <section v-if="product" class="product">
    <NuxtLink to="/catalog" class="back">← Назад в каталог</NuxtLink>
    <div class="head">
      <h1 class="title">{{ product.name }}</h1>
      <span class="cat">{{ product.category }}</span>
    </div>
    <p class="price">{{ product.price.toLocaleString('ru-RU') }} ₽</p>
    <p class="desc">{{ product.description }}</p>
    <button class="btn" @click="onAdd">
      {{ added ? '✓ Добавлено в корзину' : 'Добавить в корзину' }}
    </button>
  </section>
  <section v-else>
    <h1>Товар не найден</h1>
    <NuxtLink to="/catalog">← В каталог</NuxtLink>
  </section>
</template>

<style scoped>

.head {
  margin-bottom: 16px;
}
.title {
  margin: 0;
}
.cat {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
}
.product {
  max-width: 640px;
}
.back {
  display: inline-block;
  margin-bottom: 16px;
  color: #888;
  text-decoration: none;
  font-size: 14px;
}
.price {
  font-size: 24px;
  font-weight: 700;
  margin: 8px 0 16px;
}
.desc {
  color: #555;
  line-height: 1.5;
  margin-bottom: 24px;
}
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background: #e63946;
  color: #fff;
  cursor: pointer;
  font-size: 16px;
}
.btn:hover {
  background: #c92f3b;
}
</style>