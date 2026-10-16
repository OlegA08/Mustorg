<script setup lang="ts">
const { items, remove, clear, totalPrice } = useCart()
</script>

<template>
  <section>
    <h1>Корзина</h1>

    <p v-if="!items.length">Пока пусто. <NuxtLink to="/catalog">← В каталог</NuxtLink></p>

    <template v-else>
      <ul class="list">
        <li v-for="i in items" :key="i.product.id" class="item">
          <div>
            <NuxtLink :to="`/product/${i.product.id}`" class="name">
              {{ i.product.name }}
            </NuxtLink>
            <div class="meta">{{ i.product.price.toLocaleString('ru-RU') }} ₽ × {{ i.qty }}</div>
          </div>
          <button class="remove" @click="remove(i.product.id)">Удалить</button>
        </li>
      </ul>

      <div class="footer">
        <strong>Итого: {{ totalPrice.toLocaleString('ru-RU') }} ₽</strong>
        <button class="clear" @click="clear">Очистить</button>
      </div>
    </template>
  </section>
</template>

<style scoped>
.list {
  list-style: none;
  padding: 0;
}
.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}
.name {
  text-decoration: none;
  color: #111;
  font-weight: 600;
}
.meta {
  font-size: 14px;
  color: #888;
}
.remove {
  background: none;
  border: none;
  color: #e63946;
  cursor: pointer;
}
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
}
.clear {
  padding: 8px 14px;
  border: 1px solid #ddd;
  background: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>