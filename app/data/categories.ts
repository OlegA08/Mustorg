export interface Category {
  slug: string
  name: string
  image: string
}

export const categories: Category[] = [
  { slug: 'guitars', name: 'Акустические гитары', image: '/images/categories/acoustic_guitars.jpg' },
  { slug: 'electric', name: 'Электрогитары', image: '/images/categories/electric_guitars.jpg' },
  { slug: 'amps', name: 'Усилители для гитар', image: '/images/categories/amps.jpg' },
  { slug: 'acoustic-systems', name: 'Акустические системы', image: '/images/categories/acoustic_systems.jpg' },
  { slug: 'pianos', name: 'Цифровые пианино', image: '/images/categories/digital_pianos.webp' },
  { slug: 'synths', name: 'Синтезаторы', image: '/images/categories/synths.webp' },
  { slug: 'microphones', name: 'Микрофоны', image: '/images/categories/microphones.webp' },
  { slug: 'radios', name: 'Радиосистемы', image: '/images/categories/radio_systems.jpg' },
]

export function getCategoryCount(slug: string, products: { categorySlug: string }[]) {
  return products.filter((p) => p.categorySlug === slug).length
}