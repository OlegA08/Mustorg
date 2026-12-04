import type { Product } from '~/data/products'

const items = ref<Product[]>([])

export function useCompare() {
  const isFull = computed(() => items.value.length >= 4)

  const add = (product: Product) => {
    if (isFull.value) {
      if (import.meta.client) {
        alert('Максимум 4 товара в сравнении!')
      }
      return
    }
    if (!items.value.find((p) => p.id === product.id)) {
      items.value.push(product)
    }
  }

  const remove = (id: number) => {
    items.value = items.value.filter((p) => p.id !== id)
  }

  const toggle = (product: Product) => {
    if (has(product.id)) {
      remove(product.id)
    } else {
      add(product)
    }
  }

  const clear = () => {
    items.value = []
  }

  const has = (id: number) => items.value.some((p) => p.id === id)

  return { items, isFull, add, remove, toggle, clear, has }
}