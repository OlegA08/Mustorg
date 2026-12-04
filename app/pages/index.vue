<script setup lang="ts">
import { products } from '~/data/products'
import { categories, getCategoryCount } from '~/data/categories'

const saleItems = computed(() => {
  return (products || []).filter((p) => p && p.oldPrice && p.discount)
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1>Музторг</h1>
      <p class="lead">Аренда и покупка музыкальных инструментов — от гитар до синтезаторов</p>
      <NuxtLink to="/catalog" class="btn primary">Открыть каталог</NuxtLink>
    </section>

    <section class="block">
      <div class="block-head">
        <h2>Категории</h2>
        <NuxtLink to="/catalog" class="more">Все категории →</NuxtLink>
      </div>
      <ul class="cat-grid">
        <li v-for="c in categories" :key="c?.slug">
          <CategoryCard v-if="c" :category="c" :count="getCategoryCount(c.slug, products)" />
        </li>
      </ul>
    </section>

    <section class="block">
      <div class="block-head">
        <h2>Распродажа</h2>
        <NuxtLink to="/catalog?sale=1" class="more">Все акции →</NuxtLink>
      </div>
      <ul class="sale-grid">
        <li v-for="p in saleItems" :key="p?.id">
          <SaleCard v-if="p" :product="p" />
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 0 16px 40px;
}

.hero {
  padding: 32px 0 8px;
}
.hero h1 {
  font-size: 40px;
  margin: 0 0 8px;
}
.lead {
  font-size: 17px;
  color: #555;
  margin: 0 0 20px;
}
.btn.primary {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 8px;
  background: #e63946;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
}
.btn.primary:hover {
  background: #c92f3b;
}

.block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.block h2 {
  margin: 0;
  font-size: 24px;
}
.more {
  text-decoration: none;
  color: #888;
  font-size: 14px;
}
.more:hover {
  color: #e63946;
}

.cat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  list-style: none;
  padding: 0;
  margin: 0;
  align-items: stretch;
}
.cat-grid li {
  display: flex;
  flex-direction: column;
}

.sale-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  list-style: none;
  padding: 0;
  margin: 0;
  align-items: stretch;
}
.sale-grid li {
  display: flex;
  flex-direction: column;
}
</style>