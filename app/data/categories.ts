export interface Category {
  slug: string
  name: string
  image: string
}

export const categories: Category[] = [
  { slug: 'guitars', name: 'Акустические гитары', image: 'https://i.pinimg.com/originals/f1/fe/7f/f1fe7f79baee00e8f6ed46c9dbb404f6.jpg' },
  { slug: 'electric', name: 'Электрогитары', image: 'https://i.pinimg.com/736x/12/52/e9/1252e967d7ae099f169cc67bc9aa2f7e.jpg' },
  { slug: 'amps', name: 'Усилители для гитар', image: 'https://i.pinimg.com/736x/ed/70/ff/ed70ff0426e2a2b071c535b671775104.jpg' },
  { slug: 'acoustic-systems', name: 'Акустические системы', image: 'https://avatars.mds.yandex.net/i?id=f74629fa1efe33049835a3a986af5f83_l-8979882-images-thumbs&n=13' },
  { slug: 'pianos', name: 'Цифровые пианино', image: 'https://avatars.mds.yandex.net/i?id=aef8e3630f0da77d4a81d12177050471_l-4825287-images-thumbs&n=13' },
  { slug: 'synths', name: 'Синтезаторы', image: 'https://avatars.mds.yandex.net/i?id=596f21076f0101b25c26f07c643ddc87_l-5354766-images-thumbs&n=13' },
  { slug: 'microphones', name: 'Микрофоны', image: 'https://avatars.mds.yandex.net/i?id=3c54023f2876ca57ff83b245696c3e13ba9472bb-10243947-images-thumbs&ref=rim&n=33&w=451&h=300' },
  { slug: 'radios', name: 'Радиосистемы', image: 'https://os1.i.ua/3/1/12404555_df0791b8.jpg' },
]

export function getCategoryCount(slug: string, products: { categorySlug: string }[]) {
  return products.filter((p) => p.categorySlug === slug).length
}