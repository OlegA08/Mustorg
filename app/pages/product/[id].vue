<script setup lang="ts">
import { products } from '~/data/products'

const route = useRoute()
const id = Number(route.params.id)
const product = products.find((p) => p.id === id)

const { add } = useCart()
const { toggle: toggleCompare, has, isFull } = useCompare()
const added = ref(false)

const isInCompare = computed(() => product ? has(product.id) : false)
const isDisabled = computed(() => !isInCompare.value && isFull.value)

const onAdd = () => {
  if (!product) return
  add(product)
  added.value = true
  setTimeout(() => (added.value = false), 1200)
}

const cheaper = computed(() => {
  if (!product) return []
  const sameModel = products.filter(
    (p) => p.model === product.model && p.id !== product.id && p.price < product.price
  )
  return sameModel.sort((a, b) => a.price - b.price)
})
</script>

<template>
  <section v-if="product" class="product">
    <NuxtLink to="/catalog" class="back">← Назад в каталог</NuxtLink>
    <div class="head">
      <img v-if="product.image" :src="product.image" :alt="product.name" class="image" />
      <div class="info">
        <h1 class="title">{{ product.name }}</h1>
        <div class="meta-row">
          <span class="cat">{{ product.category }}</span>
          <span v-if="product.rating" class="rating">★ {{ product.rating }}</span>
        </div>
        <p v-if="product.seller" class="seller">Продавец: {{ product.seller }} <span v-if="product.sellerRating">(★ {{ product.sellerRating }})</span></p>
        <p class="price">{{ product.price.toLocaleString('ru-RU') }} ₽</p>
        <p class="desc">{{ product.description }}</p>
        
        <div class="actions">
          <button class="btn" @click="onAdd">
            {{ added ? '✓ Добавлено в корзину' : 'Добавить в корзину' }}
          </button>
          <button 
            class="btn-compare" 
            :class="{ 'active': isInCompare }"
            :disabled="isDisabled"
            @click="toggleCompare(product)"
            :title="isInCompare ? 'Убрать из сравнения' : (isDisabled ? 'Достигнут лимит (4)' : 'Добавить к сравнению')"
          >
            {{ isInCompare ? 'Не сравнивать' : 'Сравнить' }}
          </button>
        </div>
      </div>
    </div>

    <section class="specs">
      <h2>Характеристики</h2>
      <table class="specs-table">
        <tbody>
          <tr v-for="(value, key) in product.specs" :key="key">
            <td class="spec-key">{{ key }}</td>
            <td>{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section v-if="cheaper.length" class="cheaper">
      <h2>Найти дешевле</h2>
      <p class="cheaper-sub">Эта же модель у других продавцов по более низкой цене:</p>
      <ul class="cheaper-list">
        <li v-for="p in cheaper" :key="p.id" class="cheaper-item">
          <div>
            <NuxtLink :to="`/product/${p.id}`" class="cheaper-name">{{ p.name }}</NuxtLink>
            <span class="cheaper-seller">{{ p.seller }}</span>
          </div>
          <span class="cheaper-price">{{ p.price.toLocaleString('ru-RU') }} ₽</span>
        </li>
      </ul>
    </section>
  </section>
  <section v-else>
    <h1>Товар не найден</h1>
    <NuxtLink to="/catalog">← В каталог</NuxtLink>
  </section>
</template>

<style scoped>
.product {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 16px 40px;
}
.back {
  display: inline-block;
  margin-bottom: 16px;
  color: #888;
  text-decoration: none;
  font-size: 14px;
}
.head {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  margin-bottom: 32px;
}
@media (max-width: 640px) {
  .head {
    grid-template-columns: 1fr;
  }
}
.image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 12px;
  background: #f5f5f5;
}
.title {
  margin: 0;
}
.meta-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}
.cat {
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
}
.rating {
  font-size: 14px;
  font-weight: 600;
  color: #f5a623;
}
.seller {
  font-size: 13px;
  color: #999;
  margin: 6px 0 0;
}
.price {
  font-size: 24px;
  font-weight: 700;
  margin: 12px 0 16px;
}
.desc {
  color: #555;
  line-height: 1.5;
  margin-bottom: 24px;
}
.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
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
.btn-compare {
  padding: 12px 24px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: none;
  color: #333;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s;
}
.btn-compare:hover:not(:disabled) {
  border-color: #e63946;
  color: #e63946;
}
.btn-compare.active {
  background: #f5f5f5;
  border-color: #ddd;
  color: #888;
}
.btn-compare:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #f5f5f5;
  border-color: #eee;
  color: #999;
}

.specs {
  border-top: 1px solid #eee;
  padding-top: 24px;
  margin-bottom: 32px;
}
.specs h2 {
  font-size: 20px;
  margin: 0 0 16px;
}
.specs-table {
  width: 100%;
  border-collapse: collapse;
}
.specs-table td {
  padding: 8px 12px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}
.spec-key {
  color: #888;
  width: 40%;
}

.cheaper {
  border-top: 1px solid #eee;
  padding-top: 24px;
}
.cheaper h2 {
  margin: 0 0 6px;
  font-size: 20px;
}
.cheaper-sub {
  color: #888;
  font-size: 14px;
  margin: 0 0 16px;
}
.cheaper-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.cheaper-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border: 1px solid #eee;
  border-radius: 8px;
}
.cheaper-name {
  text-decoration: none;
  color: #111;
  font-weight: 600;
  margin-right: 8px;
}
.cheaper-name:hover {
  color: #e63946;
}
.cheaper-seller {
  font-size: 13px;
  color: #999;
}
.cheaper-price {
  font-weight: 700;
  white-space: nowrap;
}
</style>