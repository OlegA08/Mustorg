<script setup lang="ts">
const { totalQty } = useCart()
const { items: compareItems } = useCompare()
</script>

<template>
  <header class="header">
    <NuxtLink to="/" class="logo">Музторг</NuxtLink>

    <nav class="nav">
      <NuxtLink to="/catalog">Каталог</NuxtLink>
      <NuxtLink to="/compare">
        Сравнить
        <span v-if="compareItems.length" class="badge">{{ compareItems.length }}</span>
      </NuxtLink>
      <NuxtLink to="/favorites">Избранное</NuxtLink>
      <NuxtLink to="/bookings">Брони</NuxtLink>
      <NuxtLink to="/cart">
        Корзина
        <span v-if="totalQty" class="badge">{{ totalQty }}</span>
      </NuxtLink>
      <NuxtLink to="/supply">Кабинет</NuxtLink>
      <NuxtLink to="/chat">Чат</NuxtLink>
      <NuxtLink to="/login">Войти</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #eee;
  gap: 16px;
  flex-wrap: wrap;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
  color: #111;
}

.nav {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.nav a {
  text-decoration: none;
  color: #333;
  font-size: 14px;
  position: relative;
  transition: color 0.15s;
}

.nav a:hover {
  color: #e63946;
}

.nav a.router-link-active {
  color: #e63946;
  font-weight: 600;
}

.badge {
  display: inline-block;
  margin-left: 4px;
  background: #e63946;
  color: #fff;
  border-radius: 10px;
  padding: 1px 7px;
  font-size: 12px;
  font-weight: 600;
  vertical-align: middle;
}
</style>