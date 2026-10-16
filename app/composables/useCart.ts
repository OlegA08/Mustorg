import type { Product } from '~/data/products.ts'

const items = ref<{ product: Product; qty: number }[]>([])

export function useCart() {
  const add = (product: Product, qty = 1) => {
    const existing = items.value.find((i) => i.product.id === product.id)
    if (existing) {
      existing.qty += qty
    } else {
      items.value.push({ product, qty })
    }
  }

  const remove = (id: number) => {
    items.value = items.value.filter((i) => i.product.id !== id)
  }

  const clear = () => {
    items.value = []
  }

  const totalQty = computed(() =>
    items.value.reduce((sum, i) => sum + i.qty, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  )

  return { items, add, remove, clear, totalQty, totalPrice }
}