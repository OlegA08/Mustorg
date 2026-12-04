<script setup lang="ts">
import type { Product } from '~/data/products.ts'

const props = defineProps<{ product: Product }>()
const { add } = useCart()
const { toggle: toggleCompare, has, isFull } = useCompare()

const added = ref(false)
const onAdd = () => {
  add(props.product)
  added.value = true
  setTimeout(() => (added.value = false), 1200)
}

const isInCompare = computed(() => has(props.product.id))
const isDisabled = computed(() => !isInCompare.value && isFull.value)
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/product/${product.id}`" class="card-link">
      <div class="image-wrap">
        <img v-if="product.image" :src="product.image" :alt="product.name" class="image" />
        <span v-if="product.discount" class="discount-badge">−{{ product.discount }}%</span>
      </div>
      
      <div class="top-row">
        <span class="cat">{{ product.category }}</span>
        <span v-if="product.rating" class="rating">★ {{ product.rating }}</span>
      </div>
      <h3>{{ product.name }}</h3>
      <p class="desc">{{ product.description }}</p>
      <p v-if="product.seller" class="seller">Продавец: {{ product.seller }}</p>
    </NuxtLink>
    
    <div class="footer">
      <div class="price-block">
        <span class="price">{{ product.price.toLocaleString('ru-RU') }} ₽</span>
        <span v-if="product.oldPrice" class="old-price">
          {{ product.oldPrice.toLocaleString('ru-RU') }} ₽
        </span>
      </div>
      
      <div class="actions">
        <button class="btn-buy" @click="onAdd">
          {{ added ? '✓ В корзине' : 'В корзину' }}
        </button>
        <button 
          class="btn-compare" 
          :class="{ 'active': isInCompare }"
          :disabled="isDisabled"
          @click="toggleCompare(product)"
          :title="isInCompare ? 'Убрать из сравнения' : (isDisabled ? 'Достигнут лимит (4)' : 'Добавить к сравнению')"
        >
          <span v-if="isInCompare">Не сравнивать</span>
          <span v-else>Сравнить</span>
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  height: 100%;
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
  display: flex;
  flex-direction: column;
}

.image-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  margin-bottom: 10px;
  border-radius: 8px;
  overflow: hidden;
  background: #f5f5f5;
  flex-shrink: 0;
}
.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.discount-badge {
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

.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.cat {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.rating {
  font-size: 13px;
  font-weight: 600;
  color: #f5a623;
}
h3 {
  margin: 0 0 8px;
}
.desc {
  font-size: 14px;
  color: #555;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 8px 0;
  flex-grow: 1;
}
.seller {
  font-size: 12px;
  color: #999;
  margin: 4px 0 0;
}

.footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
}
.price-block {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.price {
  font-size: 18px;
  font-weight: 700;
}
.old-price {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.btn-buy {
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #e63946;
  color: #fff;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s;
}
.btn-buy:hover {
  background: #c92f3b;
}

.btn-compare {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: #fff;
  color: #555;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.btn-compare:hover:not(:disabled) {
  border-color: #888;
  color: #111;
}
.btn-compare.active {
  background: #f5f5f5;
  border-color: #ddd;
  color: #888;
  font-weight: 500;
}
.btn-compare:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #fafafa;
  border-color: #eee;
  color: #ccc;
}
</style>