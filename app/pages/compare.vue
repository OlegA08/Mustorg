<script setup lang="ts">
const { items, remove, clear } = useCompare()

const minPrice = computed(() => {
  if (!items.value.length) return 0
  return Math.min(...items.value.map((p) => p.price))
})

const maxRating = computed(() => {
  if (!items.value.length) return 0
  return Math.max(...items.value.map((p) => p.rating || 0))
})

const maxSellerRating = computed(() => {
  if (!items.value.length) return 0
  return Math.max(...items.value.map((p) => p.sellerRating || 0))
})

const isBestPrice = (p: any) => {
  if (items.value.length < 2) return false
  const isMin = p.price === minPrice.value
  if (!isMin) return false
  const allSame = items.value.every((i) => i.price === minPrice.value)
  if (allSame) return false
  return true
}

const isBestRating = (p: any) => {
  if (items.value.length < 2) return false
  const rating = p.rating || 0
  if (rating !== maxRating.value || rating === 0) return false
  const allSame = items.value.every((i) => (i.rating || 0) === maxRating.value)
  if (allSame) return false
  return true
}

const isBestSeller = (p: any) => {
  if (items.value.length < 2) return false
  const sellerRating = p.sellerRating || 0
  if (sellerRating !== maxSellerRating.value || sellerRating === 0) return false
  const allSame = items.value.every((i) => (i.sellerRating || 0) === maxSellerRating.value)
  if (allSame) return false
  return true
}

const allSpecKeys = computed(() => {
  const keys = new Set<string>()
  items.value.forEach((p) => {
    if (p.specs) {
      Object.keys(p.specs).forEach((k) => keys.add(k))
    }
  })
  return Array.from(keys)
})
</script>

<template>
  <section class="compare">
    <header class="head">
      <div>
        <h1>Сравнение товаров</h1>
        <p class="counter">В сравнении {{ items.length }} из 4</p>
      </div>
      <button v-if="items.length" class="clear" @click="clear">Очистить</button>
    </header>

    <p v-if="!items.length" class="empty">
      Нет товаров для сравнения. <NuxtLink to="/catalog">← В каталог</NuxtLink>
    </p>

    <div v-else class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th class="row-label"></th>
            <th v-for="p in items" :key="p.id" class="product-col">
              <img v-if="p.image" :src="p.image" :alt="p.name" class="image" />
              <p class="name">{{ p.name }}</p>
              <button class="remove" @click="remove(p.id)">Удалить</button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="row-label">Цена</td>
            <td v-for="p in items" :key="p.id">
              <div class="cell-content">
                <span :class="{ best: isBestPrice(p) }">
                  {{ p.price.toLocaleString('ru-RU') }} ₽
                </span>
                <span v-if="isBestPrice(p)" class="badge-best">Дешевле всего</span>
              </div>
            </td>
          </tr>
          <tr>
            <td class="row-label">Рейтинг товара</td>
            <td v-for="p in items" :key="p.id">
              <div class="cell-content">
                <span :class="{ best: isBestRating(p) }">
                  ★ {{ p.rating || '—' }}
                </span>
                <span v-if="isBestRating(p)" class="badge-best">Лучший рейтинг</span>
              </div>
            </td>
          </tr>
          <tr>
            <td class="row-label">Продавец</td>
            <td v-for="p in items" :key="p.id">
              <div class="cell-content">
                <span>{{ p.seller || '—' }}</span>
                <div v-if="p.sellerRating" class="seller-rating">
                  <span :class="{ best: isBestSeller(p) }">
                    ★ {{ p.sellerRating }}
                  </span>
                  <span v-if="isBestSeller(p)" class="badge-best">Лучший продавец</span>
                </div>
              </div>
            </td>
          </tr>
          
          <tr v-for="key in allSpecKeys" :key="key">
            <td class="row-label">{{ key }}</td>
            <td v-for="p in items" :key="p.id">
              {{ p.specs?.[key] || '—' }}
            </td>
          </tr>

          <tr>
            <td class="row-label">Действие</td>
            <td v-for="p in items" :key="p.id">
              <NuxtLink :to="`/product/${p.id}`" class="details">Подробнее</NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.compare {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px 40px;
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.head h1 {
  margin: 0;
}
.counter {
  font-size: 13px;
  color: #888;
  margin: 4px 0 0;
}
.clear {
  padding: 8px 14px;
  border: 1px solid #ddd;
  background: none;
  border-radius: 6px;
  cursor: pointer;
}
.clear:hover {
  border-color: #e63946;
  color: #e63946;
}
.empty {
  color: #888;
  padding: 20px 0;
}
.table-wrap {
  overflow-x: auto;
}
.table {
  border-collapse: collapse;
  width: 100%;
  min-width: 640px;
}
.table th,
.table td {
  border: 1px solid #eee;
  padding: 12px;
  text-align: left;
  vertical-align: top;
  font-size: 14px;
}
.row-label {
  background: #fafafa;
  font-weight: 600;
  width: 140px;
  white-space: nowrap;
}
.product-col {
  width: 220px;
}
.image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 8px;
  background: #f5f5f5;
}
.name {
  font-weight: 600;
  margin: 0 0 8px;
}
.remove {
  background: none;
  border: none;
  color: #e63946;
  cursor: pointer;
  font-size: 13px;
  padding: 0;
}
.details {
  color: #e63946;
  text-decoration: none;
  font-size: 14px;
}
.details:hover {
  text-decoration: underline;
}

.cell-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.best {
  color: #2a9d8f;
  font-weight: 700;
}
.badge-best {
  display: inline-block;
  background: #e8f5e9;
  color: #2a9d8f;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
}
.seller-rating {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
</style>