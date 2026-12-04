<script setup lang="ts">
import type { Product } from '~/data/products'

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
  <article class="sale-card">
    <NuxtLink :to="`/product/${product.id}`" class="link">
      <div class="thumb">
        <img v-if="product.image" :src="product.image" :alt="product.name" class="image" />
        <span v-if="product.discount" class="badge">−{{ product.discount }}%</span>
      </div>
      <p class="name">{{ product.name }}</p>
      <div class="prices">
        <span class="price">{{ product.price.toLocaleString('ru-RU') }} ₽</span>
        <span v-if="product.oldPrice" class="old">
          {{ product.oldPrice.toLocaleString('ru-RU') }} ₽
        </span>
      </div>
      <p class="seller">{{ product.seller }}</p>
    </NuxtLink>
    <button class="btn" @click="onAdd">
      {{ added ? ' Добавлено' : 'В корзину' }}
    </button>
  </article>
</template>

<style scoped>
.sale-card {
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.link {
  text-decoration: none;
  color: #111;
  flex: 1;
}
.thumb {
  position: relative;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
  border-radius: 8px;
  margin-bottom: 10px;
  overflow: hidden;
}
.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #e63946;
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
}
.name {
  margin: 0 0 6px;
  font-size: 14px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.prices {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.price {
  font-size: 17px;
  font-weight: 700;
}
.old {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}
.seller {
  font-size: 12px;
  color: #999;
  margin: 4px 0 0;
}
.btn {
  padding: 8px;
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