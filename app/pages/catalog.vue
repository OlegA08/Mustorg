<script setup lang="ts">
import { products } from '~/data/products'
import { categories } from '~/data/categories'

const route = useRoute()
const router = useRouter()

const q = ref((route.query.q as string) || '')
const category = ref((route.query.category as string) || '')
const minNum = ref<number | null>(route.query.min ? Number(route.query.min) : null)
const maxNum = ref<number | null>(route.query.max ? Number(route.query.max) : null)
const sale = ref(route.query.sale === '1')
const page = ref(Number(route.query.page) || 1)
const perPage = 12

watch([q, category, minNum, maxNum, sale], () => {
  page.value = 1
})

watch([q, category, minNum, maxNum, sale, page], () => {
  const query: Record<string, string> = {}
  if (q.value) query.q = q.value
  if (category.value) query.category = category.value
  if (minNum.value !== null) query.min = String(minNum.value)
  if (maxNum.value !== null) query.max = String(maxNum.value)
  if (sale.value) query.sale = '1'
  if (page.value > 1) query.page = String(page.value)
  router.replace({ query })
})

watch(
  () => route.query,
  (newQuery) => {
    q.value = (newQuery.q as string) || ''
    category.value = (newQuery.category as string) || ''
    minNum.value = newQuery.min ? Number(newQuery.min) : null
    maxNum.value = newQuery.max ? Number(newQuery.max) : null
    sale.value = newQuery.sale === '1'
    page.value = Number(newQuery.page) || 1
  }
)

const filtered = computed(() => {
  const search = q.value.trim().toLowerCase()
  return products.filter((p) => {
    if (category.value && p.categorySlug !== category.value) return false
    if (minNum.value !== null && p.price < minNum.value) return false
    if (maxNum.value !== null && p.price > maxNum.value) return false
    if (sale.value && !p.discount) return false
    if (search && !p.name.toLowerCase().includes(search)) return false
    return true
  })
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage))

const paginated = computed(() => {
  const start = (page.value - 1) * perPage
  return filtered.value.slice(start, start + perPage)
})

const hasFilters = computed(
  () =>
    !!(q.value || category.value || minNum.value !== null || maxNum.value !== null || sale.value)
)

const reset = () => {
  q.value = ''
  category.value = ''
  minNum.value = null
  maxNum.value = null
  sale.value = false
  page.value = 1
}
</script>

<template>
  <section class="catalog">
    <header class="head">
      <h1>Каталог</h1>
      <span class="count">Найдено: {{ filtered.length }}</span>
    </header>

    <div class="layout">
      <aside class="filters">
        <div class="filter-group">
          <label>Поиск</label>
          <input v-model="q" type="text" placeholder="Название товара" />
        </div>

        <div class="filter-group">
          <label>Категория</label>
          <select v-model="category">
            <option value="">Все категории</option>
            <option v-for="c in categories" :key="c.slug" :value="c.slug">
              {{ c.name }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label>Цена, ₽</label>
          <PriceRange
            :min="0"
            :max="500000"
            :step="1000"
            v-model:model-min="minNum"
            v-model:model-max="maxNum"
          />
        </div>

        <div class="filter-group">
          <label class="checkbox">
            <input v-model="sale" type="checkbox" />
            Только со скидкой
          </label>
        </div>

        <button v-if="hasFilters" class="reset" @click="reset">Сбросить фильтры</button>
      </aside>

      <div class="results">
        <p v-if="!filtered.length" class="empty">Ничего не найдено. Попробуйте изменить фильтры.</p>

        <template v-else>
          <ul class="grid">
            <li v-for="p in paginated" :key="p.id">
              <ProductCard :product="p" />
            </li>
          </ul>

          <nav v-if="totalPages > 1" class="pagination">
            <button
              class="page-btn"
              :disabled="page <= 1"
              @click="page = page - 1"
            >
              ← Назад
            </button>

            <button
              v-for="n in totalPages"
              :key="n"
              class="page-btn"
              :class="{ active: n === page }"
              @click="page = n"
            >
              {{ n }}
            </button>

            <button
              class="page-btn"
              :disabled="page >= totalPages"
              @click="page = page + 1"
            >
              Вперёд →
            </button>
          </nav>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.catalog {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px 40px;
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}
.head h1 {
  margin: 0;
}
.count {
  font-size: 14px;
  color: #888;
}

.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 24px;
  align-items: flex-start;
}
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}

.filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: 1px solid #eee;
  border-radius: 10px;
  position: sticky;
  top: 16px;
}
.filter-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.filter-group label {
  font-size: 13px;
  color: #555;
  font-weight: 600;
}
.filter-group input[type='text'],
.filter-group select {
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: #fff;
}
.filter-group input:focus,
.filter-group select:focus {
  outline: none;
  border-color: #e63946;
}
.checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 400;
}
.reset {
  padding: 8px;
  border: 1px solid #ddd;
  background: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.reset:hover {
  border-color: #e63946;
  color: #e63946;
}

.results {
  min-height: 200px;
}
.empty {
  color: #888;
  padding: 20px 0;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  list-style: none;
  padding: 0;
  margin: 0;
  align-items: stretch;
}
.grid li {
  display: flex;
  flex-direction: column;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 24px;
  flex-wrap: wrap;
}
.page-btn {
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.page-btn:hover:not(:disabled) {
  border-color: #e63946;
  color: #e63946;
}
.page-btn.active {
  background: #e63946;
  border-color: #e63946;
  color: #fff;
}
.page-btn:disabled {
  opacity: 0.4;
  cursor: default;
}
</style>