export interface Category {
  slug: string
  name: string
}

export const categories: Category[] = [
  { slug: 'guitars', name: 'Акустические гитары' },
  { slug: 'electric', name: 'Электрогитары' },
  { slug: 'amps', name: 'Усилители для гитар' },
  { slug: 'acoustic-systems', name: 'Акустические системы' },
  { slug: 'pianos', name: 'Цифровые пианино' },
  { slug: 'synths', name: 'Синтезаторы' },
  { slug: 'microphones', name: 'Микрофоны' },
  { slug: 'radios', name: 'Радиосистемы' },
]

export function getCategoryCount(slug: string, products: { categorySlug: string }[]) {
  return products.filter((p) => p.categorySlug === slug).length
}